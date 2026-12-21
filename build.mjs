// Bouwt de statische site naar dist/. Gebruik: node build.mjs
import { mkdir, writeFile, readFile, rm, cp } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { pages, groups, CHECKED } from './src/pages.mjs';
import { icon, doos, stapel } from './src/art.mjs';
import { teKoop } from './src/te-koop.mjs';

// true: alleen de te-koop-pagina. false (of WEBSHOP=1 node build.mjs): de volledige webshop.
const TE_KOOP = !process.env.WEBSHOP;

const SITE = 'https://teamgeschenk.nl';
const MAIL = 'info@teamgeschenk.nl';
const OUT = 'dist';
const TODAY = new Date().toISOString().slice(0, 10);
// Het vestigingsadres staat bewust nergens in de HTML: het verschijnt pas na een klik op /contact/ (zie src/app.js).
const LEGAL = 'Teamgeschenk is een handelsnaam van Matchcheck · KvK 42213411 · btw NL005590264B45';

const css = await readFile('src/style.css', 'utf8');
const js = await readFile('src/app.js', 'utf8');
const v = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = (slug) => (slug ? `/${slug}/` : '/');

// Overzichtspagina per groep (voor menu en kruimelpad)
const groupPath = { gelegenheid: 'gelegenheden', budget: 'budget', sector: 'sector', gids: 'gids', kern: null };
const groupIntro = {
  gelegenheid: 'Niet alleen met kerst: cadeaus voor elk moment in het jaar, van welkomstpakket tot afscheid.',
  budget: 'Ideeën per budget, met een rekenvoorbeeld voor de werkkostenregeling.',
  sector: 'Wat past bij de roosters, werkplekken en wensen in jouw sector.',
  gids: 'Uitleg over werkkostenregeling, aftrek en btw, met rekenhulpen. Gecontroleerd op ' + CHECKED + '.',
};
const byGroup = (g) => pages.filter((p) => p.group === g);
// Volgorde op de homepage en in de footer: eerst momenten die het hele jaar spelen. Zet kerst vooraan vanaf augustus.
const uitgelicht = ['afscheidscadeau-collega', 'welkomstpakket-nieuwe-medewerker', 'jubileum-cadeau', 'waardering-cadeau-medewerkers', 'zomercadeau-medewerkers', 'kerstpakket-personeel'].map((s) => pages.find((p) => p.slug === s));

const favicon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0b4f45"/><rect x="7" y="13" width="18" height="13" rx="2" fill="#fff"/><rect x="5" y="9" width="22" height="5" rx="1.5" fill="#fff"/><rect x="14" y="9" width="4" height="17" fill="#ffc23d"/></svg>')}`;

const nav = [
  ['/gelegenheden/', 'Gelegenheden'],
  ['/voorbeeldpakketten/', 'Voorbeelden'],
  ['/gids/', 'Gidsen'],
  ['/hoe-werkt-het/', 'Hoe werkt het'],
];

const footer = () => `<footer class="site"><div class="wrap">
<div class="cols">
<div><h2>Gelegenheden</h2><ul>${uitgelicht.map((p) => `<li><a href="${url(p.slug)}">${esc(p.h1)}</a></li>`).join('')}<li><a href="/gelegenheden/">Alle gelegenheden</a></li></ul></div>
<div><h2>Gidsen en rekenhulpen</h2><ul>${byGroup('gids').map((p) => `<li><a href="${url(p.slug)}">${esc(p.h1.startsWith('Rekenhulp') ? 'Rekenhulp vrije ruimte WKR' : p.h1)}</a></li>`).join('')}</ul></div>
<div><h2>Op budget en sector</h2><ul>${byGroup('budget').map((p) => `<li><a href="${url(p.slug)}">Tot ${p.slug.match(/\d+/)[0]} euro per persoon</a></li>`).join('')}<li><a href="/sector/">Per sector</a></li></ul></div>
<div><h2>Teamgeschenk</h2><ul><li><a href="/hoe-werkt-het/">Hoe werkt het</a></li><li><a href="/voorbeeldpakketten/">Voorbeeldpakketten</a></li><li><a href="/relatiegeschenken-met-logo/">Relatiegeschenken met logo</a></li><li><a href="/offerte/">Voorstel aanvragen</a></li><li><a href="/contact/">Contact</a></li><li><a href="/voorwaarden/">Voorwaarden</a></li><li><a href="/privacy/">Privacy</a></li></ul></div>
</div>
<p class="legal">${LEGAL} · <a href="mailto:${MAIL}">${MAIL}</a> · <a href="/contact/#adres">Vestigingsadres</a></p>
</div></footer>`;

