// Self-check: `node check.js`. Fails if a game or a language is missing something.
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const page = { document: { addEventListener() {} } };
vm.runInNewContext(fs.readFileSync('main.js', 'utf8') + ';this.data = { translations, projectDetails, fallbackGames };', page);
const { translations, projectDetails, fallbackGames } = page.data;
const games = JSON.parse(fs.readFileSync('games.json', 'utf8'));
const ids = list => list.map(g => g.id).join();

for (const lang of ['de', 'vi']) {
    assert.strictEqual(Object.keys(translations[lang]).sort().join(), Object.keys(translations.en).sort().join(), `${lang}: keys differ from en`);
}
assert.strictEqual(ids(fallbackGames), ids(games), 'fallbackGames in main.js is out of date');
for (const game of games) {
    const details = projectDetails[game.id];
    assert(details, `${game.name}: no entry in projectDetails`);
    assert(fs.existsSync(details.image), `${game.name}: missing ${details.image}`);
    for (const lang of ['en', 'de', 'vi']) {
        assert(details[lang], `${game.name}: no ${lang} text`);
        for (const genre of game.genres) {
            assert(lang === 'en' || translations[lang].genres[genre], `${lang}: genre "${genre}" not translated`);
        }
    }
}
console.log(`OK: ${games.length} games, 3 languages`);
