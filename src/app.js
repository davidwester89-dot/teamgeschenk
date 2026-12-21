// Rekenhulpen en offertetool van Teamgeschenk. Geen tracking, geen cookies.
(function () {
  'use strict';
  var eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  var eur2 = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function num(el) {
    if (!el) return 0;
    var v = parseFloat(String(el.value).replace(',', '.'));
    return isFinite(v) && v > 0 ? v : 0;
  }
  function q(root, sel) { return root.querySelector(sel); }

  // ---------- Rekenhulpen ----------
  var DREMPEL = 5700; // gemengde kosten 2025 en 2026
  var calcs = {
    gemengd: function (box) {
      var k = num(q(box, '#gk'));
      var ib80 = k * 0.8, ibDr = Math.max(0, k - DREMPEL);
      var vpb = k * 0.735, vpbDr = Math.max(0, k - DREMPEL);
      var ibBest = ib80 >= ibDr ? 'de 80%-regel' : 'de drempel';
      var vpbBest = vpb >= vpbDr ? 'de 73,5%-regel' : 'de drempel';
      return '<strong>Eenmanszaak of vof:</strong> met de 80%-regel trek je ' + eur.format(ib80) + ' af, met de drempel ' + eur.format(ibDr) + '. Gunstiger: ' + ibBest + '.<br>' +
        '<strong>Bv:</strong> met de 73,5%-regel trek je ' + eur.format(vpb) + ' af, met een drempel van ' + eur.format(DREMPEL) + ' is dat ' + eur.format(vpbDr) + '. Gunstiger: ' + vpbBest + '. Is 0,4% van je loonsom hoger dan ' + eur.format(DREMPEL) + ', dan is de drempel hoger en valt die methode minder gunstig uit.';
    },
    btw: function (box) {
      var n = num(q(box, '#bp')), b = num(q(box, '#bb'));
      var tot = n * b, btw = tot * 0.21;
      if (tot <= 227) {
        return 'Totaal aan deze relatie: <strong>' + eur2.format(tot) + '</strong> excl. btw. Dat blijft onder de 227 euro, dus de btw (bij 21% ongeveer ' + eur2.format(btw) + ') is volledig aftrekbaar.';
      }
      return 'Totaal aan deze relatie: <strong>' + eur2.format(tot) + '</strong> excl. btw. Dat is boven de 227 euro, dus de btw op deze geschenken (bij 21% ongeveer ' + eur2.format(btw) + ') is in principe niet aftrekbaar. Blijf je eronder met ' + (n > 1 ? 'minder geschenken of ' : '') + 'een lager bedrag, dan wel.';
    },
    wkr: function (box) {
      var l = num(q(box, '#ls')), al = num(q(box, '#al')), mw = Math.max(1, Math.round(num(q(box, '#mw')) || 1));
      var vrij = 0.02 * Math.min(l, 400000) + 0.0118 * Math.max(0, l - 400000);
      var rest = vrij - al;
      var s = 'Vrije ruimte 2026: <strong>' + eur.format(vrij) + '</strong>. ';
      if (rest > 0) {
        s += 'Na wat je al besteedde blijft er ' + eur.format(rest) + ' over, ongeveer <strong>' + eur.format(Math.floor(rest / mw)) + ' per medewerker</strong> (' + mw + ' medewerkers).';
      } else {
        s += 'Je hebt de vrije ruimte al ' + (rest < 0 ? 'met ' + eur.format(-rest) + ' overschreden' : 'precies opgebruikt') + '. Over elk extra cadeau betaal je als werkgever 80% eindheffing.';
      }
      return s;
    },
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-calc]'), function (box) {
    var fn = calcs[box.getAttribute('data-calc')];
    var out = q(box, '.calc-out');
    if (!fn || !out) return;
    var run = function () { out.innerHTML = fn(box); };
    box.addEventListener('input', run);
    run();
  });

  // ---------- Vestigingsadres pas tonen na een klik (tegen spam en crawlers) ----------
  var ADRES = '==gchFWbrxWQgckQgUTM4EDIscTMgQXYhJHdzJ3bvB3U';
  Array.prototype.forEach.call(document.querySelectorAll('[data-adres]'), function (knop) {
    knop.addEventListener('click', function () {
      var tekst = document.createElement('span');
      tekst.tabIndex = -1;
      tekst.textContent = atob(ADRES.split('').reverse().join(''));
      knop.parentNode.replaceChild(tekst, knop);
      tekst.focus();
    });
  });

  // ---------- Snelle indicatie ----------
  Array.prototype.forEach.call(document.querySelectorAll('[data-snel]'), function (form) {
    var uit = q(form, '.snel-uit strong');
    var run = function () {
      var n = Math.round(num(form.elements.n)), b = num(q(form, 'input[name=b]:checked'));
      uit.textContent = n && b ? eur.format(n * b) : '€ 0';
    };
    form.addEventListener('input', run);
    run();
  });

  // ---------- Offertetool ----------
  var form = document.getElementById('offerte');
  if (!form) return;
  var ind = document.getElementById('indicatie');
  var f = function (n) { return form.elements[n]; };
  var params = new URLSearchParams(location.search);
  if (params.get('g') && f('gelegenheid')) {
    Array.prototype.forEach.call(f('gelegenheid').options, function (o) { if (o.value === params.get('g')) o.selected = true; });
  }
  if (+params.get('b') > 0 && f('budget')) f('budget').value = +params.get('b');
  if (+params.get('n') > 0 && f('aantal')) f('aantal').value = Math.round(+params.get('n'));
  function update() {
    var n = Math.round(num(f('aantal'))), b = num(f('budget'));
    if (!n || !b) { ind.innerHTML = 'Vul aantal en budget in voor een indicatie.'; return; }
    var perAdres = f('bezorging').value === 'Per huisadres';
    ind.innerHTML = 'Indicatie: ' + n + ' × ' + eur2.format(b) + ' = <strong>' + eur.format(n * b) + '</strong><br><span class="meta">Exclusief btw' + (perAdres ? ' en verzendkosten per adres' : ' en verzendkosten') + '. In het voorstel krijg je de exacte totaalprijs.</span>';
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  update();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var n = Math.round(num(f('aantal'))), b = num(f('budget'));
    var lines = [
      'Aanvraag voorstel via teamgeschenk.nl', '',
      'Naam: ' + f('naam').value,
      'Bedrijf: ' + f('bedrijf').value,
      'E-mail: ' + f('email').value,
      'Telefoon: ' + (f('telefoon').value || '-'), '',
      'Gelegenheid: ' + f('gelegenheid').value,
      'Aantal: ' + n,
      'Budget per persoon: ' + eur2.format(b) + ' excl. btw',
      'Indicatie totaal: ' + eur.format(n * b) + ' excl. btw en verzendkosten',
      'Bezorging: ' + f('bezorging').value,
      'Gewenste leverdatum: ' + (f('datum').value || '-'),
      'Met logo: ' + f('logo').value, '',
      'Opmerkingen:', f('opmerking').value || '-',
    ];
    var subject = 'Aanvraag voorstel: ' + f('gelegenheid').value + ', ' + n + ' x ' + eur.format(b) + ' (' + f('bedrijf').value + ')';
    var href = 'mailto:info@teamgeschenk.nl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    location.href = href;
    var done = document.getElementById('verzonden');
    if (done) done.hidden = false;
  });
})();
