// Self-check: `node check.js`. Fails if a game or a language is missing something.
// `node check.js --fix` first rewrites the static game list in index.html.
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const elements = {};
const page = { document: {
    addEventListener() {},
    querySelectorAll: () => [],
    getElementById: id => elements[id] ??= {},
} };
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

// index.html carries the English game list, so crawlers that skip JavaScript still see it
page.renderGames(games);
const html = fs.readFileSync('index.html', 'utf8');
const fresh = Object.entries({ apps: 'hero-apps', games: 'games-grid' }).reduce((text, [name, id]) =>
    text.replace(new RegExp(`(<!-- ${name}:start -->)[^]*(<!-- ${name}:end -->)`), (_, start, end) => start + elements[id].innerHTML + end), html);
if (process.argv.includes('--fix')) fs.writeFileSync('index.html', fresh);
else assert(html === fresh, 'game list in index.html is out of date, run: node check.js --fix');
for (const game of games) assert(fresh.includes(game.url), `${game.name}: not in index.html`);

// promo.html: a post for every game, English text in step with main.js, an image per language
const promo = fs.readFileSync('promo.html', 'utf8');
for (const game of games) assert(promo.includes(game.url), `${game.name}: no post in promo.html`);
for (const [, name] of promo.matchAll(/data-promo="(\w+)"/g)) {
    for (const key of [`promo${name}`, `promo${name}Alt`]) assert(promo.includes(translations.en[key]), `promo.html: ${key} differs from main.js`);
    for (const lang of ['en', 'de', 'vi']) assert(fs.existsSync(`assets/promo/${name.toLowerCase()}-${lang}.jpg`), `promo: missing ${name} image for ${lang}`);
}

console.log(`OK: ${games.length} games, 3 languages`);
