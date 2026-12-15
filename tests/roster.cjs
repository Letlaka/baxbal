const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const source = ['rounds.js', 'roster.js', 'identity.js', 'eligibility.js'].map(file => readFileSync(file, 'utf8')).join('\n');
const {identities, referenceRounds, battleChoices, uniformFacts, uniformAliases, checkForm} =
    runInNewContext(source + '\n({identities, referenceRounds, battleChoices, uniformFacts, uniformAliases, checkForm})');

const entries = Object.values(identities);
assert.deepEqual(new Set(entries.map(x=>x.name)),new Set(Object.keys(uniformFacts)));
assert.equal(entries.length,119);
const ids = entries.flatMap(x=>Object.keys(x.uniforms));
assert.equal(ids.length,331);
assert.equal(new Set(ids).size,ids.length);
for (const {name,uniforms} of entries) {
    assert.deepEqual(Object.values(uniforms),Object.keys(uniformFacts[name]).filter(Boolean));
}
const keys = referenceRounds.map(({mode, day}) => mode + '-' + day);
assert.equal(new Set(keys).size, 52);
assert.deepEqual(new Set(keys), new Set(Object.keys(battleChoices)));
for (const [name, forms] of Object.entries(uniformFacts)) {
    assert.ok(Object.hasOwn(forms, ''), 'Missing base for ' + name);
    for (const value of Object.values(forms)) assert.equal(value.split(' | ').length, 4);
}
for (const [name, variants] of Object.entries(uniformAliases)) {
    for (const uniform of Object.values(variants)) assert.ok(Object.hasOwn(uniformFacts[name], uniform));
}
const unverified = new Set();
for (const [index, plan] of referenceRounds.entries()) {
    const options = battleChoices[keys[index]];
    assert.equal(new Set(options).size, options.length);
    for (const name of options) {
        const forms = Object.keys(uniformFacts[name]);
        assert.ok(forms.some(uniform => checkForm(name, uniform, plan.restriction) === 'match'),
            keys[index] + ' has no matching form for ' + name);
    }
    for (const team of [plan.team,plan.alternative]) {
        assert.equal(team.length,3);
        assert.equal(new Set(team.map(slot=>slot[0])).size,3);
        for (const [name] of team) assert.ok(options.includes(name));
    }
    for (const [name, uniform] of [...plan.team, ...plan.alternative]) {
        assert.ok(Object.hasOwn(uniformFacts, name));
        const status = checkForm(name, uniform, plan.restriction);
        assert.notEqual(status, 'mismatch', keys[index] + ' ' + name);
        if (status === 'unknown') unverified.add(name + ' / ' + uniform);
    }
}
assert.equal(unverified.size, 0);
assert.equal(checkForm('Black Bolt','War of Kings','Universal | Inhuman'), 'match');
assert.equal(checkForm('Karnak','Deadly Hands','Speed | Inhuman'), 'match');
assert.equal(checkForm('Black Cat', 'Queen in Black', 'Speed | Villain'), 'mismatch');
assert.equal(checkForm('Black Cat', 'Queen in Black', 'Universal | Hero'), 'match');
assert.equal(checkForm('Black Cat', 'Unknown suit', 'Speed | Villain'), 'unknown');
assert.equal(checkForm('Custom', '', 'Human'), 'unknown');
assert.equal(checkForm('Custom', '', 'No Restriction'), 'match');
const missingBefore = {
    'Luna Snow':['Summer Lilac'], Valkyrie:['Fearless Defenders'],
    'Scarlet Witch':['All-New, All-Different','Scarlet Witch'], 'Morgan le Fay':['Fallen Soul'],
    Bullseye:['Secret Wars: 1872'], 'Black Cat':['Queen in Black'],
    'Winter Soldier':["Marvel Studios' Thunderbolts*"], Loki:["Marvel Studios' Loki"],
    'Nick Fury':["Marvel Studios' The Marvels","Marvel Studios' Captain Marvel"],
    'Black Bolt':['Fallen Soul'], Medusa:['Inhumans vs X-Men']
};
for (const [name, uniforms] of Object.entries(missingBefore)) {
    for (const uniform of uniforms) assert.ok(Object.hasOwn(uniformFacts[name], uniform));
}
console.log('All 52 battle lists and 104 proposed teams checked');

// Exercise a frozen pre-ID save with a custom name, multiple modes and an alias.
runInNewContext(source + `
const profiles = ['bax','bal'];
const fields = ['Solador','Suporte 1','Suporte 2'];
const original = false;
const row = Dia => ({Dia,'Restrição':'No Restriction',Solador:'Thor', SoladorUniform:'Love and Thunder',
    'Suporte 1':'c38','Suporte 1Uniform':'','Suporte 2':'Luna Snow','Suporte 2Uniform':'Mirae 2099'});
const legacy = {bax:{data:[row('1'),row('2')],colors:{'0-2-bax':'#6600CC'}},bal:{data:[row('1')],colors:{}}};
legacy.bax.data[1].Solador = 'Custom';
legacy.bax.data[1].SoladorUniform = '';
const gear = {Thor:'#6600CC','c38':'#EAC7A3'};
const saved = JSON.parse(JSON.stringify(encodeProgress(legacy,gear,'Test')));
const lists = mapLists({'bax-1':{solador:['Thor','c38'],suporte:['Custom']}},characterRef);
const tableData = {bax:{data:[row('2'),row('1')]},bal:legacy.bal};
identities[characterIds.get('Thor')].name = 'Renamed Thor';
const decoded = decodeProgress(saved);
assert.equal(decoded.tableData.bax.data[0].Solador,'Custom');
assert.equal(decoded.tableData.bax.data[1].Solador,'Renamed Thor');
assert.equal(decoded.tableData.bax.data[1]['Suporte 1'],'c38');
assert.equal(decoded.tableData.bax.colors['1-2-bax'],'#6600CC');
assert.equal(decoded.equipment['Renamed Thor'],'#6600CC');
assert.equal(decoded.equipment.c38,'#EAC7A3');
assert.equal(decoded.tableData.bal.data[0].SoladorUniform,"Marvel Studios' Thor: Love and Thunder");
assert.deepEqual(mapLists(lists,characterLabel)['bax-1'].solador,['Renamed Thor','c38']);
`, {assert});
console.log('ID migration preserved custom labels, equipment and slots after reorder and rename');
