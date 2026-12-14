// Interface labels only. Character names, uniforms and user-entered text stay intact.
const language = localStorage.getItem('guideLanguage') || 'en';
const translations = {
    'Sources': ['Fontes','Fuentes'],
    'Netmarble · Updates': ['Netmarble · Atualizações','Netmarble · Actualizaciones'],
    'Alliance Battle Guide · Teams': ['Alliance Battle Guide · Equipes','Alliance Battle Guide · Equipos'],
    'ThanosVibs · Roster': ['ThanosVibs · Personagens','ThanosVibs · Personajes'],
    'EzzyGameStats · Reset time': ['EzzyGameStats · Horário de reinício','EzzyGameStats · Hora de reinicio'],
    'Original project · leonardonobr': ['Projeto original · leonardonobr','Proyecto original · leonardonobr'],
    'Independent, noncommercial fan guide. Unaffiliated with Marvel or Netmarble.': [
        'Guia independente de fãs, sem fins comerciais e sem vínculo com a Marvel ou a Netmarble.',
        'Guía independiente de fans, sin fines comerciales y sin afiliación con Marvel ni Netmarble.'
    ],
    'Local time': ['Hora local','Hora local'],
    'Next Alliance Battle reset': ['Próxima reinicialização da Batalha de Aliança','Próximo reinicio de Batalla de Alianza'],
    'Export HTML': ['Exportar HTML','Exportar HTML'],
    'MFF Artifacts Catalogue ↗': ['Catálogo de artefatos ↗','Catálogo de artefactos ↗'],
    'Unverified': ['Não verificado','Sin verificar'],
    'Uniform required': ['Traje necessário','Requiere uniforme'],
    'Outside restriction': ['Fora da restrição','Fuera de la restricción'],
    "Export profile backup": ["Exportar perfil","Exportar perfil"],
    "Restore profile backup": ["Restaurar perfil","Restaurar perfil"],
    "Replace this profile with the selected backup?": ["Substituir o perfil pelo backup?","¿Reemplazar este perfil con la copia?"],
    "Invalid backup for this profile.": ["Backup inválido para este perfil.","Copia no válida para este perfil."],
    'ALLIANCE BATTLE': ['BATALHA DE ALIANÇAS','BATALLA DE ALIANZAS'],
    'Player Nick': ['Apelido','Apodo'],
    'Save': ['Salvar','Guardar'],
    'Toggle theme': ['Alternar tema','Cambiar tema'],
    'Manage characters': ['Gerenciar personagens','Gestionar personajes'],
    'Manage Characters': ['Gerenciar personagens','Gestionar personajes'],
    'Use 28-round guide': ['Guia de 28 rodadas','Guía de 28 rondas'],
    'Use original 14-day guide': ['Guia original de 14 dias','Guía original de 14 días'],
    'Clear ABX colours': ['Limpar cores ABX','Borrar colores ABX'],
    'Clear ABL colours': ['Limpar cores ABL','Borrar colores ABL'],
    'Clear ABI colours': ['Limpar cores ABI','Borrar colores ABI'],
    'Reset selections': ['Redefinir seleções','Restablecer selecciones'],
    'ROUND': ['RODADA','RONDA'],
    'CURRENT ROUND': ['RODADA ATUAL','RONDA ACTUAL'],
    'RESET · 2× ENTRIES': ['REINÍCIO · 2× ENTRADAS','REINICIO · 2× ENTRADAS'],
    'Extreme': ['Extrema','Extrema'],
    'Legend': ['Lendária','Leyenda'],
    'Infinite': ['Infinita','Infinita'],
    'Leader': ['Líder','Líder'],
    'Leaders': ['Líderes','Líderes'],
    'Positions 1 and 2': ['Posições 1 e 2','Posiciones 1 y 2'],
    'Damage Dealer': ['Solador','Atacante'],
    'Damage Dealers': ['Soladores','Atacantes'],
    'Support 1': ['Suporte 1','Apoyo 1'],
    'Support 2': ['Suporte 2','Apoyo 2'],
    'Supports': ['Suportes','Apoyos'],
    'Select Day:': ['Escolha o dia','Elegir día'],
    'New leader': ['Novo líder','Nuevo líder'],
    'New character': ['Novo personagem','Nuevo personaje'],
    'New Damage Dealer': ['Novo solador','Nuevo atacante'],
    'New Support': ['Novo suporte','Nuevo apoyo'],
    'Cancel': ['Cancelar','Cancelar'],
    'Confirm': ['Confirmar','Confirmar'],
    'Save and Close': ['Salvar e fechar','Guardar y cerrar'],
    'Reference team': ['Equipe de referência','Equipo de referencia'],
    'Alternative': ['Alternativa','Alternativa'],
    'Apply': ['Aplicar','Aplicar'],
    'No uniform': ['Sem traje','Sin uniforme'],
    'Search...': ['Pesquisar…','Buscar…'],
    'Select': ['Selecionar','Elegir'],
    'Clear selection': ['Limpar seleção','Borrar selección'],
    'Character Ranking': ['Ranking de personagens','Clasificación de personajes'],
    'Uniform Ranking': ['Ranking de uniformes','Clasificación de uniformes'],
    'Uniform': ['Uniforme','Uniforme'],
    'Equip latest uniforms': ['Equipar uniformes recentes','Equipar uniformes recientes'],
    'Replace uniform choices across all rounds?': ['Substituir os uniformes em todas as rodadas?','¿Reemplazar los uniformes en todas las rondas?'],
    'CTP Ranking': ['Ranking de CTPs','Clasificación de CTP'],
    'Character': ['Personagem','Personaje'],
    'Count': ['Total','Total'],
    'No data to display.': ['Sem dados.','Sin datos.'],
    'Progress saved!': ['Progresso salvo!','¡Progreso guardado!'],
    'Generating image...': ['Gerando imagem…','Generando imagen…'],
    'Image exported successfully!': ['Imagem exportada!','¡Imagen exportada!'],
    'Character selections reset.': ['Seleções redefinidas.','Selecciones restablecidas.'],
    'Character lists saved!': ['Listas salvas!','¡Listas guardadas!'],
    'Are you sure you want to reset all character selections to their defaults?': ['Restaurar todas as seleções originais?','¿Restaurar todas las selecciones originales?'],
    'Original 14-day guide': ['Guia original de 14 dias','Guía original de 14 días'],
    'Community snapshot · 14 Dec 2026': ['Guia da comunidade · 14 dez 2026','Guía de la comunidad · 14 dic 2026'],
    'Choose a CTP then a character to equip. Double-click or double-tap to clear.': ['Escolha um CTP e depois um personagem. Toque duas vezes para remover.','Elige un CTP y luego un personaje. Toca dos veces para quitarlo.']
};
function tr(label) {
    return translations[label]?.[{pt:0, es:1}[language]] ?? label;
}

