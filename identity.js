// Frozen local IDs. Preserve keys when editing labels. Do not regenerate by position.
const identities = {
    c228: {"name":"Abomination","uniforms":{"u10100228":"Infected Bioweapon"}},
    c121: {"name":"Agent Venom","uniforms":{"u10100121":"Agent Anti-Venom","u10200121":"Classic","u10300121":"Guardians of the Galaxy"}},
    c68: {"name":"Amadeus Cho","uniforms":{"u10100068":"Monsters Unleashed! (MFF Variant)","u10200068":"Brawn","u10300068":"Heroic Age"}},
    c147: {"name":"America Chavez","uniforms":{"u10100147":"Classic","u10200147":"Marvel Studios' Doctor Strange 2","u10300147":"Young Avengers"}},
    c94: {"name":"Ancient One","uniforms":{"u10100094":"Marvel Studios' Doctor Strange","u10200094":"Unleashed Mystic","u10300094":"The Monk of Kamar-Taj"}},
    c39: {"name":"Angela","uniforms":{"u10100039":"Secret Wars: 1602 Witch Hunter Angela","u10200039":"All-New, All-Different","u10300039":"Asgard's Assassin"}},
    c292: {"name":"Annihilus","uniforms":{}},
    c237: {"name":"Ares","uniforms":{"u10100237":"Punisher"}},
    c286: {"name":"Athena","uniforms":{}},
    c214: {"name":"Baron Zemo","uniforms":{"u10100214":"Marvel Studios' The Falcon and the Winter Soldier"}},
    c222: {"name":"Beta Ray Bill","uniforms":{"u10100222":"Beta Ray Bill"}},
    c193: {"name":"Bishop","uniforms":{"u10100193":"Marvel Animation's X-Men '97"}},
    c38: {"name":"Black Bolt","uniforms":{"u10100038":"All-New, All-Different","u10200038":"Inhumans: Attilan Rising","u10300038":"Marvels X","u10400038":"Fallen Soul","u10500038":"War of Kings"}},
    c9: {"name":"Black Cat","uniforms":{"u10100009":"Claws","u10200009":"All-New, All-Different","u10300009":"Winter Criminal","u10400009":"Queen in Black"}},
    c7: {"name":"Black Widow","uniforms":{"u10100007":"Avengers: Age of Ultron","u10200007":"Secret Wars: 2099","u10300007":"Marvel Studios' Captain America: Civil War","u10400007":"Marvel Studios' Avengers: Infinity War","u10500007":"Marvel Studios' Avengers: Endgame","u10600007":"Team Suit","u10700007":"Avengers 3099","u10800007":"Marvel Studios' Black Widow","u10900007":"Marvel Studios' Black Widow (Snow Suit)","u11000007":"Golden Gate Vigilante","u11100007":"Venomous"}},
    c44: {"name":"Bullseye","uniforms":{"u10100044":"Secret Wars: 1872","u10200044":"Dark Avengers","u10300044":"Wastelanders"}},
    c142: {"name":"Cable","uniforms":{"u10100142":"X-Force","u10200142":"Cable & Deadpool","u10300142":"Summer Days","u10400142":"X of Swords","u10500142":"Heart of Darkness"}},
    c30: {"name":"Captain America (Sam Wilson)","uniforms":{"u10100030":"All-New Captain America","u10200030":"Marvel Studios' Captain America: Civil War","u10300030":"Marvel Legacy","u10400030":"Marvel Studios' The Falcon and the Winter Soldier","u10500030":"What If... Zombies?!","u10600030":"Marvel Studios' Captain America: Brave New World"}},
    c82: {"name":"Captain America (Sharon Rogers)","uniforms":{"u10100082":"Star Light Armor","u10200082":"Dark Star Armor","u10300082":"Star Night Armor","u10400082":"Light Sirius Armor","u10500082":"Poseidon Armor","u10600082":"Arctic Warrior"}},
    c257: {"name":"Cassie Lang","uniforms":{}},
    c97: {"name":"Clea","uniforms":{"u10100097":"Death of Doctor Strange"}},
    c176: {"name":"Crescent","uniforms":{"u10100176":"Lifestyle Series 1","u10200176":"Light Sirius Armor","u10300176":"B-Girl Crew"}},
    c114: {"name":"Crystal","uniforms":{"u10100114":"Royal Suit","u10200114":"Fantastic Four","u10300114":"Spring Lady"}},
    c123: {"name":"Cyclops","uniforms":{"u10100123":"Age of Apocalypse","u10200123":"Marvel NOW!","u10300123":"Phoenix Five","u10400123":"Modern","u10500123":"Marvel Animation's X-Men '97"}},
    c229: {"name":"Dazzler","uniforms":{"u10100229":"X-Song"}},
    c296: {"name":"Deathbird","uniforms":{}},
    c17: {"name":"Doctor Octopus","uniforms":{"u10100017":"Superior Spider-Man","u10200017":"Superior Octopus","u10300017":"Spider-Man: No Way Home","u10400017":"Ends of the Earth"}},
    c28: {"name":"Doctor Strange","uniforms":{"u10100028":"Marvel Studios' Doctor Strange","u10200028":"Marvel Studios' Avengers: Infinity War","u10300028":"Space Suit","u10400028":"Marvel Studios' Doctor Strange 2","u10500028":"Death of Doctor Strange","u10600028":"What If... Zombies?!"}},
    c204: {"name":"Doctor Voodoo","uniforms":{"u10100204":"Strange Academy","u10200204":"Savage Avengers"}},
    c116: {"name":"Dormammu","uniforms":{"u10100116":"Damnation","u10200116":"The Living Dark Planet"}},
    c41: {"name":"Enchantress","uniforms":{"u10100041":"Summer Days","u10200041":"War of the Realms"}},
    c173: {"name":"Gambit","uniforms":{"u10100173":"Excalibur","u10200173":"X-Men Year-End Party"}},
    c12: {"name":"Gamora","uniforms":{"u10100012":"All-New, All-Different","u10200012":"Guardians of the Galaxy 2","u10300012":"Requiem","u10400012":"Marvel Studios' Guardians of the Galaxy 3","u10500012":"Wastelanders"}},
    c170: {"name":"Ghost Panther","uniforms":{}},
    c4: {"name":"Ghost Rider","uniforms":{"u10100004":"70's Classic","u10200004":"Inhumans: Attilan Rising","u10300004":"King of Hell","u10400004":"Rage Returned","u10500004":"Savage Avengers"}},
    c117: {"name":"Ghost Rider (Robbie Reyes)","uniforms":{"u10100117":"Lord of Vengeance"}},
    c226: {"name":"Gladiator","uniforms":{"u10100226":"Thanos: The Infinity Revelation"}},
    c18: {"name":"Green Goblin","uniforms":{"u10100018":"Ultimate","u10200018":"Dark Avengers","u10300018":"Spider-Man: No Way Home","u10400018":"Red Goblin","u10500018":"Gold Goblin"}},
    c11: {"name":"Groot","uniforms":{"u10100011":"Secret Wars: Thors","u10200011":"Guardians of the Galaxy 2","u10300011":"Marvel Studios' Avengers: Infinity War","u10400011":"Snowflake Festival","u10500011":"Marvel Studios' Guardians of the Galaxy 3","u10600011":"Planet X Palm"}},
    c88: {"name":"Gwenpool","uniforms":{"u10100088":"Gwen Poole","u10200088":"Holiday Party","u10300088":"April Pools","u10400088":"Dark Gwenpool"}},
    c284: {"name":"Hades (Pluto)","uniforms":{}},
    c107: {"name":"Hawkeye (Kate Bishop)","uniforms":{"u10100107":"Marvel Studios' Hawkeye","u10200107":"Young Avengers"}},
    c106: {"name":"Hela","uniforms":{"u10100106":"Marvel Studios' Thor: Ragnarok","u10200106":"Asgard Invasion","u10300106":"Marvel Studios' What If...?"}},
    c96: {"name":"Hellstorm","uniforms":{"u10100096":"TVA"}},
    c265: {"name":"Hope Summers","uniforms":{}},
    c2: {"name":"Hulk","uniforms":{"u10100002":"Secret Wars: Future Imperfect","u10200002":"World War Hulk","u10300002":"Marvel Studios' Thor: Ragnarok","u10400002":"Marvel Studios' Avengers: Endgame","u10500002":"Team Suit","u10600002":"Immortal Hulk","u10700002":"Fear Itself","u10800002":"Titan","u10900002":"Marvel Studios' Spider-Man: Brand New Day"}},
    c180: {"name":"Invisible Woman","uniforms":{"u10100180":"Future Foundation","u10200180":"Classic","u10300180":"The Fall of the Fantastic Four","u10400180":"Marvel Studios' The Fantastic Four: First Steps"}},
    c3: {"name":"Iron Man","uniforms":{"u10100003":"Avengers: Age of Ultron","u10200003":"Secret Wars: 2099","u10300003":"Marvel Studios' Captain America: Civil War","u10400003":"Marvel Studios' Avengers: Infinity War","u10500003":"Marvel Studios' Avengers: Endgame","u10600003":"Team Suit","u10700003":"Avengers 3099","u10800003":"Superior Iron Man","u10900003":"Back to Basics","u11000003":"Model Nil"}},
    c108: {"name":"Ironheart","uniforms":{"u10100108":"Black Panther: Wakanda Forever","u10200108":"Marvel Television's Ironheart"}},
    c124: {"name":"Jean Grey","uniforms":{"u10100124":"X-Men Red","u10200124":"Marvel Girl","u10300124":"Dark Phoenix","u10400124":"Summer Flare Phoenix"}},
    c263: {"name":"Kahhori","uniforms":{}},
    c111: {"name":"Karnak","uniforms":{"u10100111":"All-New, All-Different","u10200111":"Deadly Hands"}},
    c203: {"name":"Kid Omega","uniforms":{"u10100203":"Uncanny X-Men"}},
    c43: {"name":"Kingpin","uniforms":{"u10100043":"Secret Wars: Armor Wars","u10200043":"Winter Criminal","u10300043":"Marvel Television's Daredevil: Born Again"}},
    c241: {"name":"Knull","uniforms":{"u10100241":"Ancient History"}},
    c276: {"name":"Leader","uniforms":{}},
    c295: {"name":"Lilandra","uniforms":{}},
    c14: {"name":"Loki","uniforms":{"u10100014":"Lady Loki","u10200014":"Marvel Studios' Thor: Ragnarok","u10300014":"Classic","u10400014":"Agent of Asgard","u10500014":"Marvel Studios' Loki (TVA Suit)","u10600014":"Marvel Studios' Loki (President Loki)","u10700014":"Marvel Studios' Loki","u10800014":"Young Avengers"}},
    c153: {"name":"Luna Snow","uniforms":{"u10100153":"Andromeda Suit","u10200153":"Lifestyle Series 1","u10300153":"Light Sirius Armor","u10400153":"Summer Lilac","u10500153":"Mirae 2099"}},
    c255: {"name":"M'Baku","uniforms":{}},
    c267: {"name":"Madelyne Pryor","uniforms":{"u10100267":"Winter Queen"}},
    c129: {"name":"Magneto","uniforms":{"u10100129":"Marvel NOW!","u10200129":"House of X","u10300129":"Krakoan Winter","u10400129":"Marvel Animation's X-Men '97"}},
    c288: {"name":"Marvel Boy","uniforms":{}},
    c252: {"name":"Maya Lopez (Echo)","uniforms":{"u10100252":"Marvel Studios' Hawkeye","u10200252":"Marvel Studios' Echo"}},
    c109: {"name":"Medusa","uniforms":{"u10100109":"Monsters Unleashed! (MFF Variant)","u10200109":"Inhumans vs X-Men","u10300109":"Ancient Curse"}},
    c244: {"name":"Mephisto","uniforms":{"u10100244":"Master of Hell"}},
    c90: {"name":"Misty Knight","uniforms":{}},
    c79: {"name":"Moon Knight","uniforms":{"u10100079":"Armored","u10200079":"Mr. Knight","u10300079":"Marvel Studios' Moon Knight","u10400079":"Blood Moon Knight"}},
    c177: {"name":"Morgan le Fay","uniforms":{"u10100177":"Fallen Soul","u10200177":"Classic"}},
    c70: {"name":"Ms. Marvel (Kamala Khan)","uniforms":{"u10100070":"Karachi Costume","u10200070":"Inhumans: Attilan Rising","u10300070":"Marvel Studios' Ms. Marvel","u10400070":"Marvel Studios' The Marvels","u10500070":"Marvel Animation's Marvel Zombies"}},
    c134: {"name":"Mysterio","uniforms":{"u10100134":"Spider-Man: Far From Home","u10200134":"Summer Mystery"}},
    c218: {"name":"Mystique","uniforms":{"u10100218":"Hellfire Gala"}},
    c47: {"name":"Nebula","uniforms":{"u10100047":"Classic","u10200047":"Marvel Studios' Avengers: Endgame","u10300047":"Team Suit","u10400047":"Marvel Studios' What If...?"}},
    c185: {"name":"Nick Fury","uniforms":{"u10100185":"Marvel Studios' Captain Marvel","u10200185":"Marvel Studios' The Marvels","u10300185":"Secret Avengers"}},
    c225: {"name":"Nova (Richard Rider)","uniforms":{"u10100225":"Marvel Cosmic Invasion"}},
    c105: {"name":"Odin","uniforms":{"u10100105":"All-Father","u10200105":"Avengers 1,000,000 BC","u10300105":"Lord of Asgard"}},
    c61: {"name":"Phil Coulson","uniforms":{"u10100061":"A.O.S. Season 3","u10200061":"Winter Ops"}},
    c223: {"name":"Phyla-Vell","uniforms":{"u10100223":"Marvel Cosmic Invasion"}},
    c256: {"name":"Polaris","uniforms":{"u10100256":"Uncanny X-Men"}},
    c69: {"name":"Proxima Midnight","uniforms":{"u10100069":"Marvel Studios' Avengers: Infinity War","u10200069":"Dark Obsidian Armor"}},
    c167: {"name":"Psylocke","uniforms":{"u10100167":"Disassembled","u10200167":"Hellfire Gala","u10300167":"Summer Vacation"}},
    c32: {"name":"Punisher","uniforms":{"u10100032":"Noir","u10200032":"War Journal","u10300032":"Marvel Studios' Daredevil","u10400032":"Marvel Legacy","u10500032":"Cosmic Ghost Rider","u10600032":"Fist of the Beast","u10700032":"Marvel Television's Daredevil: Born Again"}},
    c25: {"name":"Red Hulk","uniforms":{"u10100025":"Marvel NOW!","u10200025":"Symbiote of Vengeance","u10300025":"Marvel Studios' Captain America: Brave New World"}},
    c227: {"name":"Red She-Hulk","uniforms":{}},
    c15: {"name":"Red Skull","uniforms":{"u10100015":"Secret Wars: Red Skull","u10200015":"Hydra Armor","u10300015":"The Crimson Fall"}},
    c128: {"name":"Rogue","uniforms":{"u10100128":"Age of Apocalypse","u10200128":"Uncanny Avengers","u10300128":"Excalibur","u10400128":"Winter Ops"}},
    c48: {"name":"Ronan","uniforms":{"u10100048":"Annihilation","u10200048":"Marvel Studios' Captain Marvel","u10300048":"Annihilators"}},
    c130: {"name":"Sandman","uniforms":{"u10100130":"Beach Fortress"}},
    c95: {"name":"Satana","uniforms":{"u10100095":"Marvel Legacy","u10200095":"Ascended One"}},
    c231: {"name":"Scarlet Spider","uniforms":{"u10100231":"Dark Web","u10200231":"Gift Deliverer"}},
    c140: {"name":"Scarlet Witch","uniforms":{"u10100140":"Marvel Studios' Avengers: Infinity War","u10200140":"Uncanny Avengers","u10300140":"All-New, All-Different","u10400140":"Marvel Studios' WandaVision","u10500140":"Marvel Studios' Doctor Strange 2","u10600140":"Scarlet Witch","u10700140":"Marvel Animation's Marvel Zombies"}},
    c55: {"name":"She-Hulk","uniforms":{"u10100055":"All-New","u10200055":"Fantastic Four","u10300055":"Avengers","u10400055":"Marvel Studios' She-Hulk: Attorney at Law"}},
    c154: {"name":"Shuri","uniforms":{"u10100154":"Marvel Studios' Black Panther","u10200154":"Black Panther: Wakanda Forever","u10300154":"Marvel Studios' Black Panther: Wakanda Forever"}},
    c57: {"name":"Sif","uniforms":{"u10100057":"Modern","u10200057":"Asgard Invasion"}},
    c289: {"name":"Silver Samurai","uniforms":{}},
    c199: {"name":"Silver Surfer","uniforms":{"u10100199":"Black","u10200199":"Void Knight"}},
    c281: {"name":"Silver Surfer (Shalla-Bal)","uniforms":{}},
    c81: {"name":"Sin","uniforms":{"u10100081":"Rage Returned"}},
    c53: {"name":"Sister Grimm","uniforms":{"u10100053":"All-New, All-Different","u10200053":"Runaways","u10300053":"Princess Tsukimi"}},
    c275: {"name":"Sleeper","uniforms":{}},
    c66: {"name":"Spider-Gwen","uniforms":{"u10100066":"Gwendolyne Stacy","u10200066":"Gwenom","u10300066":"Spider-Man: Across the Spider-Verse"}},
    c65: {"name":"Spider-Man (Miles Morales)","uniforms":{"u10100065":"Into the Spider-Verse","u10200065":"Absolute Carnage","u10300065":"Anniversary Special","u10400065":"Spider-Man: Across the Spider-Verse","u10500065":"Ancient Curse"}},
    c126: {"name":"Storm","uniforms":{"u10100126":"X-Men Red","u10200126":"Inhumans vs X-Men","u10300126":"Krakoan Summer","u10400126":"Marvel Animation's X-Men '97"}},
    c262: {"name":"Sylvie","uniforms":{}},
    c216: {"name":"Taskmaster","uniforms":{"u10100216":"Marvel Studios' Black Widow","u10200216":"Marvel Studios' Thunderbolts*"}},
    c230: {"name":"Thane","uniforms":{"u10100230":"Phoenix Force"}},
    c75: {"name":"Thanos","uniforms":{"u10100075":"Secret Wars: Infinity","u10200075":"Marvel Studios' Avengers: Infinity War","u10300075":"Marvel Studios' Avengers: Endgame","u10400075":"Obsidian King","u10500075":"Wise Harvester","u10600075":"Thanos Wins","u10700075":"Annihilation"}},
    c8: {"name":"Thor","uniforms":{"u10100008":"Avengers: Age of Ultron","u10200008":"Unworthy","u10300008":"Marvel Studios' Thor: Ragnarok","u10400008":"Marvel Studios' Avengers: Infinity War","u10600008":"Marvel Studios' Avengers: Endgame","u10500008":"Team Suit","u10700008":"Herald of Thunder","u10800008":"Marvel Studios' Thor: Love and Thunder","u10900008":"All-Father Reborn"}},
    c138: {"name":"Titania","uniforms":{"u10100138":"Fear Itself"}},
    c272: {"name":"Valeria Richards","uniforms":{}},
    c144: {"name":"Valkyrie","uniforms":{"u10100144":"Fearless Defenders","u10200144":"Marvel Studios' Thor: Love and Thunder","u10300144":"Asgardians of the Galaxy"}},
    c42: {"name":"Venom","uniforms":{"u10100042":"Secret Wars: Marvel Zombies","u10200042":"Anti-Venom","u10300042":"War of the Realms","u10400042":"King in Black","u10500042":"Warstar","u10600042":"Snow Symbiote"}},
    c178: {"name":"White Fox","uniforms":{"u10100178":"Lifestyle Series 1","u10200178":"Lifestyle Series 2","u10300178":"Agent F-One"}},
    c31: {"name":"Winter Soldier","uniforms":{"u10100031":"Marvel Studios' Captain America: Civil War","u10200031":"Captain America","u10300031":"Marvel Studios' Avengers: Infinity War","u10400031":"Marvel Studios' The Falcon and the Winter Soldier","u10500031":"Revolution","u10600031":"Marvel Studios' Thunderbolts*"}},
    c125: {"name":"Wolverine","uniforms":{"u10100125":"Age of Apocalypse","u10200125":"All-New Marvel NOW!","u10300125":"X-Force","u10400125":"House of X","u10500125":"Enter the Phoenix","u10600125":"X Deaths of Wolverine","u10700125":"Marvel Studios' Deadpool & Wolverine"}},
    c92: {"name":"Wong","uniforms":{"u10100092":"Marvel Studios' Doctor Strange","u10200092":"Marvel Studios' Doctor Strange 2","u10300092":"What If... Zombies?!"}},
    c151: {"name":"X-23","uniforms":{"u10100151":"X-Force","u10200151":"All-New Wolverine","u10300151":"Target X"}},
    c46: {"name":"Yondu","uniforms":{"u10100046":"All-New, All-Different","u10200046":"Guardians of the Galaxy 2","u10300046":"Summer Vacation"}},
    c285: {"name":"Zeus","uniforms":{}},
};

