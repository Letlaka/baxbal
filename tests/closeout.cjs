const assert = require('node:assert/strict');
const {readFileSync, existsSync} = require('node:fs');
const {createServer} = require('node:http');
const {once} = require('node:events');
const playwright = require('playwright');

// Serve only the static guide, with no fallback for broken root-relative paths.
const types = {html:'text/html', js:'text/javascript', css:'text/css', png:'image/png'};
const server = createServer((req, res) => {
    if (req.url === '/favicon.ico') return res.writeHead(204).end();
    const match = /^\/baxbal\/(index\.html|(?:guide|rounds|identity|eligibility|roster)\.js|guide\.css|\w+\.png)?$/.exec(req.url);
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

    const resetTime = Date.parse('2025-11-27T15:00:00Z');
    await page.clock.setFixedTime(resetTime - 1);
    await page.goto('http://127.0.0.1:' + server.address().port + '/baxbal/');
    const mobile = await browser.newPage({hasTouch:true,viewport:{width:390,height:844}});
    mobile.setDefaultTimeout(10000);
    await mobile.goto(page.url());
    await mobile.tap('#mobile-menu-button');
    await mobile.tap('#color-palette [data-color="#EAC7A3"]');
    await mobile.locator('.slot input').first().tap();
    await mobile.locator('[id="0-3-bax"] .uniform').tap();
    await mobile.getByRole('button',{name:'Summer Lilac'}).tap();
    await mobile.reload();
    assert.equal(await mobile.evaluate(() => characterCtpMapping['Misty Knight']), '#EAC7A3');
    assert.match(await mobile.locator('[id="0-3-bax"]').innerText(),/summer lilac/i);
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth),390);
    await mobile.close();
    console.log('Touch palette and uniform picker passed');
    const round = page.locator('#current-round h2');
    assert.equal(await round.innerText(), 'ROUND 28');
    assert.match(await page.locator('#next-reset').textContent(), /17:00/);
    assert.equal(await page.locator('#reset-countdown').textContent(), '00:00:01');
    await page.clock.setFixedTime(resetTime);
    await page.waitForFunction(() => document.querySelector('#current-round')?.dataset.day === '1');
    assert.equal(await page.locator('#reset-countdown').textContent(), '24:00:00');
    assert.equal(await page.locator('#next-reset').getAttribute('datetime'),'2025-11-28T15:00:00.000Z');
    for (const [timezoneId,expected] of [['UTC','15:00'],['Asia/Seoul','00:00'],['America/New_York','10:00']]) {
        const other = await browser.newPage({timezoneId});
        await other.clock.setFixedTime(resetTime);
        await other.goto(page.url());
        assert.equal(await other.locator('#current-round h2').innerText(),'ROUND 1');
        assert.ok((await other.locator('#next-reset').textContent()).includes(expected));
        if (timezoneId === 'America/New_York') {
            await other.clock.setFixedTime(Date.parse('2026-03-08T01:00:00Z'));
            await other.waitForFunction(() => document.querySelector('#next-reset').textContent.includes('11:00'));
        }
        await other.close();
    }
    assert.equal(await round.innerText(), 'ROUND 1');
    assert.deepEqual(await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.src)), []);
    for (let day = 1; day <= 28; day++) {
        await page.clock.setFixedTime(resetTime + (day - 1) * 86400000);
        assert.equal(await page.evaluate(() => currentRound()), day);
    }
    // Owner saw Round 19 with 15h13m left at about 01:47 in Johannesburg.
    await page.clock.setFixedTime(Date.parse('2026-12-14T23:47:00Z'));
    await page.waitForFunction(() => document.querySelector('#current-round')?.dataset.day === '19');
    assert.equal(await round.innerText(), 'ROUND 19');
    assert.equal(await page.locator('#reset-countdown').textContent(), '15:13:00');
    assert.equal(await page.locator('#next-reset').getAttribute('datetime'),'2026-12-15T15:00:00.000Z');
    assert.deepEqual(await page.locator('#current-round .restrictions').evaluateAll(items => items.map(i=>i.title)),
        ['Universal | Hero', 'Combat | Alien']);
    await page.clock.setFixedTime(Date.parse('2026-12-15T15:00:00Z'));
    await page.waitForFunction(() => document.querySelector('#current-round')?.dataset.day === '20');
    console.log('Round 19 observation, UTC rollover and local reset times passed');

    // Drive the actual picker and Apply handlers. Requery after each render.
    for (const key of await page.locator('[data-plan]').evaluateAll(cards => cards.map(c => c.dataset.plan))) {
        await page.evaluate(key => {
            const plan = plans.get(key);
            for (const [index, team] of [plan.alternative,plan.team].entries()) {
                const selector = '[data-plan="' + key + '"]';
                document.querySelector(selector+' .eye').click();
                document.querySelectorAll('.build-header button')[1-index].click();
                const card = document.querySelector(selector);
                const row = tableData[plan.mode].data[card.dataset.index];
                fields.forEach((field,i) => {
                    const name = row[field];
                    if (name !== englishCharacter(team[i][0]) ||
                        checkForm(name,row[field+'Uniform'],plan.restriction) !== 'match' ||
                        card.querySelectorAll('.slot input')[i].value !== name) throw Error(key+' '+name);
                });
            }
        },key);
    }
    console.log('Applied all 104 teams and checked 312 selections');
    const ctpTypes = ['Rage','Liberation','Insight','Competition','Judgement','Ascent',
        'Authority','Conquest','Greed','Refinement','Destruction','Energy','Patience',
        'Regeneration','Transcendence','Veteran'];
    assert.deepEqual(await page.locator('#color-palette button').evaluateAll(bs => bs.map(b=>b.title)),
        ctpTypes.flatMap(type=>['Brilliant ','Mighty ',''].map(prefix=>prefix+'C.T.P. of '+type)));
    const colorsChecked = await page.evaluate(() => {
        const buttons = [...document.querySelectorAll('#color-palette button')];
        for (const button of buttons) {
            button.click();
            document.querySelector('.slot input').click();
            if (calculateColorRanking()[0]?.[0] !== button.title) throw Error(button.title);
        }
        return new Set(buttons.map(b => b.dataset.color)).size;
    });
    assert.equal(colorsChecked,48);
    await page.reload();
    assert.equal(await page.evaluate(() => characterCtpMapping['Misty Knight']), '#EAC7A3');
    await page.locator('.slot input').first().dblclick();
    await page.reload();
    console.log('48 unique grade colours assigned and ranked');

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
        assert.equal(await page.locator('html').getAttribute('lang'), 'en');
        assert.equal(await page.locator('#nickname-input').getAttribute('placeholder'), 'Player nickname');
        await setting('manage-characters-button');
        assert.equal(await page.locator('#manage-characters-modal h2').innerText(), 'Manage characters');
        assert.deepEqual(await page.locator('#manage-characters-modal h3').allTextContents(),
            rows === 52 ? ['Leaders','Positions 1 and 2'] : ['Damage Dealers','Supports']);
        await page.click('#cancel-manage-btn');
        await page.click('#manual-save-button');
        assert.equal(await page.locator('#message-text').textContent(),'Progress saved!');
        await setting('reset-selections-btn');
        assert.match(await page.locator('#modal-message').textContent(), /reset all character selections/);
        await page.click('#cancel-btn');
        const roles = rows === 52 ? ['Leader','Pos. 1','Pos. 2'] : ['Damage Dealer','Support 1','Support 2'];
        const headings = await page.evaluate(() => {
            const template = document.createElement('template');
            template.innerHTML = createTableElement(tableData.bax.data,tableData.bax.colors,'bax');
            return [...template.content.querySelectorAll('thead th')].map(th => th.textContent.trim());
        });
        assert.deepEqual(headings,['Round','Restriction',...roles]);
        const nickname = 'Guide <b>Player</b> ' + rows;
        await page.fill('#nickname-input', nickname);
        await report.setContent(await download('export-html'));
        assert.deepEqual(await report.locator('section thead th').allTextContents(),['ROUND','Mode','Restriction',...roles]);
        assert.doesNotMatch(await report.locator('body').innerText(), /Guardiões|Restrição|Suporte|Solador|Treinadora|Encantor|Chama Solar/);
        assert.equal(await report.locator('section table tbody tr').count(), rows);
        assert.equal(await report.locator('.ranking').count(), rows === 52 ? 3 : 2);
        assert.ok((await report.locator('h1').textContent()).endsWith(nickname));
        const backup = JSON.parse(await download('backup'));
        backups.push(backup);
        const legacy = await page.evaluate(() => ({
            version:1, profile:progressKey, tableData, equipment, lists:customLists,
            nickname:'Old save', theme:localStorage.theme, language
        }));
        if (rows === 52) {
            legacy.tableData.bax.data[0].Solador = 'Agent Venom';
            legacy.tableData.bax.data[0].SoladorUniform = 'Guardiões da Galáxia\tGuardians of The Galaxy';
        }
        await upload(legacy);
        await Promise.all([page.waitForNavigation(), page.click('#confirm-btn')]);
        assert.equal(await page.inputValue('#nickname-input'), 'Old save');
        if (rows === 52) {
            assert.equal(await page.evaluate(() => tableData.bax.data[0].SoladorUniform),'Guardians of the Galaxy');
        } else {
            assert.equal(await page.evaluate(() => customLists['bax-2'].suporte.includes('Sun Fire')),true);
        }
        assert.equal(await page.evaluate(() => JSON.parse(localStorage[progressKey]).version),2);
        backup.battles = Object.fromEntries(Object.entries(backup.battles).reverse());
        const invalid = structuredClone(backup);
        invalid.battles['bax-1'].slots[0].character = {id:'missing'};
        await reject(invalid);
        assert.equal(backup.version,2);
        await reject({...backup, version:3});
        const changed = structuredClone(backup);
        changed.battles['bax-1'].restriction = 'changed';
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
