const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { readFileSync } = require('node:fs');
const playwright = require('playwright');

async function run(engine) {
    const browser = await playwright[engine].launch({
        executablePath: engine === 'chromium' ? process.env.CHROME : undefined
    });
    try {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        page.on('console', msg => {
            if (msg.type() === 'error') errors.push(msg.text().slice(0, 120));
        });
        page.setDefaultTimeout(15000);
        await page.goto(process.env.URL || pathToFileURL('index.html').href);
        assert.deepEqual(await page.evaluate(() => [
            tableData.bax.data.length, tableData.bal.data.length, Object.keys(customLists).length
        ]), [14, 14, 28]);
        await page.evaluate(() => {
            const rows = tableData.bax.data;
            rows[0].Solador = 'Mistica';
            rows[1].Solador = 'Mistíca';
            rows[2].Solador = 'Wanda';
            rows[0]['Restrição'] = 'Vilão | Energia';
            rows[0]['Suporte 1'] = 'Custom <B>';
            tableData.bax.colors = {'0-2-bax':'#6600CC','1-2-bax':'#9966FF','2-2-bax':'#CC99FF'};
            customLists['bax-1'].suporte = ['Mistica','Mystique','Mistíca','Custom <B>'];
            saveCustomLists();
            saveProgress();
        });
        await page.reload();
        const snapshot = () => page.evaluate(() => [tableData, customLists, calculateColorRanking()]);
        const first = await snapshot();
        assert.equal(first[0].bax.data[0]['Suporte 1'], 'Custom <B>');
        assert.equal(await page.locator('#ranking-tables-container b').count(), 0);
        await page.evaluate(() => {
            saveProgress();
            saveCustomLists();
        });
        assert.equal(first[0].bax.colors['1-2-bax'], '#9966FF');
        assert.equal(first[0].bax.data[0]['Restrição'], 'Villain | Blast');
        assert.equal(first[0].bax.data[2].Solador, 'Scarlet Witch');
        assert.equal(first[0].bal.colors['3-2-bal'], '#CC99FF');
        assert.deepEqual(first[1]['bax-1'].suporte, ['Mystique','Custom <B>']);
        await page.reload();
        assert.deepEqual(await snapshot(), first);
        assert.equal(first[2].length, 1);
        await page.click('#manage-characters-button');
        assert.equal(await page.locator('#day-select option').count(), 28);
        await page.fill('#add-solador-input', 'Custom "A" <b>');
        await page.click('#add-solador-btn');
        await page.click('#save-characters-btn');
        const cell = page.locator('[id="0-2-bax"]');
        await cell.locator('input').click();
        await page.fill('.active-dropdown input', 'mag');
        await page.locator('.active-dropdown').getByText('Magneto', {exact:true}).click();
        assert.equal(await cell.locator('input').inputValue(), 'Magneto');
        assert.equal(await page.evaluate(() => tableData.bax.colors['0-2-bax']), undefined);
        await cell.click({button:'right'});
        await page.click('.palette-item[data-color="#6600CC"]');
        assert.equal(await page.evaluate(() => characterCtpMapping.Magneto), '#6600CC');
        await cell.dblclick({position:{x:2,y:2}});
        assert.equal(await page.evaluate(() => characterCtpMapping.Magneto), undefined);
        await page.click('#reset-selections-btn');
        await page.click('#confirm-btn');
        assert.equal(await cell.locator('input').inputValue(), 'Doctor Strange');
        for (const width of [390, 820, 1440]) {
            await page.setViewportSize({width, height:900});
            await page.reload();
            await page.click('#theme-toggle');
            assert.equal(await page.evaluate(() => document.body.classList.contains('light-mode')), true);
            await page.click('#theme-toggle');
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
            if (width < 768) {
                await page.click('#mobile-menu-button');
                await page.waitForSelector('#color-palette.open');
                await page.click('#mobile-menu-button');
            }
        }
        assert.equal(await page.evaluate(() => customLists['bax-1'].solador.includes('Custom "A" <b>')), true);
        assert.equal(await page.evaluate(() => [...document.images].every(img => img.naturalWidth > 0)), true);
        await page.click('#nickname-input');
        await page.fill('#nickname-input', 'Test & Co');
        const download = page.waitForEvent('download', {timeout:45000});
        await page.click('#export-combined-image-button');
        const png = readFileSync(await (await download).path());
        assert.equal(png.toString('hex',0,8), '89504e470d0a1a0a');
        console.log(engine, 'PNG', png.readUInt32BE(16), png.readUInt32BE(20));
        for (const value of ['{', '{"tableData":{"bax":{"data":[{"Solador":"Wanda"}]}}}']) {
            await page.evaluate(v => {
                localStorage.progressData = v;
                localStorage.customLists = v;
            }, value);
            await page.reload();
            assert.equal(await page.locator('td[data-table-type]').count(), 84);
            assert.equal(await cell.locator('input').inputValue(), value === '{' ? 'Doctor Strange' : 'Scarlet Witch');
        }
        assert.deepEqual(errors, []);
        console.log(engine, 'passed');
    } finally {
        await browser.close();
    }
}
run(process.argv[2] || 'chromium').catch(e => { console.error(e); process.exitCode = 1; });
