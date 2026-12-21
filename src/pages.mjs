// Inhoud van Teamgeschenk.nl. Feiten over belasting alleen uit KVK en Belastingdienst (gecontroleerd 3-12-2026).
export const CHECKED = '3 december 2026';

const offerte = (tekst = 'Vraag een voorstel aan') =>
  `<div class="ctabox"><h2>Voorstel binnen jouw budget</h2><p>Vul in voor hoeveel mensen, welk budget per persoon en of we per adres moeten bezorgen. Je krijgt een voorstel met totaalprijs. Pas na jouw akkoord en betaling bestellen we.</p><p><a class="btn" href="/offerte/">${tekst}</a></p></div>`;

const fiscaalKort = `<div class="note"><p><strong>Belasting in het kort.</strong> Een cadeau aan je eigen medewerkers valt onder de <a href="/gids/kerstpakket-werkkostenregeling/">werkkostenregeling</a>. Een geschenk aan klanten of andere bedrijven is een <a href="/gids/relatiegeschenken-aftrekbaar/">relatiegeschenk</a>, met eigen regels voor aftrek en <a href="/gids/btw-relatiegeschenken/">btw</a>.</p></div>`;

// ---------- Gelegenheden ----------
const gelegenheid = (o) => ({
  group: 'gelegenheid', ...o,
  body: `
<p>${o.intro}</p>
<h2>Ideeën die goed vallen</h2>
<ul>${o.ideeen.map((i) => `<li>${i}</li>`).join('')}</ul>
<h2>Waar je op let</h2>
${o.letop.map((l) => `<h3>${l[0]}</h3><p>${l[1]}</p>`).join('')}
${o.extra || ''}
${fiscaalKort}
<h2>Zo regel je het</h2>
<ol class="steps">
<li>Vraag een voorstel aan met aantal, budget per persoon en bezorgwijze.</li>
<li>Je krijgt een voorstel met samenstelling, totaalprijs en leverdatum.</li>
<li>Akkoord? Je betaalt vooraf via iDEAL of bankoverschrijving.</li>
<li>Wij bestellen, en de pakketten gaan naar jullie kantoor of naar ieders huisadres.</li>
</ol>
${offerte()}
${o.faq ? `<h2>Veelgestelde vragen</h2>${o.faq.map((f) => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}` : ''}`,
});

const gelegenheden = [
  gelegenheid({
    slug: 'kerstpakket-personeel', h1: 'Kerstpakket voor personeel',
    seoTitle: 'Kerstpakket personeel: origineel, per adres | Teamgeschenk',
    description: 'Een kerstpakket voor je personeel regelen zonder gedoe: binnen budget samengesteld, per adres bezorgd en fiscaal handig via de werkkostenregeling.',
    intro: 'Een kerstpakket is voor veel medewerkers het moment waarop ze merken dat het jaar gezien is. Het hoeft niet groot te zijn, wel goed gekozen. Hieronder lees je hoe je een pakket kiest dat bij je team past, wat het kost en hoe je het fiscaal slim regelt.',
    ideeen: ['Een smaakpakket met lokale producten uit de regio van je bedrijf', 'Een duurzaam pakket met spullen die lang meegaan, zoals een goede thermosfles of plaid', 'Een "kies-zelf"-cadeau: medewerkers kiezen online uit een paar opties', 'Een pakket voor thuis: koffie, iets lekkers en een kaart met persoonlijke tekst', 'Een ervaring om samen te doen, zoals een cadeaubon voor een uitje', 'Een kleiner pakket plus een donatie aan een goed doel dat het team kiest'],
    letop: [['Budget per persoon', 'Volgens een KVK-enquête onder werkgevers ligt het budget voor een eindejaarsgeschenk vaak tussen de 50 en 100 euro per medewerker. Kies een bedrag dat je elk jaar kunt herhalen: een lager budget het jaar erna valt meer op dan een bescheiden pakket.'], ['Thuiswerkers en parttimers', 'Niet iedereen is in december op kantoor. Laat pakketten bij thuiswerkers direct thuis bezorgen, dan krijgt iedereen het op dezelfde dag.'], ['Dieetwensen en alcohol', 'Vraag vooraf naar allergieën en of alcohol gewenst is. Een alcoholvrije variant is tegenwoordig eerder regel dan uitzondering.']],
    faq: [['Wanneer moet ik een kerstpakket bestellen?', 'Hoe eerder, hoe meer keus. Leveranciers raken in december vol. Wil je zeker zijn van levering vóór kerst, vraag dan uiterlijk half november een voorstel aan.'], ['Is een kerstpakket belast voor de medewerker?', 'Niet als je het onderbrengt in de vrije ruimte van de werkkostenregeling. De Belastingdienst noemt het kerstpakket daar letterlijk als voorbeeld. Lees de <a href="/gids/kerstpakket-werkkostenregeling/">uitleg over de werkkostenregeling</a>.']],
  }),
  gelegenheid({
    slug: 'kerstpakket-thuisbezorgen', h1: 'Kerstpakket thuis laten bezorgen bij medewerkers',
    seoTitle: 'Kerstpakket thuisbezorgen bij medewerkers | Teamgeschenk',
    description: 'Kerstpakketten per huisadres laten bezorgen bij je medewerkers. Zo werkt het met een adreslijst, privacy en levering op dezelfde dag.',
    intro: 'Sinds hybride werken normaal is, haalt lang niet iedereen zijn pakket nog op kantoor op. Thuisbezorging lost dat op: elke medewerker krijgt het pakket op het eigen adres. Wel vraagt het om een goede adreslijst en duidelijke afspraken.',
    ideeen: ['Brievenbuspakket: past door de bus, dus niemand hoeft thuis te zijn', 'Compact smaakpakket met houdbare producten', 'Cadeau met persoonlijke kaart en de naam van de medewerker', 'Keuzecadeau: medewerker kiest zelf en vult zelf het adres in'],
    letop: [['De adreslijst', 'Lever één Excel-bestand aan met naam, straat, huisnummer, postcode en plaats. Controleer vooraf op tikfouten: een verkeerd adres is de meest voorkomende reden dat een pakket niet aankomt.'], ['Privacy', 'Huisadressen zijn persoonsgegevens. Deel alleen wat nodig is voor de bezorging en vraag of de bezorgpartner de gegevens na levering verwijdert. Bij een keuzecadeau vult de medewerker het adres zelf in, dan hoef je niets te delen.'], ['Verzendkosten', 'Bezorgen per adres kost per pakket verzendkosten. Die staan apart in het voorstel, zodat je kunt vergelijken met één levering op kantoor.']],
    faq: [['Wat als iemand niet thuis is?', 'Dan volgt de gewone werkwijze van de vervoerder: een tweede poging, levering bij de buren of een afhaalpunt. Brievenbuspakketten hebben dit probleem niet.']],
  }),
  gelegenheid({
    slug: 'eindejaarsgeschenk', h1: 'Eindejaarsgeschenk voor medewerkers',
    seoTitle: 'Eindejaarsgeschenk voor medewerkers kiezen | Teamgeschenk',
    description: 'Een eindejaarsgeschenk dat past bij je team en budget. Ideeën, budgetrichtlijnen en hoe je het belastingvrij regelt via de werkkostenregeling.',
    intro: 'In Vlaanderen heet het een eindejaarsgeschenk, in Nederland vaak een kerstpakket. Het idee is hetzelfde: het jaar afsluiten met iets voor iedereen die eraan bijdroeg. Volgens de KVK geeft 60 procent van de werkgevers elk jaar een eindejaarsgeschenk aan het personeel.',
    ideeen: ['Een neutraal "eindejaarspakket" zonder kerstthema, voor teams met verschillende achtergronden', 'Iets voor het nieuwe jaar: een mooie agenda, notitieboek of planner', 'Een warm pakket voor de winter: plaid, thee en iets lekkers', 'Een cadeaukaart met een persoonlijke bedankbrief van de directie'],
    letop: [['Neutraal of kerst?', 'Niet iedereen viert kerst. Een eindejaarsgeschenk zonder religieus thema voelt voor iedereen goed.'], ['Persoonlijk maken', 'Een handgeschreven of persoonlijke kaart maakt meer indruk dan een duurder pakket zonder woorden.']],
  }),
  gelegenheid({
    slug: 'sinterklaas-cadeau-personeel', h1: 'Sinterklaascadeau voor personeel',
    seoTitle: 'Sinterklaascadeau voor personeel en collega\'s | Teamgeschenk',
    description: 'Een sinterklaascadeau voor je medewerkers of collega\'s: ideeën, budget en hoe je het combineert met of los houdt van het kerstpakket.',
    intro: 'Sinterklaas is een typisch Nederlands moment om het team te verrassen, vaak met iets kleins en een knipoog. Sommige werkgevers geven met Sinterklaas een klein cadeau en met kerst niets, andere doen allebei. Kies wat bij jullie cultuur past.',
    ideeen: ['Een chocoladeletter met de beginletter van ieders naam', 'Een pakket met pepernoten, speculaas en een gedichtje', 'Een kleine surprise per afdeling, door collega\'s voor elkaar gemaakt', 'Een cadeau met het bedrijfslogo dat het hele jaar gebruikt wordt, zoals een goede mok'],
    letop: [['Timing', 'Sinterklaas valt op 5 december. Bestel ruim vóór half november, want rond de feestdagen zijn leveranciers druk.'], ['Combineren met kerst', 'Tel het sinterklaascadeau mee in je budget voor het einde van het jaar, ook voor de werkkostenregeling: alles telt mee in dezelfde vrije ruimte.']],
  }),
  gelegenheid({
    slug: 'zomercadeau-medewerkers', h1: 'Zomercadeau voor medewerkers',
    seoTitle: 'Zomercadeau medewerkers: ideeën en budget | Teamgeschenk',
    description: 'Een zomercadeau voor je team vlak voor de vakantie: ideeën, budget en waarom een cadeau in de zomer vaak meer opvalt dan met kerst.',
    intro: 'Met kerst krijgt iedereen iets. In de zomer verwacht niemand een cadeau, en dat maakt het juist sterk. Een klein zomercadeau voor de vakantie laat zien dat je het halfjaar waardeert.',
    ideeen: ['Een zomerpakket met zonnebrand, een waterfles en iets lekkers', 'Een picknickset of koeltas met het bedrijfslogo', 'Een cadeaubon voor een ijsje of terras met de familie', 'Een goed boek voor op vakantie, gekozen per team'],
    letop: [['Op tijd vóór de bouwvak', 'Plan de bezorging vóór de eerste vakantieweek in jouw regio, anders mist een deel van het team het.'], ['Klein is prima', 'Een zomercadeau hoeft niet duur te zijn. Het gaat om het onverwachte moment.']],
  }),
  gelegenheid({
    slug: 'waardering-cadeau-medewerkers', h1: 'Cadeau als waardering voor medewerkers',
    seoTitle: 'Waardering voor medewerkers tonen met een cadeau | Teamgeschenk',
    description: 'Een cadeau als waardering na een druk project, een mijlpaal of gewoon tussendoor. Ideeën, budget en hoe je het persoonlijk maakt.',
    intro: 'Waardering werkt het best als die onverwacht en specifiek is: na een zware periode, een gehaalde deadline of een tevreden klant. Een klein cadeau met een persoonlijke boodschap zegt dan meer dan een standaard bonus.',
    ideeen: ['Een "dankjewel"-pakket met een kaart waarin je het project noemt', 'Lunch of ontbijt voor het team, thuisbezorgd', 'Een kleine cadeaukaart met keuze uit meerdere winkels', 'Een plant of bloemen voor op het bureau of thuis'],
    letop: [['Maak het specifiek', 'Schrijf erbij waarvoor je bedankt. "Dank voor je inzet" is goed, "Dank dat je de klant in oktober uit de brand hielp" is beter.'], ['Gelijke behandeling', 'Bedank je een heel team, geef dan iedereen hetzelfde. Verschillen voelen al snel oneerlijk.']],
  }),
  gelegenheid({
    slug: 'jubileum-cadeau', h1: 'Jubileumcadeau voor een collega of medewerker',
    seoTitle: 'Jubileumcadeau collega of medewerker: ideeën | Teamgeschenk',
    description: 'Een jubileumcadeau voor 5, 12,5, 25 of 40 jaar in dienst. Ideeën per jubileum, budget en wat er fiscaal geldt.',
    intro: 'Een dienstjubileum is een mijlpaal die je niet ongemerkt voorbij laat gaan. Het cadeau groeit vaak mee met het aantal jaren. Hieronder ideeën per jubileum en wat je moet weten over belasting.',
    ideeen: ['5 jaar: een persoonlijk cadeau met naam of gravering', '12,5 jaar: een ervaring, zoals een diner of weekendje weg', '25 jaar: iets blijvends, zoals een horloge, kunstwerk of reis', '40 jaar: een cadeau samen met een moment voor collega\'s en familie'],
    letop: [['Belasting bij een jubileum', 'Voor een jubileumuitkering geldt bij de Belastingdienst een aparte regeling. Bespreek grotere bedragen altijd met je salarisadministratie of boekhouder voordat je het cadeau geeft.'], ['Samen met collega\'s', 'Veel teams leggen ook zelf iets bij elkaar. Combineer het cadeau van de werkgever met een kaart of bijdrage van collega\'s.']],
  }),
  gelegenheid({
    slug: 'welkomstpakket-nieuwe-medewerker', h1: 'Welkomstpakket voor een nieuwe medewerker',
    seoTitle: 'Welkomstpakket nieuwe medewerker (onboarding) | Teamgeschenk',
    description: 'Een welkomstpakket voor nieuwe medewerkers: wat erin hoort, wanneer je het stuurt en waarom het helpt bij een goede start.',
    intro: 'De eerste werkdag bepaalt voor een groot deel hoe iemand zich bij je bedrijf voelt. Een welkomstpakket, liefst al een paar dagen vóór de start thuisbezorgd, geeft een warm gevoel en maakt nieuwsgierig naar de eerste dag.',
    ideeen: ['Mok, waterfles en notitieboek met het bedrijfslogo', 'Iets lekkers voor de eerste week', 'Een kaart met een welkomstwoord van het team', 'Praktische spullen voor thuiswerken, zoals een laptopstandaard'],
    letop: [['Vooraf bezorgen', 'Stuur het pakket een paar dagen vóór de eerste werkdag naar het huisadres. Dan begint de kennismaking al thuis.'], ['Vaste voorraad of per persoon', 'Neem je regelmatig mensen aan, dan is een vast welkomstpakket per nieuwe medewerker het handigst. Je vraagt het per keer aan, zonder voorraad op kantoor.']],
  }),
  gelegenheid({
    slug: 'afscheidscadeau-collega', h1: 'Afscheidscadeau voor een collega',
    seoTitle: 'Afscheidscadeau collega of medewerker: ideeën | Teamgeschenk',
    description: 'Een afscheidscadeau voor een vertrekkende collega of een medewerker die met pensioen gaat. Ideeën, budget en hoe je het persoonlijk maakt.',
    intro: 'Bij een afscheid wil je iets geven dat bij de persoon past en herinnert aan de tijd samen. Of het nu om een nieuwe baan gaat of om pensioen: een persoonlijk cadeau doet meer dan iets algemeens.',
    ideeen: ['Een fotoboek of poster met foto\'s en berichten van collega\'s', 'Een cadeau dat past bij een hobby of het pensioen', 'Een ervaring, zoals een diner of workshop', 'Iets met de namen of handtekeningen van het team'],
    letop: [['Persoonlijk maken', 'Verzamel vooraf berichten van collega\'s. Dat is vaak het onderdeel dat het langst bewaard wordt.'], ['Pensioen', 'Bij pensioen na een lange loopbaan is een groter cadeau gebruikelijk. Overleg bij grote bedragen met je salarisadministratie.']],
    extra: `<h2>Eén cadeau voor een klein team</h2>
<p>In een klein bedrijf is een afscheid persoonlijk: iedereen kent elkaar. Spreek af of het cadeau van de werkgever komt, van de collega's samen of van allebei. Zo voorkom je twee losse cadeaus die op elkaar lijken.</p>
<p>Werk je in een praktijk of op een afdeling? Lees dan ook <a href="/afscheidscadeau-collega-zorg/">afscheidscadeau voor een collega in de zorg</a>.</p>`,
  }),
  gelegenheid({
    slug: 'afscheidscadeau-collega-zorg', h1: 'Afscheidscadeau voor een collega in de zorg',
    seoTitle: 'Afscheidscadeau collega zorg: ideeën voor het team | Teamgeschenk',
    description: 'Een afscheidscadeau voor een collega in de zorg: ideeën die passen bij wisselende diensten, een klein team en een persoonlijk afscheid.',
    intro: 'In een praktijk of op een afdeling werk je intensief samen, vaak in wisselende diensten. Daardoor is bijna nooit het hele team aanwezig bij een afscheid. Een goed cadeau brengt toch iedereen samen, ook de collega die net nachtdienst heeft.',
    ideeen: ['Een boek of doos met een kaartje van iedere collega, ook van wie die dag niet werkt', 'Een ontspanningspakket: thee, een plaid en iets lekkers voor na de laatste dienst', 'Een blijvend cadeau met een korte tekst of de naam van het team', 'Een cadeaubon voor een etentje of dagje weg, met een kaart van de afdeling', 'Bij pensioen: iets dat past bij de vrije tijd die komt'],
    letop: [['Wisselende diensten', 'Begin twee weken vooraf met verzamelen. Dan heeft iedereen minstens één dienst om een kaartje te schrijven of iets bij te dragen.'], ['Het moment kiezen', 'Kies een overdracht of teamoverleg waar de meeste collega\'s bij zijn. Lukt dat niet, laat het cadeau dan thuis bezorgen op de dag na de laatste dienst.'], ['Van de praktijk of van het team', 'Betaalt de werkgever, dan telt het cadeau mee voor de werkkostenregeling. Leggen collega\'s zelf geld in, dan is het een cadeau van collega\'s onder elkaar.']],
    faq: [['Wat geef je bij een kort dienstverband?', 'Een klein, persoonlijk gebaar is genoeg: een kaart met een paar concrete herinneringen en iets lekkers.'], ['Kunnen jullie ook één cadeau verzorgen?', 'Vraag het gerust aan. In het voorstel zie je de samenstelling, de prijs en de verzendkosten voordat je iets beslist.']],
  }),
  gelegenheid({
    slug: 'paaspakket-personeel', h1: 'Paaspakket voor personeel',
    seoTitle: 'Paaspakket voor personeel en relaties | Teamgeschenk',
    description: 'Een paaspakket voor je medewerkers of relaties: ideeën, budget en waarom Pasen een goed moment is buiten de drukke decembermaand.',
    intro: 'Pasen is een moment waarop weinig werkgevers iets geven, en dat maakt een paaspakket opvallend. Het past goed als voorjaarsmoment, na een druk eerste kwartaal.',
    ideeen: ['Een ontbijtpakket voor het paasweekend', 'Chocolade en bloemen of een voorjaarsplant', 'Een duurzaam pakket met lokale producten', 'Een kleine attentie met een kaart over het eerste kwartaal'],
    letop: [['Bezorgen vóór het lange weekend', 'Plan levering in de week vóór Pasen, zodat medewerkers het pakket mee kunnen nemen of thuis hebben.'], ['Ook voor relaties', 'Een paaspakket aan klanten valt op omdat weinig bedrijven het doen. Let dan op de regels voor <a href="/gids/relatiegeschenken-aftrekbaar/">relatiegeschenken</a>.']],
  }),
];

// ---------- Budget ----------
const budget = (bedrag, ideeen, tekst) => ({
  group: 'budget', slug: `cadeau-medewerkers-${bedrag}-euro`, h1: `Cadeau voor medewerkers tot ${bedrag} euro`,
  seoTitle: `Cadeau medewerkers tot ${bedrag} euro: ideeën | Teamgeschenk`,
  description: `Wat geef je je medewerkers voor ongeveer ${bedrag} euro per persoon? Ideeën, rekenvoorbeeld voor de werkkostenregeling en bezorging per adres.`,
  body: `<p>${tekst}</p>
<h2>Ideeën rond ${bedrag} euro per persoon</h2><ul>${ideeen.map((i) => `<li>${i}</li>`).join('')}</ul>
<h2>Rekenvoorbeeld werkkostenregeling</h2>
<p>De vrije ruimte is in 2026 2 procent over de eerste 400.000 euro fiscale loonsom en 1,18 procent daarboven (bron: <a href="https://www.belastingdienst.nl/wps/wcm/connect/nl/personeel-en-loon/content/werkkostenregeling" rel="noopener">Belastingdienst</a>). Bij een loonsom van 500.000 euro is dat 8.000 + 1.180 = 9.180 euro voor het hele jaar. Twintig cadeaus van ${bedrag} euro kosten ${20 * bedrag} euro en passen daar ruim in, zolang je de vrije ruimte niet al aan andere dingen hebt besteed.</p>
<p>Reken het voor je eigen bedrijf uit met de <a href="/gids/cadeau-personeel-belastingvrij/">rekenhulp vrije ruimte</a>.</p>
<h2>Bezorgkosten meetellen</h2><p>Laat je per adres bezorgen, tel dan de verzendkosten per pakket mee in het budget. Die staan apart in het voorstel.</p>
${offerte()}`,
});

const budgetten = [
  budget(25, ['Een goede mok of thermosbeker met logo en een zak koffie', 'Een brievenbuspakket met chocolade en een persoonlijke kaart', 'Een plantje met een kaartje voor op het bureau', 'Een cadeaukaart van 25 euro'], 'Met 25 euro per persoon kun je prima iets attents geven. Het werkt het best als het persoonlijk is: met een kaart, de naam van de medewerker of iets dat past bij jullie bedrijf.'),
  budget(50, ['Een smaakpakket met lokale producten', 'Een plaid of goede waterfles met een lekkere aanvulling', 'Een keuzecadeau waarbij de medewerker zelf kiest', 'Een ontbijt- of lunchpakket voor thuis'], 'Een budget van rond de 50 euro is gangbaar voor een kerstpakket of eindejaarsgeschenk. Je kunt hiermee een compleet pakket geven of een duurzaam product van goede kwaliteit.'),
  budget(75, ['Een uitgebreid kerstpakket met verse en houdbare producten', 'Een duurzaam pakket met een kwaliteitsproduct als middelpunt', 'Een ervaring zoals een cadeaubon voor een diner', 'Een keuzecadeau met meer luxe opties'], 'Met 75 euro per persoon zit je aan de ruime kant van wat werkgevers gemiddeld besteden. Kies dan voor kwaliteit boven kwantiteit: liever één mooi product dan een doos vol vulling.'),
  budget(100, ['Een luxe pakket met een duurzaam product van een bekend merk', 'Een ervaring voor twee personen', 'Een keuzecadeau met hoogwaardige producten', 'Een gepersonaliseerd cadeau met gravering'], 'Een budget van 100 euro per persoon ligt rond het gemiddelde van het KVK-onderzoek naar eindejaarsgeschenken. Bij dit bedrag is de werkkostenregeling extra belangrijk: controleer of je vrije ruimte groot genoeg is.'),
];

// ---------- Sectoren ----------
const sector = (slug, naam, tekst, tips) => ({
  group: 'sector', slug: `sector/${slug}`, h1: `Personeelscadeau voor de ${naam}`,
  seoTitle: `Kerstpakket en cadeau voor de ${naam} | Teamgeschenk`,
  description: `Cadeaus en kerstpakketten voor medewerkers in de ${naam}: wat past bij de werkdagen, roosters en wensen in jullie sector.`,
  body: `<p>${tekst}</p><h2>Waar je in de ${naam} op let</h2><ul>${tips.map((t) => `<li>${t}</li>`).join('')}</ul>${fiscaalKort}${offerte()}`,
});

const sectoren = [
  sector('zorg', 'zorg', 'Zorgmedewerkers werken in ploegen, ook met de feestdagen. Een cadeau dat op elk moment gebruikt kan worden en geen bederfelijke producten bevat, past daardoor beter dan een klassiek kerstpakket dat op één dag wordt uitgedeeld.', ['Thuisbezorgen werkt goed: niet iedereen is op hetzelfde moment op de afdeling', 'Kies houdbare producten of een keuzecadeau', 'Denk aan iets voor ontspanning na een dienst, zoals thee of een plaid', 'Vergeet invalkrachten en vaste oproepkrachten niet']),
  sector('praktijken', 'huisartsen-, tandarts- en fysiopraktijk', 'Een praktijk heeft vaak een klein, vast team: assistenten, behandelaars en iemand aan de balie. Iedereen draagt elke dag zichtbaar bij. Een cadeau mag hier persoonlijk zijn, en het moet te regelen zijn tussen de afspraken door.', ['Eén aanspreekpunt is genoeg: de praktijkmanager geeft aantal, budget en bezorgwijze door', 'Denk aan het hele jaar: een afscheid, een jubileum of een nieuwe collega vraagt net zo goed om aandacht als kerst', 'Laat thuisbezorgen als niet iedereen op dezelfde dagen werkt', 'Neem waarnemers, stagiairs en de schoonmaak mee', 'Zoek je iets voor een vertrekkende collega? Bekijk <a href="/afscheidscadeau-collega-zorg/">afscheidscadeau in de zorg</a>']),
  sector('onderwijs', 'onderwijs', 'In het onderwijs valt de laatste werkdag vóór de kerstvakantie vaak samen met de kerstviering op school. Een cadeau dat op die dag klaarligt, of al thuis is bezorgd, sluit het jaar mooi af.', ['Plan levering vóór de laatste schooldag van december', 'Neem ook onderwijsondersteuners, conciërges en schoonmakers mee', 'Een klein, persoonlijk cadeau met een kaart van de directie wordt gewaardeerd', 'Overweeg een zomercadeau vóór de grote vakantie']),
  sector('bouw-en-techniek', 'bouw en techniek', 'Monteurs en bouwvakkers werken op wisselende locaties en zijn zelden allemaal tegelijk op de zaak. Thuisbezorgen of een cadeau dat bij de jaarafsluiting wordt uitgedeeld, zorgt dat iedereen het krijgt.', ['Praktische cadeaus vallen goed: een goede thermosbeker, werkhandschoenen van kwaliteit, een powerbank', 'Combineer met iets lekkers voor thuis', 'Bezorgen per adres voorkomt dat pakketten op de bouwplaats blijven liggen', 'Vergeet zzp\'ers niet waarmee je vast werkt: dat zijn relatiegeschenken, met eigen regels']),
  sector('it-bedrijven', 'IT', 'IT-teams werken vaak hybride of volledig op afstand, soms verspreid over het land. Een cadeau dat thuis wordt bezorgd en past bij thuiswerken, sluit aan bij hoe het team werkt.', ['Thuiswerkspullen van goede kwaliteit: laptopstandaard, koptelefoonhouder, goede mok', 'Een keuzecadeau, zodat iedereen kiest wat bij hem of haar past', 'Lever op één dag aan alle adressen, dan voelt het als een gezamenlijk moment', 'Combineer met een online teammoment']),
  sector('horeca', 'horeca', 'In de horeca is december de drukste maand. Een cadeau in januari, als het rustiger is, valt vaak meer op dan midden in de kerstdrukte.', ['Overweeg een cadeau in januari als bedankje voor de drukke periode', 'Denk aan iets om zelf uit te gaan: een cadeaubon voor een restaurant of uitje', 'Neem ook oproepkrachten en flexwerkers mee', 'Houd het praktisch: weinig opslagruimte in de zaak, dus liever thuisbezorgen']),
  sector('kantoor-mkb', 'kantoor en het mkb', 'In een klein bedrijf kent iedereen elkaar. Een cadeau mag daar persoonlijker zijn dan bij een groot concern, en een kaart met een persoonlijke tekst van de eigenaar maakt het af.', ['Persoonlijk boven groot: noem iets van ieders jaar in de kaart', 'Thuisbezorgen voor wie hybride werkt', 'Een vast budget per jaar maakt het voorspelbaar en eerlijk', 'Controleer je vrije ruimte in de werkkostenregeling, die is bij een kleine loonsom beperkt']),
];

// ---------- Gidsen (fiscaal) ----------
const gidsen = [
  {
    group: 'gids', slug: 'gids/relatiegeschenken-aftrekbaar', h1: 'Zijn relatiegeschenken aftrekbaar?',
    seoTitle: 'Relatiegeschenken aftrekbaar? Regels 2026 uitgelegd | Teamgeschenk',
    description: 'Zijn relatiegeschenken aftrekbaar van de winst? De 80%- en 73,5%-regel, de drempel van 5.700 euro en het verschil tussen eenmanszaak en bv.',
    body: `
<p>Een relatiegeschenk is een cadeau aan een klant, leverancier of ander bedrijf waarmee je zaken doet. Het is iets anders dan een geschenk voor je eigen personeel: dat valt onder de <a href="/gids/kerstpakket-werkkostenregeling/">werkkostenregeling</a>. Voor relatiegeschenken gelden de regels voor zogeheten gemengde kosten.</p>
<h2>Twee manieren om af te trekken</h2>
<p>De Belastingdienst rekent relatiegeschenken in het algemeen tot representatiekosten. Daarvoor kies je elk jaar één van twee methoden:</p>
<table><thead><tr><th>Rechtsvorm</th><th>Methode 1: percentage</th><th>Methode 2: drempel</th></tr></thead><tbody>
<tr><td>Eenmanszaak, vof, maatschap, cv (inkomstenbelasting)</td><td>80% van de kosten aftrekbaar</td><td>Eerste 5.700 euro niet aftrekbaar, alles daarboven wel</td></tr>
<tr><td>Bv, nv, stichting, vereniging (vennootschapsbelasting)</td><td>73,5% van de kosten aftrekbaar</td><td>Drempel van 5.700 euro, of hoger als 0,4% van de loonsom van je werknemers hoger uitkomt</td></tr>
</tbody></table>
<p>De drempel was 5.700 euro in 2025 en is volgens de <a href="https://www.belastingdienst.nl/wps/wcm/connect/nl/ondernemers/content/welke-kosten-van-winst-aftrekken" rel="noopener">Belastingdienst</a> in 2026 gelijk gebleven. De percentages staan ook in het <a href="https://www.kvk.nl/runnen-en-groeien/relatiegeschenken-en-belasting-dit-zijn-de-regels/" rel="noopener">overzicht van de KVK</a>.</p>
<h2>Welke methode is gunstiger?</h2>
<p>Geef je weinig uit aan representatie (minder dan ongeveer 28.500 euro per jaar als eenmanszaak), dan levert de 80%-regel meer aftrek op. Bij hogere uitgaven wordt de drempel gunstiger. Reken het hieronder uit.</p>
<div class="calc" data-calc="gemengd"><label for="gk">Jouw representatiekosten dit jaar (euro)</label><br><input id="gk" type="number" min="0" step="100" value="3000"><p class="calc-out" aria-live="polite"></p></div>
<h2>Wijziging voor bv's vanaf 2026</h2>
<p>Voor de vennootschapsbelasting is de berekening van de 0,4%-grens per 2026 veranderd. Tot en met 2025 telde ook loon mee dat via de werkkostenregeling werd vergoed. Vanaf 2026 telt alleen nog loon waarover echt loonbelasting is ingehouden (bron: <a href="https://www.sra.nl/nieuws/000000/2025/10/soms-meer-aftrek-gemengde-kosten-in-vpb-vanaf-2026" rel="noopener">SRA</a>). Laat je boekhouder uitrekenen welke methode voor jouw bv het voordeligst is.</p>
<h2>En de btw?</h2>
<p>Voor de btw geldt een aparte grens per relatie per jaar. Lees <a href="/gids/btw-relatiegeschenken/">btw op relatiegeschenken</a> en <a href="/gids/relatiegeschenk-btw-boeken/">hoe je een relatiegeschenk boekt</a>.</p>
<div class="warn"><p>Dit is algemene uitleg, geen persoonlijk belastingadvies. De bedragen gelden voor 2025 en 2026 en kunnen per jaar veranderen. Twijfel je, overleg dan met je boekhouder.</p></div>
${offerte('Relatiegeschenk aanvragen')}`,
  },
  {
    group: 'gids', slug: 'gids/btw-relatiegeschenken', h1: 'Btw op relatiegeschenken: mag je die aftrekken?',
    seoTitle: 'Btw relatiegeschenken aftrekken: de 227-euroregel | Teamgeschenk',
    description: 'Mag je de btw op relatiegeschenken aftrekken? Uitleg van de drempel van 227 euro per relatie per jaar en wat er gebeurt als je daarboven komt.',
    body: `
<p>Koop je een cadeau voor een klant of zakenrelatie, dan betaal je daarover btw. Of je die btw mag terugvragen, hangt af van hoeveel je in een jaar aan dezelfde relatie geeft.</p>
<h2>De drempel van 227 euro per relatie</h2>
<p>Volgens de <a href="https://www.kvk.nl/runnen-en-groeien/relatiegeschenken-en-belasting-dit-zijn-de-regels/" rel="noopener">KVK</a> heeft de Belastingdienst een drempel bepaald van 227 euro. Blijven je geschenken aan één relatie binnen een kalenderjaar onder dat bedrag, dan mag je de betaalde btw volledig aftrekken als voorbelasting.</p>
<p>Let op: een relatie is in dit geval een bedrijf, geen persoon. Geef je aan vijf mensen bij hetzelfde bedrijf een geschenk, dan blijft de grens 227 euro voor dat bedrijf samen.</p>
<h2>Kom je erboven?</h2>
<p>Dan mag je de btw op de geschenken aan die relatie in principe niet aftrekken. Het is alles of niets: je trekt de btw volledig af, of helemaal niet. Er is een uitzondering als de ontvanger het geschenk zelf zakelijk had kunnen kopen en daarbij minstens 30% btw had mogen aftrekken. Die uitzondering is complex; vraag je boekhouder of die voor jou geldt.</p>
<h2>Rekenhulp</h2>
<div class="calc" data-calc="btw"><label for="bp">Aantal geschenken per relatie (bedrijf) dit jaar</label><br><input id="bp" type="number" min="1" value="3"><br><br><label for="bb">Bedrag per geschenk, excl. btw (euro)</label><br><input id="bb" type="number" min="0" step="1" value="45"><p class="calc-out" aria-live="polite"></p></div>
<h2>Geschenken aan eigen personeel</h2>
<p>Voor cadeaus aan je eigen medewerkers gelden andere regels. Die vallen onder de <a href="/gids/kerstpakket-werkkostenregeling/">werkkostenregeling</a>.</p>
<div class="warn"><p>Algemene uitleg, geen persoonlijk advies. De KVK noemt geen jaartal bij het bedrag van 227 euro; controleer bij twijfel het actuele bedrag bij de Belastingdienst of je boekhouder.</p></div>
${offerte('Relatiegeschenk aanvragen')}`,
  },
  {
    group: 'gids', slug: 'gids/kerstpakket-werkkostenregeling', h1: 'Kerstpakket en de werkkostenregeling',
    seoTitle: 'Kerstpakket personeel en werkkostenregeling 2026 | Teamgeschenk',
    description: 'Hoe valt een kerstpakket onder de werkkostenregeling (WKR)? De vrije ruimte in 2026, de eindheffing van 80% en een voorbeeldberekening.',
    body: `
<p>Een kerstpakket voor je personeel is loon in natura. Toch hoeft de medewerker er meestal geen belasting over te betalen. Dat komt door de werkkostenregeling (WKR): je mag een deel van je loonsom onbelast besteden aan vergoedingen en cadeaus. De Belastingdienst noemt het kerstpakket daarbij letterlijk als voorbeeld, net als een cadeaubon of sportabonnement.</p>
<h2>De vrije ruimte in 2026</h2>
<table><thead><tr><th>Jaar</th><th>Over fiscale loon tot en met 400.000 euro</th><th>Over fiscale loon boven 400.000 euro</th></tr></thead><tbody>
<tr><td>2025</td><td>2,00%</td><td>1,18%</td></tr><tr><td>2026</td><td>2,00%</td><td>1,18%</td></tr></tbody></table>
<p>Bron: <a href="https://www.belastingdienst.nl/wps/wcm/connect/nl/personeel-en-loon/content/werkkostenregeling" rel="noopener">Belastingdienst, werkkostenregeling</a>. De percentages voor 2027 waren op ${CHECKED} nog niet gepubliceerd.</p>
<h2>Wat als je erboven komt?</h2>
<p>Besteed je meer dan de vrije ruimte, dan betaal je als werkgever 80% belasting over het deel erboven: de eindheffing werkkostenregeling. De medewerker merkt daar niets van. De vrije ruimte geldt per jaar; wat je niet gebruikt, vervalt.</p>
<h2>Rekenvoorbeeld</h2>
<p>Een bedrijf met 15 medewerkers en een fiscale loonsom van 600.000 euro heeft in 2026 een vrije ruimte van 8.000 euro (2% van 400.000) plus 2.360 euro (1,18% van 200.000) = 10.360 euro. Een kerstpakket van 75 euro voor 15 mensen kost 1.125 euro en past daar ruim in, als de rest van de vrije ruimte niet al op is.</p>
<p>Reken het zelf uit met de <a href="/gids/cadeau-personeel-belastingvrij/">rekenhulp vrije ruimte</a>.</p>
<h2>Tips</h2>
<ul><li>Houd bij wat je in het jaar al uit de vrije ruimte hebt besteed, zoals andere cadeaus of vergoedingen.</li><li>Een sinterklaascadeau, zomercadeau en kerstpakket tellen allemaal mee in dezelfde vrije ruimte.</li><li>Lees ook <a href="/gids/kerstpakket-personeel-aftrekbaar/">of een kerstpakket aftrekbaar is</a>, met de btw-grens per medewerker.</li><li>Geef je klanten of andere bedrijven een pakket, dan gelden de regels voor <a href="/gids/relatiegeschenken-aftrekbaar/">relatiegeschenken</a>.</li></ul>
<div class="warn"><p>Algemene uitleg, geen persoonlijk advies. Voor bijzondere situaties, zoals een concern of hoge bedragen per medewerker, overleg je met je salarisadministratie of boekhouder.</p></div>
${offerte('Kerstpakket aanvragen')}`,
  },
  {
    group: 'gids', slug: 'gids/cadeau-personeel-belastingvrij', h1: 'Rekenhulp: hoeveel mag je belastingvrij aan personeel geven?',
    seoTitle: 'Rekenhulp vrije ruimte WKR 2026: cadeau personeel | Teamgeschenk',
    description: 'Bereken je vrije ruimte in de werkkostenregeling 2026 en zie hoeveel je per medewerker belastingvrij kunt besteden aan een cadeau of kerstpakket.',
    body: `
<p>Met deze rekenhulp zie je hoe groot je vrije ruimte in de werkkostenregeling in 2026 is, en hoeveel daarvan per medewerker overblijft voor een cadeau. Gebruik je fiscale loonsom over het hele jaar.</p>
<div class="calc" data-calc="wkr">
<label for="ls">Fiscale loonsom van het hele jaar (euro)</label><br><input id="ls" type="number" min="0" step="1000" value="500000"><br><br>
<label for="al">Al besteed uit de vrije ruimte dit jaar (euro)</label><br><input id="al" type="number" min="0" step="100" value="2000"><br><br>
<label for="mw">Aantal medewerkers</label><br><input id="mw" type="number" min="1" value="12">
<p class="calc-out" aria-live="polite"></p></div>
<h2>Hoe de rekenhulp rekent</h2>
<p>De vrije ruimte is in 2026 2,00% over de eerste 400.000 euro fiscale loon en 1,18% over het deel daarboven (bron: <a href="https://www.belastingdienst.nl/wps/wcm/connect/nl/personeel-en-loon/content/werkkostenregeling" rel="noopener">Belastingdienst</a>). Wat je dit jaar al uit de vrije ruimte hebt besteed, gaat ervan af. Het restant delen we door het aantal medewerkers.</p>
<p>Kom je boven de vrije ruimte uit, dan betaal je 80% eindheffing over het deel erboven. Dat kan een bewuste keuze zijn, maar het is goed om het vooraf te weten.</p>
<div class="warn"><p>Indicatie op basis van de regels voor 2026, geen persoonlijk advies. Gerichte vrijstellingen en bijzondere regelingen zitten niet in deze rekenhulp.</p></div>
${offerte()}`,
  },
  {
    group: 'gids', slug: 'gids/kerstpakket-thuiswerkers-versturen', h1: 'Kerstpakketten versturen naar thuiswerkers: zo pak je het aan',
    seoTitle: 'Kerstpakket naar thuiswerkers versturen: stappenplan | Teamgeschenk',
    description: 'Stappenplan om kerstpakketten naar de huisadressen van je medewerkers te sturen: adreslijst, privacy, timing, kosten en wat te doen bij niet thuis.',
    body: `
<p>Werkt een deel van je team thuis, dan is één levering op kantoor niet genoeg. Met deze stappen regel je dat iedereen het pakket op tijd thuis krijgt.</p>
<ol class="steps">
<li><strong>Bepaal wie er thuis moet ontvangen.</strong> Vraag het na in plaats van te gokken. Sommige thuiswerkers halen het liever op kantoor op.</li>
<li><strong>Verzamel de adressen veilig.</strong> Gebruik je personeelsadministratie of laat medewerkers zelf hun adres invullen via een formulier. Deel alleen naam en adres, niets anders.</li>
<li><strong>Kies een pakket dat te versturen is.</strong> Breekbare flessen en verse producten zijn lastiger. Een brievenbuspakket of compact pakket met houdbare producten komt het beste aan.</li>
<li><strong>Plan de verzenddatum.</strong> Kies een dag in de week vóór kerst, niet de laatste dag. In december zijn vervoerders druk.</li>
<li><strong>Kondig het aan.</strong> Laat medewerkers weten dat er een pakket aankomt, met de verwachte dag. Dan wordt het niet geweigerd of kwijtgeraakt.</li>
<li><strong>Controleer de levering.</strong> Vraag de track-en-trace-gegevens op en volg op wie geen pakket heeft ontvangen.</li>
</ol>
<h2>Wat kost bezorgen per adres?</h2>
<p>Je betaalt per pakket verzendkosten. Hoeveel hangt af van formaat en gewicht; een brievenbuspakket is het goedkoopst. In ons voorstel staan de verzendkosten per adres apart, zodat je ze kunt vergelijken met één levering op kantoor.</p>
<h2>Privacy</h2>
<p>Huisadressen zijn persoonsgegevens. Deel ze alleen met de partij die bezorgt, alleen voor deze levering, en vraag om verwijdering na afloop. Lees ook ons <a href="/privacy/">privacybeleid</a>.</p>
${offerte('Pakketten per adres aanvragen')}`,
  },
];


// ---------- Extra pagina's (3-12-2026) ----------
const KVK_EIND = 'https://www.kvk.nl/runnen-en-groeien/eindejaarsgeschenk-voor-je-personeel/';
const extraGidsen = [
  {
    group: 'gids', slug: 'gids/kerstpakket-personeel-aftrekbaar', h1: 'Is een kerstpakket voor personeel aftrekbaar?',
    seoTitle: 'Kerstpakket personeel aftrekbaar? Vpb, IB en btw | Teamgeschenk',
    description: 'Is een kerstpakket voor je personeel aftrekbaar? Uitleg over de werkkostenregeling, de btw-grens van 227 euro per medewerker en de beperkte aftrek van eten en drinken.',
    body: `
<p>Bij een kerstpakket voor je eigen medewerkers spelen drie vragen door elkaar: betaalt de medewerker belasting, mag jij de btw terugvragen en mag je de kosten van de winst aftrekken? We behandelen ze een voor een.</p>
<h2>1. Loonbelasting: via de werkkostenregeling</h2>
<p>Een kerstpakket is loon in natura, maar je kunt het onbelast geven via de vrije ruimte van de <a href="/gids/kerstpakket-werkkostenregeling/">werkkostenregeling</a>. In 2026 is die 2,00% over de eerste 400.000 euro fiscale loon en 1,18% daarboven. Ga je erboven, dan betaal je als werkgever 80% eindheffing over het meerdere. De medewerker merkt daar niets van.</p>
<h2>2. Btw: de grens van 227 euro per medewerker</h2>
<p>Volgens de <a href="${KVK_EIND}" rel="noopener">KVK</a> mag je de btw op giften en geschenken aan je personeel aftrekken als je per werknemer minder dan 227 euro (exclusief btw) per jaar uitgeeft. Houd daarom per medewerker bij wat je in een jaar geeft: het kerstpakket, maar ook een sinterklaas- of zomercadeau telt mee.</p>
<h2>3. Winstaftrek: let op bij eten en drinken</h2>
<p>Kosten van voedsel, drank en genotmiddelen zijn voor de belasting gemengde kosten. Die zijn maar beperkt aftrekbaar: 80% in de inkomstenbelasting of 73,5% in de vennootschapsbelasting, of je kiest voor de drempel van 5.700 euro. Lees de uitleg bij <a href="/gids/relatiegeschenken-aftrekbaar/">relatiegeschenken aftrekbaar</a>, daar staat ook een rekenhulp.</p>
<p>Of die beperking ook geldt voor een kerstpakket dat je via de werkkostenregeling geeft, is niet helemaal duidelijk. Een gerechtshof oordeelde dat dit soort kosten dan beperkt aftrekbaar blijft; de Hoge Raad heeft daar nog geen uitspraak over gedaan (zie de <a href="https://www.moore-drv.nl/gemengde-kosten-via-de-werkkostenregeling-beperkt-aftrekbaar/" rel="noopener">uitleg van Moore DRV</a>). Laat je boekhouder bepalen hoe je het in jouw aangifte verwerkt.</p>
<p>Voor bv's is de berekening van de drempel vanaf 2026 veranderd: voor de 0,4% van de loonsom telt alleen nog loon waarover echt loonbelasting is ingehouden (bron: <a href="https://www.sra.nl/nieuws/000000/2025/10/soms-meer-aftrek-gemengde-kosten-in-vpb-vanaf-2026" rel="noopener">SRA</a>).</p>
<h2>Een pakket zonder eten en drinken</h2>
<p>Kies je een cadeau zonder voedsel en drank, zoals een plaid, thermosfles of notitieboek, dan speelt de beperkte aftrek voor eten en drinken niet. De werkkostenregeling en de btw-grens gelden dan wel gewoon.</p>
<div class="warn"><p>Algemene uitleg, geen persoonlijk advies. Bedragen voor 2026. Overleg bij twijfel met je boekhouder of salarisadministratie.</p></div>
${offerte('Kerstpakket aanvragen')}`,
  },
  {
    group: 'gids', slug: 'gids/relatiegeschenk-btw-boeken', h1: 'Relatiegeschenk boeken: met of zonder btw?',
    seoTitle: 'Relatiegeschenk boeken met of zonder btw? | Teamgeschenk',
    description: 'Boek je een relatiegeschenk inclusief of exclusief btw? Zo verwerk je het in je administratie, met de grens van 227 euro per relatie per jaar.',
    body: `
<p>Je hebt een geschenk gekocht voor een klant of zakenrelatie en de factuur ligt voor je. Boek je die nu met of zonder btw? Dat hangt af van één vraag: blijf je dit jaar bij deze relatie onder de 227 euro?</p>
<h2>Onder de 227 euro per relatie: zonder btw</h2>
<p>Blijven je geschenken aan één relatie (een bedrijf, niet een persoon) in het kalenderjaar onder de 227 euro, dan mag je de btw volledig aftrekken (bron: <a href="https://www.kvk.nl/runnen-en-groeien/relatiegeschenken-en-belasting-dit-zijn-de-regels/" rel="noopener">KVK</a>). Je boekt dan:</p>
<ul><li>het bedrag <strong>exclusief btw</strong> als kosten, bijvoorbeeld op representatiekosten of relatiegeschenken;</li><li>de btw als <strong>voorbelasting</strong>, die je terugvraagt in je btw-aangifte.</li></ul>
<h2>Boven de 227 euro: met btw</h2>
<p>Kom je bij een relatie boven de 227 euro, dan mag je de btw op de geschenken aan die relatie in principe niet aftrekken. Het is alles of niets. Je boekt dan het <strong>volledige bedrag inclusief btw</strong> als kosten, zonder voorbelasting.</p>
<h2>Voorbeeld</h2>
<table><thead><tr><th>Situatie</th><th>Kosten</th><th>Voorbelasting</th></tr></thead><tbody>
<tr><td>2 geschenken van 50 euro excl. btw aan dezelfde klant (100 euro)</td><td>100,00 euro</td><td>21,00 euro</td></tr>
<tr><td>3 geschenken van 90 euro excl. btw aan dezelfde klant (270 euro)</td><td>326,70 euro</td><td>0 euro</td></tr>
</tbody></table>
<p class="meta">Voorbeeld met 21% btw. Op eten en drinken geldt meestal een lager tarief.</p>
<p>Controleer je eigen situatie met de <a href="/gids/btw-relatiegeschenken/">rekenhulp btw op relatiegeschenken</a>.</p>
<h2>Houd een lijst per relatie bij</h2>
<p>Omdat de grens per relatie per jaar geldt, weet je bij het eerste geschenk niet altijd of je eronder blijft. Houd daarom per relatie bij wat je geeft. Kom je later in het jaar alsnog boven de 227 euro, dan klopt de eerder afgetrokken btw niet meer; vraag je boekhouder hoe je dat corrigeert.</p>
<h2>En de winstbelasting?</h2>
<p>Los van de btw gelden voor de kosten zelf de regels voor gemengde kosten: 80% of 73,5% aftrekbaar, of de drempel van 5.700 euro. Lees <a href="/gids/relatiegeschenken-aftrekbaar/">zijn relatiegeschenken aftrekbaar?</a></p>
<div class="warn"><p>Algemene uitleg, geen persoonlijk advies. De KVK noemt geen jaartal bij het bedrag van 227 euro; controleer bij twijfel het actuele bedrag bij de Belastingdienst of je boekhouder.</p></div>
${offerte('Relatiegeschenk aanvragen')}`,
  },
];

const extraGelegenheden = [
  gelegenheid({
    slug: 'kerstpakket-personeelsvereniging', h1: 'Kerstpakket via de personeelsvereniging',
    seoTitle: 'Kerstpakket personeelsvereniging: zo regel je het | Teamgeschenk',
    description: 'Regelt de personeelsvereniging de kerstpakketten? Zo pak je het aan: budget per lid, wie er meedoet, bezorging per adres en betaling vanuit de vereniging.',
    intro: 'In veel bedrijven regelt de personeelsvereniging de kerstpakketten, soms naast of in plaats van een pakket van de werkgever. Het bestuur bestaat meestal uit vrijwilligers met weinig tijd, dus een eenvoudige aanpak helpt. Hieronder lees je hoe je het als vereniging regelt.',
    ideeen: ['Eén pakket voor alle leden, met een alcoholvrije variant op aanvraag', 'Een keuzecadeau: leden kiezen zelf uit een paar opties', 'Een pakket met lokale producten, passend bij de regio van het bedrijf', 'Een kleiner pakket plus een bijdrage aan een activiteit voor alle leden'],
    letop: [['Wie krijgt een pakket?', 'Leg vooraf vast of alleen leden een pakket krijgen, of ook nieuwe collega\'s, uitzendkrachten en gepensioneerde leden. Dan zijn er geen discussies achteraf.'], ['Budget per lid', 'Reken terug vanuit de kas: het beschikbare bedrag gedeeld door het aantal ontvangers. Houd rekening met verzendkosten als je per adres laat bezorgen.'], ['Betaling en factuur', 'Wij werken met betaling vooraf. De factuur kan op naam van de vereniging, zodat de penningmeester alles netjes kan verantwoorden.'], ['Samen met de werkgever', 'Geeft de werkgever ook iets, stem dan af wie wat geeft. Of en hoe een bijdrage van de werkgever aan de vereniging fiscaal meetelt, hangt af van de opzet; bespreek dat met de salarisadministratie.']],
    faq: [['Kan elke medewerker zijn eigen adres doorgeven?', 'Ja. Bij een keuzecadeau vult ieder lid zelf het adres in. Anders levert de vereniging één lijst aan met naam en adres; meer gegevens zijn niet nodig.'], ['Hoe vroeg moeten we bestellen?', 'Vraag uiterlijk half november een voorstel aan als je zeker wilt zijn van levering vóór kerst.']],
  }),
];

// ---------- Kernpagina's ----------
const kern = [
  {
    group: 'kern', slug: 'relatiegeschenken-met-logo', h1: 'Relatiegeschenken met logo',
    seoTitle: 'Relatiegeschenken met logo, ook in kleine aantallen | Teamgeschenk',
    description: 'Relatiegeschenken met jullie logo voor klanten en medewerkers: van mok tot thermosfles, met digitaal voorbeeld vooraf en bezorging per adres.',
    body: `
<p>Een geschenk met het logo van je bedrijf blijft zichtbaar: op een bureau, in een tas of in de keuken. Goed gekozen wordt het elke dag gebruikt. Wij laten de producten bedrukken door gespecialiseerde drukkerijen en je ziet vooraf een digitaal voorbeeld.</p>
<h2>Wat goed werkt</h2>
<ul><li>Thermosbekers en waterflessen: dagelijks in gebruik</li><li>Notitieboeken en pennen van goede kwaliteit</li><li>Tassen en rugzakken</li><li>Powerbanks en ander handig thuiswerk-materiaal</li><li>Mokken, eventueel in een pakket met koffie of thee</li></ul>
<h2>Zo werkt het</h2>
<ol class="steps"><li>Je vraagt een voorstel aan met product, aantal en logo.</li><li>Je krijgt een digitaal voorbeeld en een totaalprijs.</li><li>Akkoord: je betaalt vooraf, daarna gaat het in productie.</li><li>Levering op één adres of verspreid over meerdere adressen.</li></ol>
<h2>Relatiegeschenk of personeelscadeau?</h2>
<p>Geef je het aan klanten of andere bedrijven, dan gelden de regels voor <a href="/gids/relatiegeschenken-aftrekbaar/">aftrek</a> en <a href="/gids/btw-relatiegeschenken/">btw</a> van relatiegeschenken. Geef je het aan je eigen medewerkers, dan valt het onder de <a href="/gids/kerstpakket-werkkostenregeling/">werkkostenregeling</a>.</p>
${offerte('Voorstel met logo aanvragen')}`,
  },
  {
    group: 'kern', slug: 'hoe-werkt-het', h1: 'Hoe werkt Teamgeschenk?',
    seoTitle: 'Hoe werkt Teamgeschenk? Voorstel, betaling en levering',
    description: 'Zo werkt bestellen bij Teamgeschenk: voorstel binnen jouw budget, betaling vooraf en levering op kantoor of bij ieder thuis.',
    body: `
<p>Teamgeschenk regelt cadeaus voor medewerkers en relaties van bedrijven. Wij stellen samen, onze productiepartners maken en verzenden. Jij hoeft alleen te kiezen.</p>
<ol class="steps">
<li><strong>Aanvraag.</strong> Je vult het <a href="/offerte/">aanvraagformulier</a> in: gelegenheid, aantal, budget per persoon en bezorgwijze.</li>
<li><strong>Voorstel.</strong> Je krijgt een voorstel met samenstelling, totaalprijs inclusief verzendkosten en de verwachte leverdatum.</li>
<li><strong>Akkoord en betaling.</strong> Ga je akkoord, dan ontvang je een factuur die je vooraf betaalt via iDEAL of bankoverschrijving.</li>
<li><strong>Productie en levering.</strong> Na betaling bestellen we bij onze partner. De pakketten worden naar één adres of naar ieders huisadres gestuurd.</li>
</ol>
<h2>Waarom betaling vooraf?</h2>
<p>Zo houden we de prijzen laag: we hebben geen voorraad en geen kosten voor incasso. Jij betaalt alleen voor wat je bestelt.</p>
<h2>Wie zit erachter?</h2>
<p>Teamgeschenk is een handelsnaam van Matchcheck, een eenmanszaak uit Alkmaar. Contact loopt via <a href="mailto:info@teamgeschenk.nl">info@teamgeschenk.nl</a>.</p>
${offerte()}`,
  },
];

export const pages = [...kern, ...gelegenheden, ...extraGelegenheden, ...budgetten, ...sectoren, ...gidsen, ...extraGidsen];

export const groups = {
  gelegenheid: 'Gelegenheden', budget: 'Op budget', sector: 'Per sector', gids: 'Gidsen en rekenhulpen', kern: 'Over bestellen',
};