function setupLanguage() {
    document.documentElement.lang = language;
    byId('language').value = language;
    byId('language').onchange = event => {
        localStorage.setItem('guideLanguage',event.target.value);
        location.reload();
    };
    const controls = '.sources > *, .brand h1, #settings button, #artifacts, #manual-save-button span, #manage-characters-modal h2, #manage-characters-modal h3, label[for=day-select], #confirm-btn, #cancel-btn, #save-characters-btn, #cancel-manage-btn';
    document.querySelectorAll(controls).forEach(el => el.textContent = tr(el.textContent.trim()));
    document.querySelectorAll('input[placeholder]').forEach(el => el.placeholder = tr(el.placeholder));
    if (language !== 'en') {
        const weekdays = language === 'pt' ? 'QUI SEX SÁB DOM SEG TER QUA' : 'JUE VIE SÁB DOM LUN MAR MIÉ';
        daysOfWeek.splice(0,7,...weekdays.split(' '));
    }
}

// The reference and original schedules have different roles and incompatible day numbers.
const fields = ['Solador', 'Suporte 1', 'Suporte 2'];
const titles = { bax: 'Extreme', bal: 'Legend', abi: 'Infinite' };
const original = localStorage.getItem('guideProfile') === 'original' ||
    (!localStorage.getItem('guideProfile') && Boolean(localStorage.progressData || localStorage.customLists));
