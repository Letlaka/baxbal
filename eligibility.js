// The guide's daily lists are curated choices. Check each specific form separately.
function formAttributes(name, uniform) {
    if (!Object.hasOwn(uniformFacts, name)) return null;
    const aliases = Object.hasOwn(uniformAliases, name) ? uniformAliases[name] : {};
    const key = Object.hasOwn(aliases, uniform) ? aliases[uniform] : uniform;
    const forms = uniformFacts[name];
    return Object.hasOwn(forms, key) ? forms[key].split(' | ') : null;
}

function checkForm(name, uniform, restriction) {
    if (!name || restriction === 'No Restriction') return 'match';
    const facts = formAttributes(name, uniform);
    if (!facts) return 'unknown';
    return restriction.split(' | ').every(tag => facts.includes(tag)) ? 'match' : 'mismatch';
}

function formNotice(name, uniform, restriction) {
    const status = checkForm(name, uniform, restriction);
    if (status === 'match') return '';
    if (status === 'unknown') {
        const confirmed = Object.hasOwn(confirmedUniformNames, name) && confirmedUniformNames[name].includes(uniform);
        return tr(confirmed ? 'Attributes pending' : 'Unverified');
    }
    if (!uniform && [...(costumes.get(name) || [])].some(u => checkForm(name,u,restriction) === 'match')) {
        return tr('Uniform required');
    }
    return tr('Outside restriction');
}

// Refresh only the old generated options. Preserve deliberate edits and manual lists.
function restoreChoices(key, saved, defaults) {
    if (original) return saved;
    const previous = previousChoices.get(key);
    const unchanged = previous.length === saved.length && saved.every((name,i) => name === previous[i]);
    return unchanged ? defaults : saved;
}
