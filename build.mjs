// Bouwt de statische site naar dist/. Gebruik: node build.mjs
import { mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { pages, groups, CHECKED } from './src/pages.mjs';

const SITE = 'https://teamgeschenk.nl';
const MAIL = 'info@teamgeschenk.nl';
const OUT = 'dist';
const TODAY = new Date().toISOString().slice(0, 10);
const ADRES = 'Spoorstraat 17, 1815 BG Alkmaar';
const LEGAL = `Teamgeschenk is een handelsnaam van Matchcheck, ${ADRES}, KvK 42213411, btw NL005590264B45`;

const css = (await readFile('src/style.css', 'utf8')) + (await readFile('src/extra.css', 'utf8'));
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

const favicon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0f6b5c"/><rect x="7" y="13" width="18" height="13" rx="2" fill="#fff"/><rect x="5" y="9" width="22" height="5" rx="1.5" fill="#fff"/><rect x="14.5" y="9" width="3" height="17" fill="#c8553d"/></svg>')}`;

const nav = [
  ['/gelegenheden/', 'Gelegenheden'],
  ['/voorbeeldpakketten/', 'Voorbeelden'],
  ['/gids/', 'Gidsen'],
  ['/hoe-werkt-het/', 'Hoe werkt het'],
];

const footer = () => `<footer class="site"><div class="wrap">
<div class="cols">
<div><h4>Gelegenheden</h4><ul>${byGroup('gelegenheid').slice(0, 6).map((p) => `<li><a href="${url(p.slug)}">${esc(p.h1)}</a></li>`).join('')}<li><a href="/gelegenheden/">Alle gelegenheden</a></li></ul></div>
<div><h4>Gidsen en rekenhulpen</h4><ul>${byGroup('gids').map((p) => `<li><a href="${url(p.slug)}">${esc(p.h1.startsWith('Rekenhulp') ? 'Rekenhulp vrije ruimte WKR' : p.h1)}</a></li>`).join('')}</ul></div>
<div><h4>Op budget en sector</h4><ul>${byGroup('budget').map((p) => `<li><a href="${url(p.slug)}">Tot ${p.slug.match(/\d+/)[0]} euro per persoon</a></li>`).join('')}<li><a href="/sector/">Per sector</a></li></ul></div>
<div><h4>Teamgeschenk</h4><ul><li><a href="/hoe-werkt-het/">Hoe werkt het</a></li><li><a href="/voorbeeldpakketten/">Voorbeeldpakketten</a></li><li><a href="/relatiegeschenken-met-logo/">Relatiegeschenken met logo</a></li><li><a href="/offerte/">Voorstel aanvragen</a></li><li><a href="/contact/">Contact</a></li><li><a href="/voorwaarden/">Voorwaarden</a></li><li><a href="/privacy/">Privacy</a></li></ul></div>
</div>
<p class="legal">${LEGAL} · <a href="mailto:${MAIL}">${MAIL}</a></p>
</div></footer>`;

function layout({ slug, title, description, body, crumbs, noindex = false, wide = false }) {
  const canonical = SITE + url(slug);
  const crumbHtml = crumbs
    ? `<nav class="crumbs" aria-label="Kruimelpad"><a href="/">Home</a>${crumbs.map(([h, t]) => (h ? ` › <a href="${h}">${esc(t)}</a>` : ` › <span>${esc(t)}</span>`)).join('')}</nav>`
    : '';
  const ld = crumbs
    ? `<script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [['/', 'Home'], ...crumbs.map(([h, t]) => [h || url(slug), t])].map(([h, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: SITE + h })),
      })}</script>`
    : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Teamgeschenk', url: SITE, email: MAIL, legalName: 'Matchcheck', address: { '@type': 'PostalAddress', streetAddress: 'Spoorstraat 17', postalCode: '1815 BG', addressLocality: 'Alkmaar', addressCountry: 'NL' } })}</script>`;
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
<meta name="theme-color" content="#0f6b5c">
<link rel="icon" href="${favicon}">
<link rel="stylesheet" href="/style.css?v=${v(css)}">
${ld}
</head>
<body>
<a class="skip" href="#inhoud">Naar de inhoud</a>
<header class="site"><div class="wrap">
<a class="logo" href="/">Team<span>geschenk</span></a>
<nav class="main" aria-label="Hoofdmenu">${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a class="nav-cta" href="/offerte/">Voorstel aanvragen</a></nav>
</div></header>
<main id="inhoud"><div class="wrap">
${crumbHtml}
${wide ? body : `<article>${body}</article>`}
</div></main>
${footer()}
<script src="/app.js?v=${v(js)}" defer></script>
</body>
</html>
`;
}

const cards = (list) => `<div class="grid">${list.map((p) => `<div class="card"><h3><a href="${url(p.slug)}">${esc(p.h1)}</a></h3><p>${esc(p.description)}</p></div>`).join('')}</div>`;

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
  add(p.slug, layout({ slug: p.slug, title: p.seoTitle, description: p.description, crumbs, body: `<h1>${esc(p.h1)}</h1>${meta}${p.body}` }));
}

// ---------- Overzichtspagina's ----------
for (const [g, path] of Object.entries(groupPath)) {
  if (!path) continue;
  add(path, layout({
    slug: path, title: `${groups[g]} | Teamgeschenk`, description: `${groups[g]}: ${groupIntro[g]}`,
    crumbs: [[null, groups[g]]], wide: true,
    body: `<h1 class="page-h1">${esc(groups[g])}</h1><p class="lead">${esc(groupIntro[g])}</p>${cards(byGroup(g))}`,
  }));
}

// ---------- Home ----------
add('', layout({
  slug: '', title: 'Teamgeschenk: cadeaus voor medewerkers en relaties',
  description: 'Kerstpakketten, relatiegeschenken en cadeaus voor medewerkers, binnen jouw budget samengesteld en bezorgd op kantoor of bij ieder thuis. Voor bedrijven met 5 tot 50 medewerkers.',
  wide: true,
  body: `<section class="hero">
<h1>Cadeaus voor je team en relaties, zonder gedoe</h1>
<p class="lead">Jij kiest het budget per persoon, wij stellen een voorstel samen. Na akkoord en betaling regelen we de rest, tot bezorging bij iedereen thuis. Gemaakt voor bedrijven met 5 tot 50 medewerkers in Nederland en Vlaanderen.</p>
<div class="cta-row"><a class="btn" href="/offerte/">Vraag een voorstel aan</a><a class="btn ghost" href="/hoe-werkt-het/">Hoe werkt het</a></div>
</section>
<h2>Zo werkt het</h2>
<ol class="steps steps-row">
<li><strong>Aanvraag.</strong> Aantal, budget per persoon en bezorgwijze.</li>
<li><strong>Voorstel.</strong> Samenstelling, totaalprijs en leverdatum.</li>
<li><strong>Betaling vooraf.</strong> Via iDEAL of bankoverschrijving.</li>
<li><strong>Levering.</strong> Op kantoor of bij ieder thuis.</li>
</ol>
<h2 id="gelegenheden">Voor elke gelegenheid</h2>
${cards(byGroup('gelegenheid').slice(0, 6))}
<p><a href="/gelegenheden/">Alle gelegenheden bekijken</a></p>
<h2>Voorbeeldpakketten</h2>
<p>Van een brievenbusbedankje rond 25 euro tot een luxe kerstpakket rond 100 euro: <a href="/voorbeeldpakketten/">bekijk de voorbeelden</a> ter inspiratie.</p>
<h2>Op budget</h2>
${cards(byGroup('budget'))}
<h2>Belasting slim geregeld</h2>
<p>Een cadeau voor je eigen medewerkers past vaak in de vrije ruimte van de werkkostenregeling. Voor geschenken aan klanten gelden andere regels voor aftrek en btw. Onze gidsen leggen het uit, met rekenhulpen.</p>
${cards(byGroup('gids').slice(0, 3))}
<h2>Per sector</h2>
${cards(byGroup('sector'))}
<div class="ctabox"><h2>Voorstel binnen jouw budget</h2><p>Vertel ons voor hoeveel mensen, welk budget per persoon en waar het naartoe moet. Je krijgt een voorstel met totaalprijs. Pas na jouw akkoord en betaling bestellen we.</p><p><a class="btn" href="/offerte/">Vraag een voorstel aan</a></p></div>`,
}));

// ---------- Offerte ----------
const opties = ['Kerstpakket', 'Eindejaarsgeschenk', 'Sinterklaas', 'Relatiegeschenk', 'Relatiegeschenk met logo', 'Welkomstpakket', 'Jubileum', 'Afscheid', 'Waardering', 'Zomercadeau', 'Paaspakket', 'Anders'];
add('offerte', layout({
  slug: 'offerte', title: 'Voorstel aanvragen | Teamgeschenk',
  description: 'Vraag vrijblijvend een voorstel aan voor kerstpakketten, relatiegeschenken of cadeaus voor medewerkers. Met direct een indicatie van de totaalprijs.',
  crumbs: [[null, 'Voorstel aanvragen']],
  body: `<h1>Voorstel aanvragen</h1>
<p>Vul het formulier in en je ziet direct een indicatie van het totaalbedrag. Met de knop open je een e-mail aan <a href="mailto:${MAIL}">${MAIL}</a> met al je gegevens erin; die verstuur je zelf vanuit je eigen mailprogramma. Je krijgt daarna een voorstel met samenstelling, totaalprijs en leverdatum. Een aanvraag is vrijblijvend.</p>
<form class="quote" id="offerte" action="mailto:${MAIL}" method="post" enctype="text/plain">
<div class="two">
<div><label for="naam">Naam</label><input id="naam" name="naam" autocomplete="name" required></div>
<div><label for="bedrijf">Bedrijf</label><input id="bedrijf" name="bedrijf" autocomplete="organization" required></div>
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
const pakketten = [
  ['Brievenbusbedankje', 25, 'Waardering', 'Een klein bedankje dat door de brievenbus past, dus niemand hoeft thuis te zijn.', ['Chocolade', 'Thee of koffie', 'Persoonlijke kaart met jullie tekst']],
  ['Koffiemoment met logo', 25, 'Relatiegeschenk met logo', 'Voor klanten of het eigen team: iets dat elke dag gebruikt wordt.', ['Mok of thermosbeker met jullie logo', 'Zak koffiebonen of gemalen koffie', 'Kaart met persoonlijke tekst']],
  ['Smaakpakket uit de regio', 50, 'Kerstpakket', 'Een klassiek pakket met een lokaal verhaal.', ['Lekkernijen van makers uit de regio', 'Jam of chutney met crackers', 'Noten of koekjes', 'Kaart met persoonlijke tekst']],
  ['Warme winter', 50, 'Eindejaarsgeschenk', 'Neutraal eindejaarsgeschenk zonder kerstthema, voor iedereen goed.', ['Zachte plaid', 'Thee en iets lekkers erbij', 'Kaart met persoonlijke tekst']],
  ['Thuiswerkpakket', 50, 'Welkomstpakket', 'Voor nieuwe collega\'s of een team dat veel thuis werkt.', ['Laptopstandaard of goede muismat', 'Notitieboek en pen van kwaliteit', 'Koffie of thee', 'Welkomstkaart van het team']],
  ['Duurzaam pakket', 75, 'Kerstpakket', 'Minder vulling, meer kwaliteit: spullen die lang meegaan.', ['Thermosfles of lunchbox van goede kwaliteit', 'Houdbare biologische producten', 'Iets lekkers voor bij de koffie', 'Kaart met persoonlijke tekst']],
  ['Luxe kerstpakket', 100, 'Kerstpakket', 'Voor een jaar om te vieren.', ['Uitgebreide selectie delicatessen', 'Bubbels, ook alcoholvrij', 'Een blijvend product, bijvoorbeeld een snijplank met gravering', 'Kaart met persoonlijke tekst']],
  ['Keuzecadeau', 0, 'Anders', 'Iedere medewerker kiest zelf uit een paar opties en vult zelf het bezorgadres in. Handig bij uiteenlopende wensen of als je geen adreslijst wilt delen.', ['Keuze uit 3 tot 5 cadeaus binnen jouw budget', 'Medewerker vult zelf het adres in', 'Werkt bij elk budget']],
];
const foto = {"Brievenbusbedankje": "1577653937338-08c5ade88153", "Koffiemoment met logo": "1616241673111-508b4662c707", "Smaakpakket uit de regio": "1669825120306-413a557e2960", "Warme winter": "1764764138818-0b22ab4d4023", "Thuiswerkpakket": "1774451853657-a45138796465", "Duurzaam pakket": "1608755728617-aefab37d2edd", "Luxe kerstpakket": "1668432321756-5109ad1f5916", "Keuzecadeau": "1549465220-1a8b9238cd48"};
const img = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${Math.round(w * 2 / 3)}&fit=crop&auto=format&q=60`;
add('voorbeeldpakketten', layout({
  slug: 'voorbeeldpakketten', title: 'Voorbeeldpakketten voor medewerkers en relaties | Teamgeschenk',
  description: 'Voorbeelden van kerstpakketten, bedankjes en relatiegeschenken per budget, van 25 tot 100 euro per persoon. Elk pakket stellen we samen op jouw wensen.',
  crumbs: [[null, 'Voorbeeldpakketten']], wide: true,
  body: `<h1 class="page-h1">Voorbeeldpakketten</h1>
<p class="lead">Ter inspiratie: zo kan een pakket eruitzien bij verschillende budgetten. Elk pakket stellen we samen op jouw wensen, en in je voorstel staat de precieze inhoud. Bedragen zijn per persoon, exclusief btw en verzendkosten.</p>
<div class="grid pakketten">${pakketten.map(([naam, prijs, gel, tekst, inhoud]) => `<div class="card pakket">
<img class="pakket-foto" src="${img(foto[naam], 480)}" srcset="${img(foto[naam], 480)} 480w, ${img(foto[naam], 800)} 800w" sizes="(max-width:600px) 100vw, 260px" width="480" height="320" loading="lazy" alt="Sfeerbeeld bij ${esc(naam)}">
<p class="prijs">${prijs ? `rond ${prijs} euro` : 'elk budget'}</p>
<h3>${esc(naam)}</h3><p>${esc(tekst)}</p>
<ul>${inhoud.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
<p class="pakket-cta"><a class="btn ghost" href="/offerte/?g=${encodeURIComponent(gel)}${prijs ? `&amp;b=${prijs}` : ''}">Dit wil ik ook</a></p></div>`).join('')}</div>
<p class="meta">De foto's zijn sfeerbeelden van <a href="https://unsplash.com/" rel="noopener">Unsplash</a>. De inhoud en verpakking van jouw pakket kunnen afwijken; in je voorstel staat precies wat je krijgt.</p>
<div class="note"><p>Liever alcoholvrij, zonder bepaalde allergenen of met jullie logo? Zet het in je aanvraag, dan houden we er rekening mee bij de samenstelling.</p></div>
<div class="ctabox"><h2>Voorstel binnen jouw budget</h2><p>Vertel ons voor hoeveel mensen, welk budget per persoon en waar het naartoe moet. Je krijgt een voorstel met samenstelling en totaalprijs.</p><p><a class="btn" href="/offerte/">Vraag een voorstel aan</a></p></div>`,
}));

// ---------- Contact ----------
add('contact', layout({
  slug: 'contact', title: 'Contact | Teamgeschenk',
  description: 'Contact met Teamgeschenk: mail ons over kerstpakketten, relatiegeschenken of cadeaus voor medewerkers.',
  crumbs: [[null, 'Contact']],
  body: `<h1>Contact</h1>
<p>Vragen over een cadeau, een lopende bestelling of een samenwerking? Mail ons op <a href="mailto:${MAIL}">${MAIL}</a>. We beantwoorden mail op werkdagen.</p>
<p>Wil je meteen een prijs? Vraag dan een <a href="/offerte/">voorstel</a> aan, dan hebben we alle gegevens in één keer.</p>
<h2>Bedrijfsgegevens</h2>
<table><tbody>
<tr><th>Handelsnaam</th><td>Teamgeschenk</td></tr>
<tr><th>Onderneming</th><td>Matchcheck (eenmanszaak)</td></tr>
<tr><th>Adres</th><td>${ADRES}</td></tr>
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
<p>Teamgeschenk is een handelsnaam van Matchcheck, ${ADRES}, ingeschreven bij de KVK onder nummer 42213411. Deze voorwaarden gelden voor elk voorstel van en elke opdracht aan Teamgeschenk.</p>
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
<p>Teamgeschenk (handelsnaam van Matchcheck, ${ADRES}, KvK 42213411) is verantwoordelijk voor de verwerking van de persoonsgegevens hieronder. Vragen? Mail <a href="mailto:${MAIL}">${MAIL}</a>.</p>
<h2>Geen cookies, geen tracking</h2>
<p>Deze site gebruikt geen cookies, geen analytics en geen advertentiepixels. De foto's op de pagina met voorbeeldpakketten worden geladen van Unsplash; daarbij ziet Unsplash, zoals elke webserver, je IP-adres. De rekenhulpen werken alleen in je eigen browser; wat je daar invult, wordt niet naar ons verstuurd.</p>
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

// ---------- Schrijven ----------
await rm(OUT, { recursive: true, force: true });
for (const [path, html] of files) {
  const full = join(OUT, path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, html);
}
await writeFile(join(OUT, 'style.css'), css);
await writeFile(join(OUT, 'app.js'), js);
await writeFile(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `<url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);
await writeFile(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
await writeFile(join(OUT, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n`);
await writeFile(join(OUT, '_redirects'), `http://www.teamgeschenk.nl/* https://teamgeschenk.nl/:splat 301\nhttps://www.teamgeschenk.nl/* https://teamgeschenk.nl/:splat 301\n`);

console.log(`Klaar: ${files.size} pagina's, ${sitemap.length} in sitemap -> ${OUT}/`);