const progressKey = original ? 'progressData' : 'guide28.progress.v1';
const listsKey = original ? 'customLists' : 'guide28.lists.v1';
const byId = id => document.getElementById(id);
const profiles = original ? ['bax', 'bal'] : ['bax', 'bal', 'abi'];
const labels = original ? ['Damage Dealer', 'Support 1', 'Support 2'] : ['Leader', 'Pos. 1', 'Pos. 2'];
labels.forEach((label,i) => labels[i] = tr(label));
const plans = new Map();
const previousChoices = new Map();
const costumes = new Map();
const listDefaults = original ? defaultCustomLists : {};
const equipment = Object.create(null);
let activeColor = '';

function latestUniform(name, restriction) {
    for (const uniform of costumes.get(name) || []) {
        if (checkForm(name, uniform, restriction) !== 'mismatch') return uniform;
    }
    return '';
}

function calculateUniformRanking() {
    const counts = new Map();
    for (const mode of profiles) {
        for (const row of tableData[mode].data) {
            for (const field of fields) {
                const uniform = row[field + 'Uniform'];
                if (!row[field] || !uniform) continue;
                const label = row[field] + ' · ' + uniform;
                counts.set(label, (counts.get(label) || 0) + 1);
            }
        }
    }
    return [...counts].sort(([a,x],[b,y]) => y-x || a.localeCompare(b, 'en'));
}

function seedSchedule() {
    if (original) {
        tableData.bax.data = parseCsv(baxCsv).data;
        tableData.bal.data = parseCsv(balCsv).data;
        return;
    }
    const roster = new Set();
    for (const {team, alternative} of referenceRounds) {
        for (const [alias] of [...team, ...alternative]) roster.add(englishCharacter(alias));
    }
    for (const [name, forms] of Object.entries(uniformFacts)) {
        // The snapshot stores named forms oldest first.
        const labels = new Map(Object.entries(uniformAliases[name] || {}).map(([label,key]) => [key,label]));
        const ordered = Object.keys(forms).filter(Boolean).reverse().map(key => labels.get(key) || key);
        costumes.set(name, new Set(ordered));
    }
    for (const mode of profiles) tableData[mode] = {data: [], colors: {}};
    for (const plan of referenceRounds) {
        const {mode, day, restriction, team} = plan;
        const key = mode + '-' + day;
        plans.set(key, plan);
        const row = { Dia: String(day), 'Restrição': restriction };
        fields.forEach((field, i) => {
            row[field] = englishCharacter(team[i][0]);
            row[field + 'Uniform'] = latestUniform(row[field], restriction);
        });
        tableData[mode].data.push(row);
        const choices = [...new Set([...team, ...plan.alternative].map(slot => englishCharacter(slot[0])).concat([...roster].sort()))];
        previousChoices.set(key, choices);
        listDefaults[key] = {solador: [...battleChoices[key]], suporte: [...battleChoices[key]]};
    }
}

// Alliance Battle resets at 15:00 UTC. Local dates and DST only affect display.
const roundOne = Date.UTC(2025, 9, 30, 15);
const dayMs = 86400000;
function currentRound(now = Date.now()) {
    const days = Math.floor((now - roundOne) / dayMs);
    return 1 + ((days % 28) + 28) % 28;
}

function roundBadge(day, today) {
    if (today === null) return '';
    if (day === today) return tr('CURRENT ROUND');
    return day % 7 === 1 ? tr('RESET · 2× ENTRIES') : '';
}

