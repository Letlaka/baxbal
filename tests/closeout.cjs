const assert = require('node:assert/strict');
const {readFileSync, existsSync} = require('node:fs');
const {createServer} = require('node:http');
const {once} = require('node:events');
const playwright = require('playwright');

// Serve only the static guide, with no fallback for broken root-relative paths.
const types = {html:'text/html', js:'text/javascript', css:'text/css', png:'image/png'};
const server = createServer((req, res) => {
    if (req.url === '/favicon.ico') return res.writeHead(204).end();
    const match = /^\/baxbal\/(index\.html|(?:guide|rounds|eligibility|roster)\.js|guide\.css|\w+\.png)?$/.exec(req.url);
    const file = match?.[1] || 'index.html';
    if (!match || !existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, {'Content-Type':types[file.split('.')[1]]}).end(readFileSync(file));
});

async function run(browser) {
    const page = await browser.newPage({timezoneId:'Africa/Johannesburg', viewport:{width:1440,height:960}});
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
        if (response.status() >= 400) errors.push(response.url());
    });
    const setting = async id => {
        await page.click('#settings-button');
        await page.click('#' + id);
    };
    const download = async id => {
        const [file] = await Promise.all([page.waitForEvent('download'), setting(id)]);
        return readFileSync(await file.path(), 'utf8');
    };
    const switchProfile = () => Promise.all([page.waitForNavigation(), setting('profile-switch')]);
    const upload = data => page.setInputFiles('#backup-file', {
        name:'profile.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(data))
    });
    const storage = () => page.evaluate(() => ({...localStorage}));
    const reject = async data => {
        const before = await storage();
        await page.evaluate(() => document.querySelector('#message-text').textContent = '');
        await upload(data);
        await page.getByText('Invalid backup for this profile.', {exact:true}).waitFor();
        assert.deepEqual(await storage(), before);
    };

    const noon = Date.parse('2025-11-27T10:00:00Z');
    await page.clock.setFixedTime(noon - 1);
    await page.goto('http://127.0.0.1:' + server.address().port + '/baxbal/');
    const round = page.locator('#current-round h2');
    assert.equal(await round.innerText(), 'ROUND 28');
    await page.clock.setFixedTime(noon);
    await page.reload();
    assert.equal(await round.innerText(), 'ROUND 1');
    assert.deepEqual(await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.src)), []);
    for (let day = 1; day <= 28; day++) {
        await page.clock.setFixedTime(noon + (day - 1) * 86400000);
        assert.equal(await page.evaluate(() => currentRound()), day);
    }
    console.log('Project path and local noon cycle passed');

    const athena = page.locator('[id="1-3-bal"] input');
    assert.equal(await athena.inputValue(), 'Athena');
    await athena.press('Enter');
    const search = page.locator('.active-dropdown input');
    await search.fill('Athena');
    await search.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Athena');
    await page.keyboard.press('Enter');
    const chip = page.locator('#color-palette [data-color="#6600CC"]');
    if (browser.browserType().name() === 'firefox') {
        // Headless Firefox did not deliver the mouse drop reliably.
        const dataTransfer = await page.evaluateHandle(() => new DataTransfer());
        await chip.dispatchEvent('dragstart', {dataTransfer});
        await athena.dispatchEvent('dragover', {dataTransfer});
        await athena.dispatchEvent('drop', {dataTransfer});
        await chip.dispatchEvent('dragend', {dataTransfer});
        await dataTransfer.dispose();
    } else {
        await chip.dragTo(athena);
    }
    const colors = () => page.evaluate(() => [tableData.bal.colors['1-3-bal'], tableData.bax.colors['2-3-bax']]);
    assert.deepEqual(await colors(), ['#6600CC','#6600CC']);
    assert.equal(await page.evaluate(() => calculateColorRanking()[0][1]), 1);
    await setting('clear-bax-button');
    await page.click('#cancel-btn');
    assert.deepEqual(await colors(), ['#6600CC','#6600CC']);
    await setting('clear-bax-button');
    await page.click('#confirm-btn');
    await page.reload();
    assert.deepEqual(await colors(), [undefined,undefined]);
    assert.deepEqual(await page.evaluate(() => calculateColorRanking()), []);
    // Clearing Infinite must keep Athena equipped across Legend and Extreme.
    await chip.click();
    await athena.click();
    await page.locator('#color-palette [data-color="#9966FF"]').click();
    await page.locator('[id="0-2-abi"] input').click();
    const assigned = () => page.evaluate(() => ({...equipment}));
    assert.deepEqual(await assigned(), {Athena:'#6600CC', Satana:'#9966FF'});
    await setting('clear-abi-button');
    await page.click('#confirm-btn');
    await page.reload();
    assert.deepEqual(await assigned(), {Athena:'#6600CC'});
    await setting('clear-bal-button');
    await page.click('#confirm-btn');
    await page.reload();
    assert.deepEqual(await assigned(), {});
    console.log('Keyboard, drag, shared character count and clear passed');

    const report = await browser.newPage();
    const backups = [];
    for (const rows of [52,28]) {
        const nickname = 'Guide <b>Player</b> ' + rows;
        await page.fill('#nickname-input', nickname);
        await report.setContent(await download('export-html'));
        assert.equal(await report.locator('section table tbody tr').count(), rows);
        assert.equal(await report.locator('.ranking').count(), rows === 52 ? 3 : 2);
        assert.ok((await report.locator('h1').textContent()).endsWith(nickname));
        const backup = JSON.parse(await download('backup'));
        backups.push(backup);
        await reject({...backup, version:2});
        const changed = structuredClone(backup);
        changed.tableData.bax.data[0]['Restrição'] = 'changed';
        await reject(changed);
        if (rows === 28) await reject(backups[0]);
        await page.fill('#nickname-input', 'edited');
        await page.click('#manual-save-button');
        await upload(backup);
        await page.click('#cancel-btn');
        assert.equal(await page.inputValue('#nickname-input'), 'edited');
        await upload(backup);
        await Promise.all([page.waitForNavigation(), page.click('#confirm-btn')]);
        assert.equal(await page.inputValue('#nickname-input'), nickname);
        await switchProfile();
    }
    await reject(backups[1]);
    assert.equal(await page.inputValue('#nickname-input'), backups[0].nickname);
    console.log('Both HTML reports, backup restores and cross-profile rejection passed');

    // Simulate a persistent failure on the second write of a restore.
    const before = await storage();
    await page.evaluate(() => {
        const write = Storage.prototype.setItem;
        Storage.prototype.setItem = function(key, value) {
            if (key === listsKey) throw new DOMException('Storage full', 'QuotaExceededError');
            write.call(this, key, value);
        };
    });
    await upload({...backups[0],nickname:'partial restore'});
    await page.click('#confirm-btn');
    assert.equal((await storage())[backups[0].profile] === before[backups[0].profile], true, 'Partial restore persisted');
    await page.getByText('Unable to restore backup.').waitFor();
    assert.deepEqual(await storage(), before);
    assert.deepEqual(errors, []);
}

(async () => {
    const engine = process.argv[2] || 'chromium';
    const browser = await playwright[engine].launch();
    try {
        server.listen(0, '127.0.0.1');
        await once(server, 'listening');
        await run(browser);
        console.log(engine, 'closeout checks passed');
    } finally {
        server.close();
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
