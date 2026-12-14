const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const source = ['rounds.js', 'roster.js', 'eligibility.js'].map(file => readFileSync(file, 'utf8')).join('\n');
const {referenceRounds, battleChoices, uniformFacts, uniformAliases, checkForm} =
    runInNewContext(source + '\n({referenceRounds, battleChoices, uniformFacts, uniformAliases, checkForm})');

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
    for (const [name, uniform] of [...plan.team, ...plan.alternative]) {
        assert.ok(Object.hasOwn(uniformFacts, name));
        const status = checkForm(name, uniform, plan.restriction);
        assert.notEqual(status, 'mismatch', keys[index] + ' ' + name);
        if (status === 'unknown') unverified.add(name + ' / ' + uniform);
    }
}
assert.deepEqual(unverified, new Set(['Black Bolt / War of Kings', 'Karnak / Deadly Hands']));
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
console.log('All 52 battle lists checked. Unverified forms:', [...unverified].join(', '));