// Tekening per pagina, en de gelegenheid die het aanvraagformulier dan alvast kiest.
const perPagina = {
  'kerstpakket-personeel': ['kerst', 'Kerstpakket', 'Kerstpakket', 'voor het hele team'],
  'kerstpakket-thuisbezorgen': ['thuis', 'Kerstpakket'],
  'eindejaarsgeschenk': ['eindejaar', 'Eindejaarsgeschenk'],
  'sinterklaas-cadeau-personeel': ['sint', 'Sinterklaas'],
  'zomercadeau-medewerkers': ['zomer', 'Zomercadeau', 'Zomercadeau', 'voor de vakantie'],
  'waardering-cadeau-medewerkers': ['waardering', 'Waardering', 'Waardering', 'zomaar, als bedankje'],
  'jubileum-cadeau': ['jubileum', 'Jubileum', 'Jubileumcadeau', '5, 12,5 of 25 jaar in dienst'],
  'welkomstpakket-nieuwe-medewerker': ['welkom', 'Welkomstpakket', 'Welkomstpakket', 'voor een nieuwe collega'],
  'afscheidscadeau-collega': ['afscheid', 'Afscheid', 'Afscheidscadeau', 'voor een collega die gaat'],
  'afscheidscadeau-collega-zorg': ['zorg', 'Afscheid'],
  'paaspakket-personeel': ['paas', 'Paaspakket'],
  'kerstpakket-personeelsvereniging': ['slinger', 'Kerstpakket'],
  'relatiegeschenken-met-logo': ['mok', 'Relatiegeschenk met logo'],
  'hoe-werkt-het': ['cadeau'],
  'offerte': ['kaart'], 'contact': ['envelop'], 'voorbeeldpakketten': ['cadeauGekozen'], 'gelegenheden': ['slinger'], 'budget': ['cadeau'], 'sector': ['team'], 'gids': ['rekenen'],
};
const groepIcoon = { gelegenheid: 'cadeau', budget: 'cadeau', sector: 'team', gids: 'rekenen' };

// Snelle prijsindicatie die doorgaat naar het aanvraagformulier. Werkt ook zonder JavaScript.
const snel = ({ g = '', b = 50, id }) => `<form class="snel" action="/offerte/" method="get" data-snel>
${g ? `<input type="hidden" name="g" value="${esc(g)}">` : ''}<div class="snel-n"><label for="${id}-n">Hoeveel mensen?</label><input id="${id}-n" name="n" type="number" min="1" step="1" inputmode="numeric" value="15"></div>
<fieldset><legend>Budget per persoon</legend><div class="keuzes">${[25, 50, 75, 100].map((x) => `<label><input type="radio" name="b" value="${x}"${x === b ? ' checked' : ''}><span>€ ${x}</span></label>`).join('')}</div></fieldset>
<p class="snel-uit" aria-live="polite"><strong>€ ${(15 * b).toLocaleString('nl-NL')}</strong> <span>excl. btw en verzending</span></p>
<button class="btn" type="submit">Vraag een voorstel aan</button></form>`;

const ctabox = `<div class="ctabox"><h2>Voorstel binnen jouw budget</h2><p>Vertel ons voor hoeveel mensen, welk budget per persoon en waar het naartoe moet. Je krijgt een voorstel met totaalprijs. Pas na jouw akkoord en betaling bestellen we.</p><p><a class="btn" href="/offerte/">Vraag een voorstel aan</a></p></div>`;