function setupBattleClock() {
    const locale = ['en','pt','es'].includes(language) ? language : 'en';
    const time = {hour:'2-digit', minute:'2-digit', hourCycle:'h23'};
    const next = byId('next-reset');
    byId('reset-label').textContent = tr('Next Alliance Battle reset');
    let lastMinute;
    function refresh(force = false) {
        const now = Date.now();
        const reset = roundOne + (Math.floor((now - roundOne) / dayMs) + 1) * dayMs;
        const seconds = Math.ceil((reset - now) / 1000);
        byId('reset-countdown').textContent = [Math.floor(seconds/3600), Math.floor(seconds/60)%60, seconds%60]
            .map(value => String(value).padStart(2,'0')).join(':');
        const minute = Math.floor(now / 60000);
        if (!force && minute === lastMinute) return;
        lastMinute = minute;
        byId('local-time').textContent = tr('Local time') + ' ' + new Intl.DateTimeFormat(locale,time).format(now);
        next.dateTime = new Date(reset).toISOString();
        next.textContent = new Intl.DateTimeFormat(locale, {...time, weekday:'short',day:'numeric',
            month:'short', timeZoneName:'short'}).format(reset);
        if (original) return;
        const today = currentRound(now);
        // Leave open pickers, focus and unsaved edits intact during rollover.
        for (const card of document.querySelectorAll('.round[data-day]')) {
            const day = Number(card.dataset.day);
            if (day === today) card.id = 'current-round';
            else card.removeAttribute('id');
            card.querySelector('.round-head span:last-child').textContent = roundBadge(day,today);
        }
    }
    refresh();
    setInterval(refresh,1000);
    window.addEventListener('pageshow', () => refresh(true));
    document.addEventListener('visibilitychange', () => refresh(true));
}

function renderCards() {
    const days = new Map();
    const today = original ? null : currentRound();
    for (const mode of profiles) {
        tableData[mode].data.forEach((row, index) => {
            const day = Number(row.Dia);
            if (!days.has(day)) days.set(day, []);
            days.get(day).push(battleCard(mode, row, index));
        });
    }
    byId('table-container').innerHTML = [...days].sort(([a],[b]) => a-b).map(([day, cards]) => {
        return `<section class="round" data-day="${day}" ${today === day ? 'id="current-round"' : ''}>
            <div class="round-head"><span>${daysOfWeek[(day-1)%7]}</span>
            <h2>${tr("ROUND")} ${day}</h2><span>${roundBadge(day,today)}</span></div>
            <div class="pair">${cards.join('')}</div></section>`;
    }).join('');
    addTableInteractivity(getCharactersByRole(tableData.bax.data, tableData.bal.data));
}

