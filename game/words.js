// LETTER MARKET — word list.
//
// Only words built from the market's 8 letters: A E I N O R S T.
// Every word here is a real, common English word. 2-10 letters.
// The list is the game's dictionary: a spelled word must be in it.

export const LETTERS = ['A', 'E', 'I', 'N', 'O', 'R', 'S', 'T'];

// Starting market price per letter ($).
export const START_PRICES = { A: 2, E: 2, I: 3, N: 4, O: 3, R: 4, S: 4, T: 3 };

// Deal weights (rough English frequency among these 8 letters).
export const DEAL_WEIGHTS = { A: 9, E: 12, I: 8, N: 7, O: 8, R: 6, S: 6, T: 9 };

export const WORDS = [
// 2 letters
'an', 'as', 'at', 'in', 'is', 'it', 'no', 'on',
'or', 'so', 'to',
// 3 letters
'air', 'ant', 'are', 'art', 'ate', 'ear', 'eat', 'eon',
'era', 'err', 'eta', 'ion', 'ire', 'nee', 'net', 'nit',
'nor', 'not', 'oar', 'oat', 'one', 'ore', 'rat', 'ret',
'roe', 'rot', 'sat', 'sea', 'see', 'set', 'sin', 'sir',
'sis', 'sit', 'son', 'sot', 'tan', 'tar', 'tat', 'tea',
'tee', 'ten', 'tie', 'tin', 'tit', 'toe', 'ton', 'tot',
// 4 letters
'anon', 'ante', 'anti', 'ants', 'area', 'aria', 'arts', 'ates',
'earn', 'ears', 'east', 'eats', 'eons', 'eras', 'erst', 'into',
'ions', 'ires', 'iron', 'naan', 'near', 'neat', 'neon', 'nest',
'nets', 'nine', 'nits', 'noes', 'none', 'noon', 'nose', 'note',
'oars', 'oats', 'ones', 'onto', 'ores', 'rain', 'rant', 'rare',
'rate', 'rats', 'rear', 'rein', 'rent', 'rest', 'riot', 'rise',
'rite', 'roan', 'roar', 'roes', 'root', 'rose', 'rote', 'roti',
'rots', 'sain', 'sane', 'sari', 'sate', 'seat', 'seen', 'seer',
'sees', 'sent', 'sera', 'sere', 'sets', 'sire', 'site', 'sits',
'snot', 'soar', 'soon', 'soot', 'sore', 'sort', 'sots', 'star',
'stir', 'tans', 'tare', 'tarn', 'taro', 'tars', 'tart', 'tats',
'tear', 'teas', 'teen', 'tees', 'tens', 'tern', 'test', 'tier',
'ties', 'tine', 'tins', 'tint', 'tire', 'tiro', 'tits', 'toes',
'tone', 'tons', 'toot', 'tore', 'tori', 'torn', 'tort', 'toss',
'tote', 'tots', 'tree', 'trio', 'trot', 'tsar',
// 5 letters
'aerie', 'anion', 'anise', 'aorta', 'arete', 'arias', 'arise', 'arose',
'arson', 'asian', 'asset', 'aster', 'astir', 'atone', 'atria', 'attar',
'eases', 'easts', 'eaten', 'eater', 'eerie', 'enter', 'erase', 'error',
'ester', 'inert', 'inset', 'inter', 'intro', 'irate', 'irons', 'nares',
'nests', 'niter', 'nitre', 'nitro', 'noise', 'noons', 'noria', 'norse',
'notes', 'oases', 'oasis', 'oaten', 'onset', 'orate', 'osier', 'otter',
'raise', 'rants', 'rarer', 'rares', 'rates', 'ratio', 'rears', 'reata',
'reins', 'rents', 'resin', 'retro', 'riots', 'risen', 'riser', 'rises',
'roars', 'roast', 'roost', 'roots', 'rosin', 'rotes', 'rotor', 'saint',
'saran', 'sarin', 'satin', 'sears', 'seats', 'seers', 'seine', 'senna',
'sense', 'serin', 'setae', 'seton', 'siren', 'sitar', 'snare', 'sneer',
'snore', 'snort', 'soars', 'sonar', 'sorer', 'sores', 'sorts', 'stain',
'stair', 'stare', 'stars', 'start', 'state', 'stats', 'steer', 'stein',
'stent', 'stern', 'stint', 'stoat', 'stone', 'store', 'stria', 'taint',
'taros', 'tarot', 'tarts', 'taser', 'taste', 'tater', 'tears', 'tease',
'teens', 'tenet', 'tenor', 'tense', 'tents', 'terns', 'terra', 'terse',
'testa', 'tests', 'tetra', 'tiara', 'tiers', 'tines', 'tints', 'tires',
'titan', 'toast', 'toner', 'tones', 'toots', 'torii', 'toros', 'torte',
'torts', 'totes', 'train', 'trait', 'trans', 'treat', 'treen', 'trees',
'tress', 'trier', 'tries', 'trine', 'trios', 'trite', 'trots', 'tsars',
// 6 letters
'aerate', 'aeries', 'aortas', 'arisen', 'arises', 'arsons', 'artier', 'artist',
'asians', 'assert', 'assist', 'astern', 'atoner', 'atones', 'attars', 'attest',
'attire', 'easter', 'eaters', 'eerier', 'enters', 'entire', 'erases', 'errors',
'estate', 'esters', 'inerts', 'insert', 'insets', 'insist', 'instar', 'intent',
'intern', 'intone', 'intros', 'irater', 'irones', 'nation', 'natter', 'neaten',
'neater', 'nester', 'netter', 'niters', 'nitres', 'noises', 'nonets', 'norias',
'notate', 'noters', 'notion', 'onions', 'onsets', 'orates', 'orient', 'orison',
'osiers', 'otiose', 'otters', 'raisin', 'rarest', 'ration', 'ratios', 'rattan',
'ratter', 'reason', 'rennet', 'renter', 'resent', 'resins', 'resist', 'resort',
'retain', 'retest', 'retina', 'retire', 'retort', 'retros', 'rioter', 'risers',
'roasts', 'roosts', 'rooter', 'rosier', 'rosins', 'rotate', 'rotors', 'rotten',
'saints', 'sanest', 'sarans', 'sarins', 'sateen', 'satins', 'satire', 'satori',
'searer', 'seiner', 'senate', 'senior', 'sennas', 'senses', 'serein', 'serene',
'serins', 'serosa', 'settee', 'setter', 'sienna', 'sierra', 'sinnet', 'sinter',
'sister', 'sitars', 'snares', 'sneers', 'snores', 'snorts', 'sonnet', 'sooner',
'sorest', 'sorter', 'stains', 'stairs', 'stares', 'starts', 'states', 'stator',
'steers', 'steins', 'stents', 'sterns', 'stints', 'stoats', 'stoner', 'stones',
'stores', 'strain', 'strait', 'strata', 'street', 'stress', 'striae', 'tannin',
'tantra', 'tarots', 'tartan', 'tartar', 'tasers', 'taster', 'tastes', 'taters',
'tatter', 'teaser', 'teeter', 'tenets', 'tenner', 'tennis', 'tenors', 'tenser',
'tenses', 'tensor', 'terras', 'terser', 'tester', 'testes', 'tetras', 'tiaras',
'titans', 'titian', 'toasts', 'toners', 'tooter', 'tortes', 'tosses', 'totter',
'trains', 'traits', 'treats', 'treens', 'triers', 'trines', 'triter',
// 7 letters
'aerates', 'aerator', 'airiest', 'anoints', 'artiest', 'artisan', 'artiste', 'artists',
'artsier', 'asserts', 'assists', 'attests', 'attires', 'eastern', 'easters', 'eeriest',
'entires', 'entrain', 'entries', 'estates', 'estrone', 'inertia', 'inserts', 'insists',
'instars', 'intense', 'intents', 'interns', 'intones', 'introit', 'iratest', 'ironers',
'ironies', 'iterate', 'nations', 'natters', 'neatens', 'neatest', 'neonate', 'nesters',
'netters', 'nitrate', 'nitrite', 'noisier', 'noniron', 'notates', 'notions', 'orients',
'orisons', 'raisins', 'ranters', 'rations', 'rattans', 'ratters', 'reasons', 'reenter',
'rennets', 'renters', 'rentier', 'resents', 'resists', 'resorts', 'restate', 'retains',
'retests', 'retinas', 'retires', 'retorts', 'retrain', 'retreat', 'rioters', 'roaster',
'rooster', 'rooters', 'rosiest', 'rotates', 'rotator', 'satiate', 'satires', 'satoris',
'searest', 'seaters', 'seiners', 'senates', 'senator', 'seniors', 'serener', 'serosas',
'settees', 'setters', 'siennas', 'sierras', 'sinters', 'sisters', 'sonnets', 'sooners',
'soonest', 'sorters', 'station', 'stators', 'stetson', 'stoners', 'strains', 'straits',
'streets', 'striate', 'tannins', 'tantras', 'tartans', 'tartars', 'tasters', 'tatters',
'teasers', 'teeters', 'tenners', 'tensest', 'tensors', 'terrene', 'terrine', 'testers',
'titians', 'tooters', 'tootsie', 'totters', 'traitor', 'tresses', 'tritest',
// 8 letters
'aerators', 'artisans', 'artistes', 'eateries', 'entrains', 'entrants', 'estrones', 'inertias',
'intenser', 'interior', 'introits', 'iterates', 'neonates', 'nitrates', 'nitrites', 'noisiest',
'rattiest', 'reenters', 'rentiers', 'reorient', 'restates', 'restrain', 'retrains', 'retreats',
'roasters', 'rotators', 'sanitate', 'satiates', 'senators', 'stations', 'stetsons', 'stresses',
'striates', 'terrenes', 'terrines', 'tootsies', 'traitors', 'treatise',
// 9 letters
'attention', 'insistent', 'interiors', 'reinstate', 'reorients', 'restrains', 'restraint', 'sanitates',
'sensation', 'transient', 'treatises',
// 10 letters
'attentions', 'insistents', 'reinstates', 'restraints', 'sanitation', 'sensations', 'transients', 'transistor',
'transition',
];