function layout({ slug, title, description, body, crumbs, noindex = false, wide = false, bare = false, art, aside = '' }) {
  const canonical = SITE + url(slug);
  const crumbHtml = crumbs
    ? `<nav class="crumbs" aria-label="Kruimelpad"><a href="/">Home</a>${crumbs.map(([h, t]) => (h ? ` › <a href="${h}">${esc(t)}</a>` : ` › <span>${esc(t)}</span>`)).join('')}</nav>`
    : '';
  const ld = crumbs
    ? `<script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [['/', 'Home'], ...crumbs.map(([h, t]) => [h || url(slug), t])].map(([h, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: SITE + h })),
      })}</script>`
    : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Teamgeschenk', url: SITE, email: MAIL, legalName: 'Matchcheck' })}</script>`;
  // De paginakop (kruimelpad, h1 en eventuele meta- of leadregel) krijgt een eigen gekleurde band.
  let kop = '';
  let rest = body;
  const m = bare ? null : body.match(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*(?:<p class="(?:meta|lead)">[\s\S]*?<\/p>)?/);
  if (m) {
    kop = `<div class="pagehead"><div class="wrap"><div>${crumbHtml}${m[0]}</div>${art ? icon(art, 'headart') : ''}</div></div>`;
    rest = body.slice(m[0].length);
  }
  const inhoud = bare ? rest : `<div class="wrap">${wide ? rest : `<div class="${aside ? 'metaside' : ''}"><article>${rest}</article>${aside ? `<aside>${aside}</aside>` : ''}</div>`}</div>`;
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_NL">
<meta property="og:site_name" content="Teamgeschenk">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta name="theme-color" content="#0b4f45">
<link rel="icon" href="${favicon}">
<link rel="preload" href="/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v=${v(css)}">
${ld}
</head>
<body>
<a class="skip" href="#inhoud">Naar de inhoud</a>
<header class="site"><div class="wrap">
<a class="logo" href="/"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="13" width="24" height="16" rx="2.500" fill="var(--brand)"/><rect x="2" y="8" width="28" height="7" rx="2" fill="var(--brand)"/><rect x="13" y="8" width="6" height="21" fill="#ffc23d"/><path d="M16 8C14 2 6 1 7 5c.5 3 5 3 9 3zM16 8c2-6 10-7 9-3-.5 3-5 3-9 3z" fill="none" stroke="#ffc23d" stroke-width="2.200" stroke-linejoin="round"/></svg><span>Teamgeschenk</span></a>
<nav class="main" aria-label="Hoofdmenu">${nav.map(([h, t]) => `<a href="${h}"${h === url(slug) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<a class="btn nav-cta" href="/offerte/">Voorstel aanvragen</a>
</div></header>
<main id="inhoud">
${kop}
${inhoud}
</main>
${footer()}
<script src="/app.js?v=${v(js)}" defer></script>
</body>
</html>
`;
}

const cards = (list) => `<ul class="kaarten">${list.map((p) => `<li><a href="${url(p.slug)}">${perPagina[p.slug] ? icon(perPagina[p.slug][0]) : ''}<span><strong>${esc(p.h1)}</strong><span>${esc(p.description)}</span></span></a></li>`).join('')}</ul>`;

const files = new Map(); // pad -> html
const sitemap = [];
const add = (slug, html, inSitemap = true) => {
  files.set(slug === '404' ? '404.html' : join(slug, 'index.html'), html);
  if (inSitemap) sitemap.push(url(slug));
};

// ---------- Inhoudspagina's ----------
for (const p of pages) {
  const gp = groupPath[p.group];
  const crumbs = gp ? [[`/${gp}/`, groups[p.group]], [null, p.h1]] : [[null, p.h1]];
  const meta = p.group === 'gids' ? `<p class="meta">Gecontroleerd op ${CHECKED}</p>` : '';
  const [art, optie] = perPagina[p.slug] || [groepIcoon[p.group]];
  const bedrag = p.group === 'budget' ? +p.slug.match(/\d+/)[0] : 50;
  const verwant = (p.group === 'gelegenheid' ? uitgelicht : byGroup(p.group)).filter((x) => x !== p).slice(0, 5);
  const aside = (p.group === 'gids' ? '' : `<div class="zijblok"><h2>Snel een indicatie</h2>${snel({ g: optie, b: bedrag, id: 'zij' })}</div>`)
    + (verwant.length && p.group !== 'kern' ? `<nav class="verwant" aria-label="Verwante pagina's"><h2>${esc(p.group === 'gids' ? 'Meer gidsen' : 'Bekijk ook')}</h2><ul>${verwant.map((x) => `<li><a href="${url(x.slug)}">${esc(x.h1)}</a></li>`).join('')}</ul></nav>` : '');
  add(p.slug, layout({ slug: p.slug, title: p.seoTitle, description: p.description, crumbs, art, aside, body: `<h1>${esc(p.h1)}</h1>${meta}${p.body}` }));
}

// ---------- Overzichtspagina's ----------
for (const [g, path] of Object.entries(groupPath)) {
  if (!path) continue;
  add(path, layout({
    slug: path, title: `${groups[g]} | Teamgeschenk`, description: `${groups[g]}: ${groupIntro[g]}`,
    crumbs: [[null, groups[g]]], wide: true, art: perPagina[path][0],
    body: `<h1>${esc(groups[g])}</h1><p class="lead">${esc(groupIntro[g])}</p>${cards(byGroup(g))}${ctabox}`,
  }));
}

// Voorbeeldpakketten: naam, prijs, gelegenheid, tekst, inhoud, tekening
const pakketten = [
  ['Brievenbusbedankje', 25, 'Waardering', 'Een klein bedankje dat door de brievenbus past, dus niemand hoeft thuis te zijn.', ['Chocolade', 'Thee of koffie', 'Persoonlijke kaart met jullie tekst'], ['chocolade', 'thee', 'kaart']],
  ['Koffiemoment met logo', 25, 'Relatiegeschenk met logo', 'Voor klanten of het eigen team: iets dat elke dag gebruikt wordt.', ['Mok of thermosbeker met jullie logo', 'Zak koffiebonen of gemalen koffie', 'Kaart met persoonlijke tekst'], ['mok', 'koffie', 'kaart']],
  ['Smaakpakket uit de regio', 50, 'Kerstpakket', 'Een klassiek pakket met een lokaal verhaal.', ['Lekkernijen van makers uit de regio', 'Jam of chutney met crackers', 'Noten of koekjes', 'Kaart met persoonlijke tekst'], ['kaas', 'jam', 'koekje', 'kaart']],
  ['Warme winter', 50, 'Eindejaarsgeschenk', 'Neutraal eindejaarsgeschenk zonder kerstthema, voor iedereen goed.', ['Zachte plaid', 'Thee en iets lekkers erbij', 'Kaart met persoonlijke tekst'], ['plaid', 'thee', 'kaart']],
  ['Thuiswerkpakket', 50, 'Welkomstpakket', 'Voor nieuwe collega\'s of een team dat veel thuis werkt.', ['Laptopstandaard of goede muismat', 'Notitieboek en pen van kwaliteit', 'Koffie of thee', 'Welkomstkaart van het team'], ['laptop', 'notitie', 'koffie', 'kaart']],
  ['Duurzaam pakket', 75, 'Kerstpakket', 'Minder vulling, meer kwaliteit: spullen die lang meegaan.', ['Thermosfles of lunchbox van goede kwaliteit', 'Houdbare biologische producten', 'Iets lekkers voor bij de koffie', 'Kaart met persoonlijke tekst'], ['thermos', 'olie', 'koekje', 'kaart']],
  ['Luxe kerstpakket', 100, 'Kerstpakket', 'Voor een jaar om te vieren.', ['Uitgebreide selectie delicatessen', 'Bubbels, ook alcoholvrij', 'Een blijvend product, bijvoorbeeld een snijplank met gravering', 'Kaart met persoonlijke tekst'], ['bubbels', 'kaas', 'plank', 'kaart']],
  ['Keuzecadeau', 0, 'Anders', 'Iedere medewerker kiest zelf uit een paar opties en vult zelf het bezorgadres in. Handig bij uiteenlopende wensen of als je geen adreslijst wilt delen.', ['Keuze uit 3 tot 5 cadeaus binnen jouw budget', 'Medewerker vult zelf het adres in', 'Werkt bij elk budget'], ['cadeau', 'cadeauGekozen', 'cadeau']],
];
const pakketKaart = ([naam, prijs, gel, tekst, inhoud, beeld]) => `<div class="pakket">
<div class="pakket-beeld">${doos(beeld)}<p class="prijs">${prijs ? `rond € ${prijs}` : 'elk budget'}</p></div>
<h3>${esc(naam)}</h3><p>${esc(tekst)}</p>
<ul>${inhoud.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
<p class="pakket-cta"><a href="/offerte/?g=${encodeURIComponent(gel)}${prijs ? `&amp;b=${prijs}` : ''}">Vraag dit pakket aan<span class="vh">: ${esc(naam)}</span></a></p></div>`;

// ---------- Home ----------
const budgetTekst = { 25: 'Een bedankje door de brievenbus', 50: 'Een compleet pakket of één goed product', 75: 'Kwaliteit met een blijvend cadeau', 100: 'Luxe, of iets om samen te doen' };
add('', layout({
  slug: '', title: 'Teamgeschenk: cadeaus voor teams van 5 tot 50 mensen',
  description: 'Cadeaus voor kleine teams: afscheid, jubileum, welkom, kerst en relatiegeschenken. Binnen jouw budget samengesteld en bezorgd op het werk of bij ieder thuis.',
  bare: true,
  body: `<section class="hero"><div class="wrap">
<div class="hero-tekst"><h1>Cadeaus voor kleine teams, het hele jaar door</h1>
<p class="lead">Voor bedrijven en praktijken met 5 tot 50 medewerkers in Nederland en Vlaanderen. Van afscheid en jubileum tot kerstpakket: jij kiest het budget per persoon, wij maken een voorstel en regelen de bezorging, op het werk of bij iedereen thuis.</p>
<div class="cta-row"><a class="btn" href="/offerte/">Vraag een voorstel aan</a><a class="btn ghost" href="/voorbeeldpakketten/">Bekijk voorbeelden</a></div></div>
${stapel()}
</div></section>
<div class="wrap snelbalk">${snel({ id: 'home' })}</div>
<section class="wrap"><h2 id="gelegenheden">Voor elke gelegenheid</h2>
<ul class="momenten">${uitgelicht.map((p) => { const [i, , kort, sub] = perPagina[p.slug]; return `<li><a href="${url(p.slug)}">${icon(i)}<strong>${esc(kort)}</strong><span>${esc(sub)}</span></a></li>`; }).join('')}</ul>
<p class="meer"><a href="/gelegenheden/">Alle gelegenheden bekijken</a></p></section>
<section class="band"><div class="wrap"><h2>Zo kan een pakket eruitzien</h2>
<p class="lead">Vier voorbeelden ter inspiratie. Elk pakket stellen we samen op jullie wensen. Bedragen zijn per persoon, exclusief btw en verzendkosten.</p>
<div class="pakketten">${[0, 2, 4, 6].map((i) => pakketKaart(pakketten[i])).join('')}</div>
<p class="meer"><a href="/voorbeeldpakketten/">Alle voorbeeldpakketten bekijken</a></p></div></section>
<section class="wrap"><h2>Zo werkt het</h2>
<ol class="steps steps-row">
<li><strong>Aanvraag</strong>Aantal, budget per persoon en bezorgwijze.</li>
<li><strong>Voorstel</strong>Samenstelling, totaalprijs en leverdatum.</li>
<li><strong>Betaling vooraf</strong>Via iDEAL of bankoverschrijving.</li>
<li><strong>Levering</strong>Op het werk of bij ieder thuis.</li>
</ol>
<p class="meer"><a href="/hoe-werkt-het/">Lees hoe bestellen werkt</a></p></section>
<section class="wrap"><h2>Kies je budget per persoon</h2>
<ul class="budgetten">${byGroup('budget').map((p) => { const b = p.slug.match(/\d+/)[0]; return `<li><a href="${url(p.slug)}"><strong>€ ${b}</strong><span>${budgetTekst[b]}</span></a></li>`; }).join('')}</ul></section>
<section class="band"><div class="wrap tweeluik"><div>${icon('rekenen')}<h2>Belasting slim geregeld</h2>
<p>Een cadeau voor je eigen medewerkers past vaak in de vrije ruimte van de werkkostenregeling. Voor geschenken aan klanten gelden andere regels voor aftrek en btw. Onze gidsen leggen het uit, met rekenhulpen.</p></div>
<ul class="lijst">${byGroup('gids').slice(0, 4).map((p) => `<li><a href="${url(p.slug)}">${esc(p.h1)}</a></li>`).join('')}<li><a href="/gids/">Alle gidsen en rekenhulpen</a></li></ul></div></section>
<section class="wrap tweeluik"><div>${icon('team')}<h2>Per sector</h2><p>Wat past bij de roosters, werkplekken en wensen van jullie team.</p></div>
<ul class="lijst">${byGroup('sector').map((p) => `<li><a href="${url(p.slug)}">${esc(p.h1.replace('Personeelscadeau voor de ', '').replace(/^./, (x) => x.toUpperCase()))}</a></li>`).join('')}</ul></section>
<div class="wrap">${ctabox}</div>`,
}));

// ---------- Offerte ----------
const opties = ['Kerstpakket', 'Eindejaarsgeschenk', 'Sinterklaas', 'Relatiegeschenk', 'Relatiegeschenk met logo', 'Welkomstpakket', 'Jubileum', 'Afscheid', 'Waardering', 'Zomercadeau', 'Paaspakket', 'Anders'];
add('offerte', layout({
  slug: 'offerte', title: 'Voorstel aanvragen | Teamgeschenk',
  description: 'Vraag vrijblijvend een voorstel aan voor kerstpakketten, relatiegeschenken of cadeaus voor medewerkers. Met direct een indicatie van de totaalprijs.',
  crumbs: [[null, 'Voorstel aanvragen']], art: 'kaart',
  body: `<h1>Voorstel aanvragen</h1>
<p>Vul het formulier in en je ziet direct een indicatie van het totaalbedrag. Met de knop open je een e-mail aan <a href="mailto:${MAIL}">${MAIL}</a> met al je gegevens erin; die verstuur je zelf vanuit je eigen mailprogramma. Je krijgt daarna een voorstel met samenstelling, totaalprijs en leverdatum. Een aanvraag is vrijblijvend.</p>
<form class="quote" id="offerte" action="mailto:${MAIL}" method="post" enctype="text/plain">
<div class="two">
<div><label for="naam">Naam</label><input id="naam" name="naam" autocomplete="name" required></div>
<div><label for="bedrijf">Bedrijf of organisatie</label><input id="bedrijf" name="bedrijf" autocomplete="organization" required></div>
</div>
<div class="two">
<div><label for="email">E-mail</label><input id="email" name="email" type="email" autocomplete="email" required></div>
<div><label for="telefoon">Telefoon <span class="meta">(optioneel)</span></label><input id="telefoon" name="telefoon" type="tel" autocomplete="tel"></div>
</div>
<div><label for="gelegenheid">Gelegenheid</label><select id="gelegenheid" name="gelegenheid">${opties.map((o) => `<option>${o}</option>`).join('')}</select></div>
<div class="two">
<div><label for="aantal">Aantal personen of pakketten</label><input id="aantal" name="aantal" type="number" min="1" step="1" inputmode="numeric" value="15" required></div>
<div><label for="budget">Budget per persoon, excl. btw (euro)</label><input id="budget" name="budget" type="number" min="5" step="1" inputmode="decimal" value="50" required></div>
</div>
<div class="result" id="indicatie" aria-live="polite">Vul aantal en budget in voor een indicatie.</div>
<div class="two">
<div><label for="bezorging">Bezorging</label><select id="bezorging" name="bezorging"><option>Op één adres</option><option>Per huisadres</option><option>Weet ik nog niet</option></select></div>
<div><label for="datum">Gewenste leverdatum <span class="meta">(optioneel)</span></label><input id="datum" name="datum" type="date"></div>
</div>
<div><label for="logo">Met bedrijfslogo?</label><select id="logo" name="logo"><option>Nee</option><option>Ja</option><option>Weet ik nog niet</option></select></div>
<div><label for="opmerking">Wensen of vragen <span class="meta">(optioneel)</span></label><textarea id="opmerking" name="opmerking" rows="4" placeholder="Bijvoorbeeld: alcoholvrij, dieetwensen, persoonlijke kaart"></textarea></div>
<div><button class="btn" type="submit">E-mail met aanvraag openen</button></div>
<p class="note" id="verzonden" hidden>Je mailprogramma is geopend met je aanvraag. Verstuur de e-mail om de aanvraag af te ronden. Lukt dat niet? Mail dan direct naar <a href="mailto:${MAIL}">${MAIL}</a>.</p>
<p class="meta">We gebruiken je gegevens alleen voor je aanvraag, zie ons <a href="/privacy/">privacybeleid</a>. Op een opdracht zijn onze <a href="/voorwaarden/">voorwaarden</a> van toepassing.</p>
</form>`,
}));

// ---------- Voorbeeldpakketten ----------
add('voorbeeldpakketten', layout({
  slug: 'voorbeeldpakketten', title: 'Voorbeeldpakketten voor medewerkers en relaties | Teamgeschenk',
  description: 'Voorbeelden van kerstpakketten, bedankjes en relatiegeschenken per budget, van 25 tot 100 euro per persoon. Elk pakket stellen we samen op jouw wensen.',
  crumbs: [[null, 'Voorbeeldpakketten']], wide: true, art: 'cadeauGekozen',
  body: `<h1>Voorbeeldpakketten</h1>
<p class="lead">Ter inspiratie: zo kan een pakket eruitzien bij verschillende budgetten. Elk pakket stellen we samen op jouw wensen, en in je voorstel staat de precieze inhoud. Bedragen zijn per persoon, exclusief btw en verzendkosten.</p>
<div class="pakketten">${pakketten.map(pakketKaart).join('')}</div>
<p class="meta">De tekeningen zijn een illustratie. De precieze inhoud staat in je voorstel.</p>
<div class="note"><p>Liever alcoholvrij, zonder bepaalde allergenen of met jullie logo? Zet het in je aanvraag, dan houden we er rekening mee bij de samenstelling.</p></div>
${ctabox}`,
}));

// ---------- Contact ----------
add('contact', layout({
  slug: 'contact', title: 'Contact | Teamgeschenk',
  description: 'Contact met Teamgeschenk: mail ons over kerstpakketten, relatiegeschenken of cadeaus voor medewerkers.',
  crumbs: [[null, 'Contact']], art: 'envelop',
  body: `<h1>Contact</h1>
<p>Vragen over een cadeau, een lopende bestelling of een samenwerking? Mail ons op <a href="mailto:${MAIL}">${MAIL}</a>. We beantwoorden mail op werkdagen.</p>
<p>Wil je meteen een prijs? Vraag dan een <a href="/offerte/">voorstel</a> aan, dan hebben we alle gegevens in één keer.</p>
<h2>Bedrijfsgegevens</h2>
<table><tbody>
<tr><th>Handelsnaam</th><td>Teamgeschenk</td></tr>
<tr><th>Onderneming</th><td>Matchcheck (eenmanszaak)</td></tr>
<tr id="adres"><th>Vestigingsadres</th><td aria-live="polite"><button type="button" class="linkknop" data-adres>Klik hier voor het adres</button><noscript> (Zet JavaScript aan, of mail ons, dan sturen we het adres.)</noscript></td></tr>
<tr><th>KvK-nummer</th><td>42213411</td></tr>
<tr><th>Btw-nummer</th><td>NL005590264B45</td></tr>
<tr><th>E-mail</th><td><a href="mailto:${MAIL}">${MAIL}</a></td></tr>
</tbody></table>`,
}));

// ---------- Voorwaarden ----------
add('voorwaarden', layout({
  slug: 'voorwaarden', title: 'Voorwaarden | Teamgeschenk',
  description: 'De voorwaarden van Teamgeschenk: voorstel, betaling vooraf, levering, klachten en aansprakelijkheid.',
  crumbs: [[null, 'Voorwaarden']],
  body: `<h1>Voorwaarden</h1>
<p class="meta">Versie ${TODAY}</p>
<h2>1. Wie wij zijn</h2>
<p>Teamgeschenk is een handelsnaam van Matchcheck, ingeschreven bij de KVK onder nummer 42213411. Ons vestigingsadres vind je op de <a href="/contact/#adres">contactpagina</a>. Deze voorwaarden gelden voor elk voorstel van en elke opdracht aan Teamgeschenk.</p>
<h2>2. Voor wie</h2>
<p>Wij leveren aan bedrijven en organisaties. Je bestelt namens je bedrijf of organisatie, niet als particulier.</p>
<h2>3. Voorstel</h2>
<p>Een aanvraag is vrijblijvend. Ons voorstel noemt de samenstelling, de totaalprijs inclusief verzendkosten en de verwachte leverdatum, en is 14 dagen geldig, tenzij er een andere termijn in staat. Prijzen van partners kunnen veranderen; daarom geldt de prijs uit het voorstel alleen binnen die termijn.</p>
<h2>4. Opdracht en betaling vooraf</h2>
<p>De opdracht komt tot stand als je het voorstel schriftelijk (ook per e-mail) accepteert. Je ontvangt dan een factuur, die je <strong>volledig vooraf</strong> betaalt via iDEAL of bankoverschrijving. Pas na ontvangst van de betaling plaatsen wij de bestelling bij onze productie- en bezorgpartner. De leverdatum gaat in na ontvangst van de betaling en, bij producten met logo, na jouw akkoord op het digitale voorbeeld.</p>
<h2>5. Producten met logo of persoonlijke tekst</h2>
<p>Je krijgt vooraf een digitaal voorbeeld. Na jouw akkoord gaat het in productie en kun je de opdracht niet meer wijzigen of annuleren. Je staat ervoor in dat je het logo en de teksten mag gebruiken.</p>
<h2>6. Annuleren</h2>
<p>Annuleren kan kosteloos zolang wij de bestelling nog niet bij onze partner hebben geplaatst; je krijgt dan het betaalde bedrag terug. Daarna kan het alleen als onze partner de bestelling ook kosteloos annuleert.</p>
<h2>7. Levering</h2>
<p>Wij leveren op één adres of op de huisadressen die jij aanlevert. Je zorgt voor juiste en volledige adressen. Leverdata zijn een verwachting, geen fatale termijn; we doen ons best om op tijd te leveren en laten het je direct weten als dat niet lukt. Een pakket dat niet bezorgd kan worden door een onjuist adres, versturen we opnieuw tegen de verzendkosten.</p>
<h2>8. Klachten</h2>
<p>Is iets beschadigd, onjuist of niet aangekomen? Meld het binnen 7 dagen na de leverdatum via <a href="mailto:${MAIL}">${MAIL}</a>, zo mogelijk met foto's. Bij een terechte klacht zorgen we voor vervanging of terugbetaling van het betreffende deel.</p>
<h2>9. Aansprakelijkheid</h2>
<p>Onze aansprakelijkheid is beperkt tot het factuurbedrag van de betreffende opdracht. Voor indirecte schade, zoals gevolgschade of gemiste omzet, zijn wij niet aansprakelijk, behalve bij opzet of grove schuld.</p>
<h2>10. Belastingen</h2>
<p>Uitleg op deze site over werkkostenregeling, aftrek en btw is algemene informatie en geen belastingadvies. Hoe een cadeau fiscaal uitpakt voor jouw bedrijf, bespreek je met je boekhouder.</p>
<h2>11. Toepasselijk recht</h2>
<p>Op deze voorwaarden en elke opdracht is Nederlands recht van toepassing.</p>`,
}));

// ---------- Privacy ----------
add('privacy', layout({
  slug: 'privacy', title: 'Privacy | Teamgeschenk',
  description: 'Hoe Teamgeschenk omgaat met je gegevens: welke gegevens we gebruiken, waarvoor, met wie we ze delen en hoe lang we ze bewaren.',
  crumbs: [[null, 'Privacy']],
  body: `<h1>Privacybeleid</h1>
<p class="meta">Versie ${TODAY}</p>
<p>Teamgeschenk (handelsnaam van Matchcheck, KvK 42213411) is verantwoordelijk voor de verwerking van de persoonsgegevens hieronder. Vragen? Mail <a href="mailto:${MAIL}">${MAIL}</a>. Ons vestigingsadres vind je op de <a href="/contact/#adres">contactpagina</a>.</p>
<h2>Geen cookies, geen tracking</h2>
<p>Deze site gebruikt geen cookies, geen analytics en geen advertentiepixels. De rekenhulpen werken alleen in je eigen browser; wat je daar invult, wordt niet naar ons verstuurd.</p>
<h2>Welke gegevens en waarvoor</h2>
<table><thead><tr><th>Gegevens</th><th>Doel</th><th>Grondslag</th></tr></thead><tbody>
<tr><td>Naam, bedrijf, e-mail, telefoon en de inhoud van je aanvraag</td><td>Je aanvraag beantwoorden en een voorstel maken</td><td>Verzoek om een overeenkomst te sluiten</td></tr>
<tr><td>Factuur- en betaalgegevens</td><td>De opdracht uitvoeren en de administratie bijhouden</td><td>Uitvoering van de overeenkomst en wettelijke plicht</td></tr>
<tr><td>Namen en (huis)adressen van ontvangers</td><td>Pakketten bezorgen</td><td>Uitvoering van de overeenkomst</td></tr>
</tbody></table>
<p>Lever je huisadressen van medewerkers aan, dan doe je dat als werkgever. Deel alleen wat nodig is voor de bezorging: naam en adres.</p>
<h2>Met wie we gegevens delen</h2>
<ul>
<li>De productie- of bezorgpartner die jouw bestelling maakt en verzendt: alleen namen en adressen van ontvangers, alleen voor die levering.</li>
<li>Cloudflare, dat deze website host en e-mail aan ${MAIL} doorstuurt. Bij het bezoeken van de site verwerkt Cloudflare technische gegevens zoals je IP-adres om de site te leveren en te beveiligen.</li>
<li>Google (Gmail), waar onze e-mail binnenkomt en wordt bewaard.</li>
</ul>
<p>We verkopen geen gegevens en gebruiken ze niet voor reclame van anderen.</p>
<h2>Hoe lang we gegevens bewaren</h2>
<ul>
<li>Aanvragen zonder opdracht: maximaal 1 jaar.</li>
<li>Adressen van ontvangers: we vragen onze partner ze na levering te verwijderen en verwijderen ze zelf na afhandeling van eventuele klachten, uiterlijk 3 maanden na levering.</li>
<li>Facturen en administratie: 7 jaar, vanwege de fiscale bewaarplicht.</li>
</ul>
<h2>Jouw rechten</h2>
<p>Je mag je gegevens inzien, laten verbeteren of laten verwijderen, en bezwaar maken tegen een verwerking. Mail daarvoor naar <a href="mailto:${MAIL}">${MAIL}</a>. Ben je het niet eens met hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de <a href="https://autoriteitpersoonsgegevens.nl/" rel="noopener">Autoriteit Persoonsgegevens</a>.</p>`,
}));

// ---------- 404 ----------
add('404', layout({
  slug: '404', title: 'Pagina niet gevonden | Teamgeschenk', description: 'Deze pagina bestaat niet (meer).', noindex: true,
  body: `<h1>Deze pagina bestaat niet</h1>
<p>De link is misschien veranderd of er zit een tikfout in. Probeer een van deze pagina's:</p>
<ul><li><a href="/">Home</a></li><li><a href="/gelegenheden/">Alle gelegenheden</a></li><li><a href="/gids/">Gidsen en rekenhulpen</a></li><li><a href="/offerte/">Voorstel aanvragen</a></li></ul>`,
}), false);

// ---------- Controle: het vestigingsadres mag nergens leesbaar in de uitvoer staan ----------
const adres = Buffer.from(js.match(/ADRES = '([^']+)'/)[1].split('').reverse().join(''), 'base64').toString('utf8');
for (const [path, tekst] of [...files, ['app.js', js], ['style.css', css]]) {
  for (const deel of [adres.split(',')[0], adres.match(/\d{4} [A-Z]{2}/)[0]]) if (tekst.includes(deel)) throw new Error(`Adres leesbaar in ${path}`);
}

// ---------- Te koop: alleen deze ene pagina publiceren ----------
if (TE_KOOP) {
  files.clear();
  sitemap.length = 0;
  add('', teKoop({ site: SITE, favicon }));
  add('404', teKoop({ site: SITE, favicon }), false);
}

// ---------- Schrijven ----------
await rm(OUT, { recursive: true, force: true });
for (const [path, html] of files) {
  const full = join(OUT, path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, html);
}
if (!TE_KOOP) {
  await writeFile(join(OUT, 'style.css'), css);
  await writeFile(join(OUT, 'app.js'), js);
}
await cp('src/fonts', join(OUT, 'fonts'), { recursive: true });
await writeFile(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `<url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);
await writeFile(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
await writeFile(join(OUT, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
await writeFile(join(OUT, '_redirects'), `http://www.teamgeschenk.nl/* https://teamgeschenk.nl/:splat 301\nhttps://www.teamgeschenk.nl/* https://teamgeschenk.nl/:splat 301\n`);

console.log(`Klaar: ${files.size} pagina's, ${sitemap.length} in sitemap -> ${OUT}/`);