function battleCard(mode, row, index) {
    const icons = row['Restrição'].split(' | ').map(label => {
        const icon = label === 'No Restriction' ? 'nores' : label.toLowerCase();
        if (!['speed','combat','blast','universal','female','male','hero','villain','human','alien','mutant','inhuman','nores'].includes(icon)) return escapeHtml(label);
        return `<img src="${icon}.png" alt="${escapeHtml(label)}">`;
    }).join('');
    const slots = fields.map((field, i) => {
        const id = index + '-' + (i+2) + '-' + mode;
        const color = tableData[mode].colors[id];
        const name = row[field];
        const uniform = row[field + 'Uniform'];
        const notice = original ? '' : formNotice(name, uniform || '', row['Restrição']);
        const gear = colorNames[color]?.replace('C.T.P. of ', '') || '';
        const style = color ? 'background-color:' + color + ';color:' + (isColorLight(color) ? '#0f172a' : '#fff') : '';
        return `<div class="position">${labels[i]}
            <div class="slot" id="${id}" data-table-type="${mode}" data-row-index="${index}" data-col-index="${i+2}" style="${style}">
                <div id="dropdown-container-${id}"></div>
                <small style="${color ? 'color:inherit' : ''}" title="${escapeHtml(uniform || '')}">${escapeHtml([uniform,gear].filter(Boolean).join(' · '))}</small>
                ${notice ? `<span class="notice">${notice}</span>` : ''}
                ${costumes.get(name)?.size ? `<button class="uniform" aria-label="Uniform for ${escapeHtml(name)}">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 6q5 0 10 3 5-3 10-3 0 17-10 9Q2 23 2 6Z"/><path d="m6 11 4 1m4 0 4-1"/></svg></button>` : ''}
            </div></div>`;
    }).join('');
    return `<article class="battle ${mode}" data-plan="${mode}-${row.Dia}" data-index="${index}">
        <h3>${tr(titles[mode]).toUpperCase()}</h3>
        ${original ? '' : `<button class="eye" aria-label="Team recommendations for ${titles[mode]} round ${row.Dia}">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button>`}
        <div class="restrictions" title="${escapeHtml(row['Restrição'])}">${icons}</div>
        <div class="slots">${slots}</div></article>`;
}

function closePickers() {
    document.querySelectorAll('.popover,.active-dropdown,.mobile-color-palette').forEach(el => el.remove());
}

function placePicker(anchor, panel) {
    document.body.append(panel);
    const rect = anchor.getBoundingClientRect();
    const preferred = panel.classList.contains('teams') ? rect.right - panel.offsetWidth : rect.left;
    const left = Math.max(6, Math.min(preferred, innerWidth - panel.offsetWidth - 6));
    const above = rect.top - panel.offsetHeight - 6;
    const top = rect.bottom + panel.offsetHeight > innerHeight && above > (innerWidth < 768 ? 105 : 72) ? above : rect.bottom + 4;
    panel.style.left = left + 'px';
    panel.style.top = scrollY + top + 'px';
}

function showPicker(button) {
    const card = button.closest('.battle');
    const plan = plans.get(card.dataset.plan);
    const index = Number(card.dataset.index);
    const {mode} = plan;
    const row = tableData[mode].data[index];
    const panel = document.createElement('div');
    panel.className = button.matches('.uniform') ? 'popover suits' : 'popover teams';
    if (button.matches('.uniform')) {
        const field = fields[button.closest('.slot').dataset.colIndex - 2];
        for (const uniform of [...costumes.get(row[field]), '']) {
            const choice = document.createElement('button');
            choice.textContent = uniform || tr('No uniform');
            choice.setAttribute('aria-label', choice.textContent);
            choice.setAttribute('aria-pressed', String(uniform === row[field + 'Uniform']));
            const attributes = formAttributes(row[field], uniform);
            const info = document.createElement('small');
            info.textContent = formNotice(row[field], uniform, row['Restrição']) ||
                attributes?.join(' · ') || tr('Unverified');
            info.title = attributes?.join(' · ') || '';
            choice.append(info);
            choice.onclick = () => {
                row[field + 'Uniform'] = uniform;
                panel.remove();
                updateAllTables();
            };
            panel.append(choice);
        }
    } else {
        for (const [title, source] of [['Reference team',plan.team], ['Alternative',plan.alternative]]) {
            const team = source.map(([alias,,ctp]) => {
                const name = englishCharacter(alias);
                return [name, latestUniform(name, plan.restriction), ctp];
            });
            const group = document.createElement('section');
            group.innerHTML = `<div class="build-header">${tr(title)}<button>${tr("Apply")}</button></div>
                <div class="team-preview">${team.map(([name,uniform,ctp]) =>
                    `<div>${escapeHtml(englishCharacter(name))}<small>${escapeHtml(uniform)}</small>
                        ${ctp ? `<span><img src="ctp_${ctp.toLowerCase()}.png" alt="">${escapeHtml(ctp)}</span>` : ''}
                        <small class="warning">${formNotice(name,uniform,plan.restriction)}</small></div>`).join('')}</div>`;
            group.querySelector('button').onclick = () => {
                fields.forEach((field, i) => {
                    const name = englishCharacter(team[i][0]);
                    const key = index + '-' + (i+2) + '-' + mode;
                    if (row[field] !== name) {
                        delete tableData[mode].colors[key];
                        if (Object.hasOwn(equipment, name)) tableData[mode].colors[key] = equipment[name];
                    }
                    row[field] = name;
                    row[field + 'Uniform'] = team[i][1];
                });
                panel.remove();
                syncCharacterCtpOnLoad();
                updateAllTables();
            };
            panel.append(group);
        }
    }
    placePicker(button.matches('.uniform') ? button.closest('.slot') : button,panel);
}

function selectColor(color) {
    activeColor = color;
    document.querySelectorAll('#color-palette button').forEach(el =>
        el.setAttribute('aria-pressed', String(color === el.dataset.color)));
}

function setupGuide() {
    const settings = byId('settings');
    const menu = byId('settings-button');
    function toggleSettings(open) {
        settings.hidden = !open;
        menu.setAttribute('aria-expanded', String(open));
    }
    menu.onclick = () => toggleSettings(settings.hidden);
    document.addEventListener('click', event => {
        if (!menu.contains(event.target)) toggleSettings(false);
        if (!event.target.closest('.active-dropdown,.popover,.mobile-color-palette')) closePickers();
    }, true);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closePickers();
            toggleSettings(false);
            selectColor('');
        }
    });
    byId('profile-switch').textContent = original ? 'Use 28-round guide' : 'Use original 14-day guide';
    byId('profile-switch').onclick = () => {
        localStorage.setItem('guideProfile', original ? 'reference' : 'original');
        location.reload();
    };
    byId('mode-label').textContent = original ? 'ABX | ABL' : 'ABX | ABL | ABI';
    document.querySelector('.jumps').dataset.modes = byId('mode-label').textContent;
    const equip = byId('equip-latest');
    equip.hidden = original;
    equip.textContent = tr('Equip latest uniforms');
    equip.onclick = () => showConfirmModal('Replace uniform choices across all rounds?', () => {
        for (const mode of profiles) {
            for (const row of tableData[mode].data) {
                for (const field of fields) {
                    if (costumes.get(row[field])?.size) {
                        row[field + 'Uniform'] = latestUniform(row[field], row['Restrição']);
                    }
                }
            }
        }
        updateAllTables();
    });
    byId('clear-abi-button').hidden = original;
    byId('guide-tip').textContent = tr(original ? 'Original 14-day guide' : 'Community snapshot · 14 Dec 2026') +
        '  ·  ' + tr('Choose a CTP then a character to equip. Double-click or double-tap to clear.');
    byId('jump-current').hidden = original;
    byId('jump-current').onclick = () => byId('current-round')?.scrollIntoView({behavior:'smooth'});
    byId('jump-rank').onclick = () => byId('ranking-tables-container').scrollIntoView({behavior:'smooth'});
    byId('jump-top').onclick = () => window.scrollTo({top:0,behavior:'smooth'});
    window.addEventListener('scroll', () => { byId('jump-top').hidden = scrollY < 300; });
    const palette = byId('color-palette');
    const entries = Object.entries(colorNames);
    for (let i=0; i<entries.length; i+=3) {
        const name = entries[i][1].split(' of ')[1];
        const group = document.createElement('div');
        group.className = 'ctp-group';
        const icon = ['Energy','Destruction','Patience','Regeneration','Transcendence','Veteran'].includes(name)
            ? `<span class="ctp-symbol" aria-hidden="true" style="color:${entries[i+1][0]}">${name.slice(0,2)}</span>`
            : `<img src="ctp_${name.toLowerCase()}.png" alt="">`;
        group.innerHTML = `<h3>${name}</h3>${icon}`;
        for (const [color,title] of entries.slice(i,i+3)) {
            const button = document.createElement('button');
            button.className = 'color-box';
            button.draggable = true;
            button.title = title;
            button.setAttribute('aria-label',title);
            button.style.backgroundColor = color;
            button.style.setProperty("--glow", color + "88");
            button.dataset.color = color;
            button.onclick = () => {
                selectColor(activeColor === color ? '' : color);
                if (palette.classList.contains('open')) byId('mobile-menu-button').click();
                if (activeColor) showMessage('Select a character for ' + title, 'info');
            };
            group.append(button);
        }
        palette.append(group);
    }
    byId('table-container').addEventListener('click', event => {
        const button = event.target.closest('.eye,.uniform');
        if (button) return showPicker(button);
        const slot = event.target.closest('.slot');
        if (!slot) return;
        if (activeColor) {
            event.stopPropagation();
            if (slot.querySelector('input').value) applyColorToCell(slot,activeColor);
            selectColor('');
        } else if (!event.target.matches('input')) {
            event.stopPropagation();
            slot.querySelector('input').click();
        }
    }, true);
    if (!original) {
        document.querySelectorAll('#manage-characters-modal h3').forEach((el,i) => el.textContent = i ? 'Positions 1 and 2' : 'Leaders');
        byId('add-solador-input').placeholder = 'New leader';
        byId('add-suporte-input').placeholder = 'New character';
    }
    byId('artifacts').href = ({
        pt:'https://meusartefatosmff.web.app/', es:'https://misartefactosmff.web.app/'
    })[language] || 'https://myartifactsmff.web.app/';
    byId('export-html').onclick = exportHtml;
    setupBackup();
    setupLanguage();
    setupBattleClock();
}

// A backup restores one schedule at a time. Never interpret a live Firebase export as local rows.
function validateBackup(snapshot) {
    const valid = condition => { if (!condition) throw Error('Invalid backup'); };
    const record = value => value && typeof value === 'object' && !Array.isArray(value);
    valid([1,2].includes(snapshot?.version) && snapshot.profile === progressKey);
    valid(record(snapshot.equipment) && Object.values(snapshot.equipment).every(color =>
        typeof color === 'string' && Object.hasOwn(colorNames,color)));
    valid(typeof snapshot.nickname === 'string' && record(snapshot.lists) && record(snapshot.tableData));
    valid(['dark','light'].includes(snapshot.theme) && ['en','pt','es'].includes(snapshot.language));
    for (const mode of profiles) {
        const saved = snapshot.tableData[mode];
        const expected = tableData[mode].data;
        valid(Array.isArray(saved?.data) && saved.data.length === expected.length && record(saved.colors));
        saved.data.forEach((row,i) => {
            valid(record(row) && row.Dia === expected[i].Dia && row['Restrição'] === expected[i]['Restrição']);
            valid(fields.every(field => typeof row[field] === 'string' &&
                (original || typeof row[field + 'Uniform'] === 'string')));
            const list = snapshot.lists[mode + '-' + row.Dia];
            for (const role of ['solador','suporte']) {
                valid(Array.isArray(list?.[role]) && list[role].every(name => typeof name === 'string'));
            }
        });
        for (const [key, color] of Object.entries(saved.colors)) {
            const [row,column,id] = key.split('-');
            valid(id === mode && key === [row,column,id].join('-') && /^[0-9]+$/.test(row) &&
                Number(row) < expected.length && /^[234]$/.test(column) &&
                typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color));
        }
    }
}

function setupBackup() {
    byId('backup').onclick = () => {
        const snapshot = {...encodeProgress(tableData, equipment, byId('nickname-input').value),
            profile:progressKey, lists:mapLists(customLists,characterRef), theme:localStorage.theme, language};
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([JSON.stringify(snapshot)],{type:'application/json'}));
        link.download = original ? 'guide-14.json' : 'guide-28.json';
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    };
    const picker = byId('backup-file');
    byId('restore').onclick = () => picker.click();
    picker.onchange = async () => {
        const file = picker.files[0];
        if (!file) return;
        picker.value = '';
        try {
            if (file.size > 5 * 1024 * 1024) throw Error('Too large');
            const snapshot = decodeProgress(JSON.parse(await file.text()));
            if (snapshot.version === 2) snapshot.lists = mapLists(snapshot.lists,characterLabel);
            validateBackup(snapshot);
            showConfirmModal('Replace this profile with the selected backup?', () => {
                const updates = {
                    [progressKey]: JSON.stringify(encodeProgress(snapshot.tableData,snapshot.equipment,snapshot.nickname)),
                    [listsKey]: JSON.stringify({version:2,lists:mapLists(snapshot.lists,characterRef)}),
                    guideLanguage:snapshot.language, theme:snapshot.theme
                };
                const previous = [];
                try {
                    for (const [key,value] of Object.entries(updates)) {
                        const old = localStorage.getItem(key);
                        localStorage.setItem(key,value);
                        // A rejected write leaves its key unchanged. Only undo successful writes.
                        previous.push([key,old]);
                    }
                } catch {
                    for (const [key,value] of previous.reverse()) {
                        if (value === null) localStorage.removeItem(key);
                        else localStorage.setItem(key,value);
                    }
                    showMessage('Unable to restore backup.', 'error');
                    return;
                }
                location.reload();
            });
        } catch {
            showMessage('Invalid backup for this profile.', 'error');
        }
    };
}

// A portable, read-only report. No remote resources, scripts or browser storage.
function exportHtml() {
    const nickname = escapeHtml(byId('nickname-input').value || 'Player');
    const rows = profiles.flatMap(mode => tableData[mode].data.map((row,i) => ({mode,row,i})))
        .sort((a,b) => Number(a.row.Dia) - Number(b.row.Dia));
    const body = rows.map(({mode,row,i}) => {
        const cells = fields.map((field,j) => {
            const color = tableData[mode].colors[i + '-' + (j+2) + '-' + mode];
            const uniform = row[field+'Uniform'] || '';
            const notice = original ? '' : formNotice(row[field],uniform,row['Restrição']);
            const details = [uniform,colorNames[color],notice].filter(Boolean).map(escapeHtml).join('<br>');
            return `<td>${escapeHtml(row[field])}<small>${details}</small></td>`;
        }).join('');
        return `<tr><td>${Number(row.Dia)}</td><td>${battleModeLabel(mode)}</td>
            <td>${escapeHtml(row['Restrição'])}</td>${cells}</tr>`;
    }).join('');
    const rankings = byId('ranking-tables-container').cloneNode(true);
    rankings.querySelectorAll('[style]').forEach(el => el.removeAttribute('style'));
    const report = `<!doctype html><html lang="${escapeHtml(language)}"><meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
        <title>Alliance Battle · ${nickname}</title><style>
        body{font:14px/1.5 system-ui;color:#162338;margin:3vw}table{width:100%;border-collapse:collapse}
        th,td{padding:8px;text-align:left}th{background:#172539;color:white}
        tr:nth-child(even){background:#edf4f6}small{display:block;color:#12635e}
        section{overflow:auto}.ranking{margin-top:2rem}tr{break-inside:avoid}
        </style><h1>Alliance Battle · ${nickname}</h1><section><table>
        <thead><tr><th>${tr('ROUND')}</th><th>Mode</th><th>Restriction</th>
        ${labels.map(label=>'<th>'+label+'</th>').join('')}</tr></thead><tbody>${body}</tbody>
        </table></section>${rankings.innerHTML}</html>`;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([report],{type:'text/html;charset=utf-8'}));
    link.download = original ? 'alliance-battle-14.html' : 'alliance-battle-28.html';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href),10000);
}
