// Optional maintainer check. Read a supplied public roster snapshot, never update game data.
const {readFileSync} = require('node:fs');
const {runInNewContext} = require('node:vm');
const assert = require('node:assert/strict');
const rows = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const source = ['roster.js','identity.js'].map(file => readFileSync(file,'utf8')).join('\n');
const {identities,uniformFacts} = runInNewContext(source + '\n({identities,uniformFacts})');
// Official 12/8 patch names supersede the community placeholders for these two IDs.
const exceptions = new Map([['u10500038','War of Kings'],['u10200111','Deadly Hands']]);
let checked = 0;
for (const [id,{name,uniforms}] of Object.entries(identities)) {
    const records = rows.filter(row => 'c'+row.id === id);
    for (const [key,label] of Object.entries({'':'',...uniforms})) {
        const matches = records.filter(row => key ? 'u'+row.uniform_id === key : row.uniformed === 'False');
        const context = name+' / '+(label || 'base');
        assert.equal(matches.length,1,context);
        const [row] = matches;
        if (key) assert.equal(row.uniform === '???' ? exceptions.get(key) : row.uniform,label,context);
        const tags = [row.type,row.allies,row.gender,row.side.replace(/^Super /,'')];
        assert.equal(tags.join(' | '),uniformFacts[name][label],context);
        checked++;
    }
}
console.log(checked+' local forms reconciled against '+rows.length+' source records');
