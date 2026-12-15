// Compare every original day and list with the English defaults, without a browser.
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {runInNewContext} = require('node:vm');
const assert = require('node:assert/strict');
const original = execFileSync('git',['show','8b5baef:index.html'],{encoding:'utf8'});
const current = readFileSync('index.html','utf8');
const defaults = html => html.slice(html.indexOf('const baxCsv'),html.indexOf('const colorNames'));
const legacy = runInNewContext(defaults(original) + '\n({baxCsv, balCsv, defaultCustomLists})');
const script = current.split('<script>')[1].split('</script>')[0];
new Function(script);
runInNewContext(script.slice(0,script.indexOf('const showMessage')) + `
    const rows = {bax:parseCsv(legacy.baxCsv),bal:parseCsv(legacy.balCsv)};
    localizeSavedRows(rows);
    localizeSavedRows(rows);
    assert.deepEqual(rows.bax,parseCsv(baxCsv));
    assert.deepEqual(rows.bal,parseCsv(balCsv));
    const lists = JSON.parse(JSON.stringify(legacy.defaultCustomLists));
    localizeSavedLists(lists);
    localizeSavedLists(lists);
    assert.deepEqual(lists,defaultCustomLists);
    assert.deepEqual(Object.keys(colorNames).slice(0,12).sort(), Array.from(ids));
`, {legacy,assert,ids:[...original.matchAll(/data-color="(#[A-F0-9]+)"/g)].map(m=>m[1]).sort()});
console.log('Legacy data matches English defaults');
