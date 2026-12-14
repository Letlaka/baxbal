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
        const setting = async id => {
            await page.click('#settings-button');
            await page.click('#' + id);
        };
        assert.equal(await page.locator('.round').count(), 28);
        assert.equal(await page.locator('.slot').count(), 156);
        assert.equal(await page.locator('#color-palette button').count(), 48);
        assert.deepEqual(await page.locator('footer.sources a').evaluateAll(links => links.map(a => new URL(a.href).hostname)),
            ['forum.netmarble.com','alliancebattleguide.web.app','thanosvibs.money','ezzygamestats.com','github.com']);
        const legend21 = page.locator('[data-plan="bal-21"]');
        assert.deepEqual(await legend21.locator('.slot .notice').allTextContents(), []);
        assert.deepEqual((await legend21.locator('.slot small').allTextContents()).slice(0,2),
            ['War of Kings', 'Deadly Hands']);
        assert.deepEqual(await page.locator('#color-palette button[title$="of Ascent"]').evaluateAll(
            buttons => buttons.map(button => button.title)),
            ['Brilliant C.T.P. of Ascent', 'Mighty C.T.P. of Ascent', 'C.T.P. of Ascent']);
        assert.equal(await page.locator('#current-round').count(), 1);
        assert.deepEqual(await page.locator('.abi').evaluateAll(nodes => nodes.map(n => n.dataset.plan)),
            ['abi-3','abi-10','abi-17','abi-24']);
        assert.equal(await page.locator('#artifacts').getAttribute('href'), 'https://myartifactsmff.web.app/');
        // Simulate an existing 28-round save with generated options and a hand-edited list.
        await page.evaluate(() => {
            const saved = structuredClone(customLists);
            saved['bax-1'].solador = previousChoices.get('bax-1');
            saved['bax-1'].suporte = ['Custom <hero>'];
            localStorage.setItem(listsKey, JSON.stringify(saved));
        });
        await page.reload();
        assert.deepEqual(await page.evaluate(() => customLists['bax-1'].suporte), ['Custom <hero>']);
        assert.equal(await page.evaluate(() => customLists['bax-1'].solador.length), 8);
        await page.evaluate(() => localStorage.removeItem(listsKey));
        await page.reload();
        const choices = await page.evaluate(() => Object.values(customLists).map(x => x.solador.length));
        assert.deepEqual(choices.slice(0,5), [8,14,112,112,111]);
        await page.locator('.slot input').first().click();
        assert.equal(await page.locator('.active-dropdown [tabindex]').count(), 9);
        await page.keyboard.press('Escape');
        const luna = page.locator('[id="0-3-bax"]');
        assert.match(await luna.innerText(), /Mirae 2099/i);
        const uniformRanks = page.locator('.ranking').filter({hasText:'Uniform Ranking'});
        const lunaRank = uniformRanks.locator('tbody tr').filter({hasText:'Luna Snow · Mirae 2099'});
        const uses = await page.locator('.slot:has(input[title="Luna Snow"])').count();
        assert.equal(Number(await lunaRank.locator('td').last().textContent()), uses);
        await luna.locator('.uniform').click();
        assert.deepEqual(await page.locator('.suits button').evaluateAll(list => list.map(b => b.ariaLabel)),
            ['Mirae 2099','Summer Lilac','Light Sirius Armor','Lifestyle Series 1','Andromeda Suit','No uniform']);
        await page.getByRole('button', {name:'Summer Lilac'}).click();
        assert.match(await luna.innerText(), /summer lilac/i);
        await page.reload();
        assert.match(await luna.innerText(), /summer lilac/i);
        const blackCat = page.locator('.slot').filter({has:page.locator('input[title="Black Cat"]')}).first();
        await blackCat.locator('.uniform').click();
        await page.getByRole('button', {name:'Queen in Black'}).click();
        assert.match(await blackCat.innerText(), /outside restriction/i);
        await blackCat.locator('.uniform').click();
        await page.getByRole('button', {name:'Winter Criminal'}).click();
        assert.equal(await blackCat.locator('.notice').count(), 0);
        await page.evaluate(() => window.scrollTo(0,0));
        await page.fill('#nickname-input','Test <b> & Co');
        const report = page.waitForEvent('download');
        await setting('export-html');
        const html = readFileSync(await (await report).path(), 'utf8');
        assert.match(html,/Test &lt;b&gt; &amp; Co/);
        assert.doesNotMatch(html,/<script/i);
        assert.equal((html.match(/<td>ABI<\/td>/g) || []).length,4);
        assert.match(html,/Summer Lilac/);
        assert.match(html,/Character Ranking/);
        assert.match(html,/Uniform Ranking/);
        assert.equal(await uniformRanks.getByText('Luna Snow · Summer Lilac').count(), 1);
        await setting('equip-latest');
        await page.click('#confirm-btn');
        await page.reload();
        assert.match(await luna.innerText(), /Mirae 2099/i);
        assert.equal(await uniformRanks.getByText('Luna Snow · Summer Lilac').count(), 0);
        await page.fill('#nickname-input','');

        await luna.locator('.uniform').click();
        await page.getByRole('button', {name:'Mirae 2099'}).click();
        await page.click('[data-color="#00E5FF"]');
        await luna.locator('input').click();
        await page.reload();
        assert.match(await luna.innerText(), /MIRAE 2099/i);
        assert.equal(await page.evaluate(() => characterCtpMapping['Luna Snow']), '#00E5FF');
        await page.locator('.eye').first().click();
        await page.locator('.build-header button').first().click();
        assert.match(await luna.innerText(), /Mirae 2099/i);
        assert.equal(await page.evaluate(() => characterCtpMapping['Luna Snow']), '#00E5FF');
        await page.locator('.eye').first().click();
        await page.locator('.build-header button').last().click();
        assert.match(await luna.innerText(), /MIRAE 2099/i);
        for (const width of [390,820,1440]) {
            await page.setViewportSize({width,height:960});
            const [a,b] = await page.locator('.battle').evaluateAll(nodes => nodes.slice(0,2).map(n=>n.offsetTop));
            assert.equal(a === b, width >= 768);
            if (width < 768) {
                const nav = await page.locator(".jumps").boundingBox();
                assert.ok(nav.height < 50, "Jump buttons must fit in one row");
                assert.ok(nav.y + nav.height <= (await page.locator("main").boundingBox()).y);
            }
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        }
        const legend = page.locator('[data-plan="bal-6"]');
        await page.click('[data-color="#009999"]');
        await legend.locator('input').first().click();
        await legend.locator('.eye').click();
        await page.locator('.build-header button').last().click();
        assert.equal(await page.evaluate(() => characterCtpMapping['Winter Soldier']), undefined);
        await page.reload();
        await legend.locator('.eye').click();
        await page.locator('.build-header button').first().click();
        assert.equal(await page.evaluate(() => characterCtpMapping['Winter Soldier']), '#009999');
        await page.evaluate(() => window.scrollTo(0,0));
        const backup = page.waitForEvent('download');
        await setting('backup');
        const file = await (await backup).path();
        assert.equal(JSON.parse(readFileSync(file)).profile, 'guide28.progress.v1');
        await page.setInputFiles('#backup-file', {name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{}')});
        await page.getByText('Invalid backup for this profile.').waitFor();
        assert.match(await luna.innerText(), /MIRAE 2099/i);
        await page.fill('#nickname-input','Temporary');
        await page.setInputFiles('#backup-file',file);
        await Promise.all([page.waitForNavigation(), page.click("#confirm-btn")]);
        assert.equal(await page.inputValue("#nickname-input"), "");
        assert.match(await luna.innerText(), /MIRAE 2099/i);
        for (const [code,word] of [['pt','RODADA'],['es','RONDA'],['en','ROUND']]) {
            await page.selectOption('#language',code);
            await page.waitForSelector('html[lang="' + code + '"] .round');
            assert.equal(await page.locator('.round h2').first().innerText(), word + ' 1');
        }
        const png28 = page.waitForEvent('download', {timeout:45000});
        await page.click('#export-combined-image-button');
        assert.equal(readFileSync(await (await png28).path()).toString('hex',0,8), '89504e470d0a1a0a');
        await setting('profile-switch');
        await page.waitForSelector('#table-container .battle');
        await page.waitForFunction(() => document.querySelectorAll('.round').length === 14);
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
        // Resolve two conflicting alias colours with one explicit assignment.
        await page.click('#color-palette [data-color="#6600CC"]');
        await page.locator('[id="0-2-bax"] input').click();
        await page.reload();
        const resolved = await snapshot();
        assert.equal(resolved[0].bax.colors['1-2-bax'], '#6600CC');
        assert.equal(resolved[2].length, 2);
        await setting('clear-bax-button');
        await page.click('#confirm-btn');
        await page.reload();
        const cleared = await snapshot();
        assert.equal(cleared[0].bax.colors['1-2-bax'], undefined);
        assert.equal(cleared[0].bax.colors['2-2-bax'], '#CC99FF');
        await setting('manage-characters-button');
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
        await cell.locator("input").dblclick();
        assert.equal(await page.evaluate(() => characterCtpMapping.Magneto), undefined);
        await setting('reset-selections-btn');
        await page.click('#confirm-btn');
        assert.equal(await cell.locator('input').inputValue(), 'Doctor Strange');
        for (const width of [390, 820, 1440]) {
            await page.setViewportSize({width, height:900});
            await page.reload();
            await setting('theme-toggle');
            assert.equal(await page.evaluate(() => document.body.classList.contains('light-mode')), true);
            await setting('theme-toggle');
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
            assert.equal(await page.locator('.slot[data-table-type]').count(), 84);
            assert.equal(await cell.locator('input').inputValue(), value === '{' ? 'Doctor Strange' : 'Scarlet Witch');
        }
        await page.evaluate(() => localStorage.removeItem('guideProfile'));
        await page.reload();
        assert.equal(await page.locator('.round').count(), 14);
        await setting('profile-switch');
        await page.waitForFunction(() => document.querySelectorAll('.round').length === 28);
        assert.match(await luna.innerText(), /MIRAE 2099/i);
        assert.deepEqual(errors, []);
        console.log(engine, 'passed');
    } finally {
        await browser.close();
    }
}
run(process.argv[2] || 'chromium').catch(e => { console.error(e); process.exitCode = 1; });