// Older snapshots combined both languages in a single Agent Venom label.
function englishUniform(name, label) {
    return name === 'Agent Venom' && label === 'Guardiões da Galáxia\tGuardians of The Galaxy'
        ? 'Guardians of the Galaxy' : label;
}

// Keep literal custom names separate from catalogue references, even for names like "c38".
const characterIds = new Map(Object.entries(identities).map(([id, entry]) => [entry.name,id]));
function characterRef(name) {
    const id = characterIds.get(name);
    return id ? {id} : name;
}
function characterLabel(ref) {
    if (typeof ref === 'string') return ref;
    if (typeof ref?.id !== 'string' || !Object.hasOwn(identities,ref.id)) throw Error('Unknown character ID');
    return identities[ref.id].name;
}

function mapLists(lists, convert) {
    return Object.fromEntries(Object.entries(lists).map(([key,list]) => [key, {
        solador:list.solador.map(convert), suporte:list.suporte.map(convert)
    }]));
}

// Persist slots with their battle and colour. Row offsets exist only in the legacy UI model.
function encodeProgress(data, gear, nickname) {
    const battles = {};
    for (const mode of profiles) {
        data[mode].data.forEach((row,i) => {
            const slots = fields.map((field,j) => {
                const name = row[field];
                const character = characterRef(name);
                const uniform = englishUniform(name, row[field+'Uniform'] || '');
                const forms = identities[character.id]?.uniforms || {};
                const canonical = uniformAliases[name]?.[uniform] || uniform;
                const id = Object.keys(forms).find(key => forms[key] === canonical);
                return {character, uniform:id ? {id} : uniform, color:data[mode].colors[i+'-'+(j+2)+'-'+mode]};
            });
            battles[mode+'-'+row.Dia] = {restriction:row['Restrição'],slots};
        });
    }
    return {version:2, battles, nickname, equipment:Object.entries(gear).map(([name,color]) => [characterRef(name),color])};
}

function decodeProgress(saved) {
    if (saved.version !== 2) return saved;
    const data = {};
    let count = 0;
    for (const mode of profiles) {
        const colors = {};
        const rows = tableData[mode].data.map(({Dia},i) => {
            const battle = saved.battles[mode+'-'+Dia];
            if (!Array.isArray(battle?.slots) || battle.slots.length !== fields.length) throw Error('Invalid battle');
            count++;
            const row = {Dia, 'Restrição':battle.restriction};
            fields.forEach((field,j) => {
                const {character,uniform,color} = battle.slots[j];
                const name = characterLabel(character);
                row[field] = name;
                if (!original) {
                    if (typeof uniform === 'string') row[field+'Uniform'] = uniform;
                    else {
                        const forms = identities[character.id]?.uniforms;
                        if (!forms || !Object.hasOwn(forms,uniform.id)) throw Error('Unknown uniform ID');
                        const label = forms[uniform.id];
                        row[field+'Uniform'] = Object.keys(uniformAliases[name] || {}).find(key =>
                            uniformAliases[name][key] === label) || label;
                    }
                }
                if (color !== undefined) colors[i+'-'+(j+2)+'-'+mode] = color;
            });
            return row;
        });
        data[mode] = {colors, data:rows};
    }
    if (Object.keys(saved.battles).length !== count) throw Error('Unexpected battle');
    const gear = Object.fromEntries(saved.equipment.map(([ref,color]) => [characterLabel(ref),color]));
    return {...saved,tableData:data,equipment:gear};
}
