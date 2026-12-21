// Te-koop-pagina voor teamgeschenk.nl. Staat aan zolang TE_KOOP in build.mjs op true staat.
// Het mailadres staat versleuteld in de pagina en verschijnt pas na een klik (tegen spam).
const MAIL = '==Abu5yajVGajh2Y0FWbANncl5GdyFGc';

const cadeau = `<svg viewBox="0 0 440 430" role="img" aria-label="Getekend cadeau met een label waarop te koop staat" stroke-linejoin="round" stroke-linecap="round">
<ellipse cx="220" cy="404" rx="190" ry="16" fill="#000" opacity=".18"/>
<rect x="60" y="176" width="320" height="226" rx="10" fill="#e8674a"/><rect x="340" y="176" width="40" height="226" rx="10" fill="#000" opacity=".08"/>
<rect x="42" y="132" width="356" height="62" rx="10" fill="#d4533a"/><rect x="60" y="194" width="320" height="10" fill="#000" opacity=".12"/>
<rect x="192" y="132" width="56" height="270" fill="#ffc23d"/>
<path d="M220 130C196 46 92 22 92 78c0 44 74 52 128 52zM220 130c24-84 128-108 128-52 0 44-74 52-128 52z" fill="none" stroke="#ffc23d" stroke-width="26"/>
<g class="label"><path d="M118 224l30-28h176a14 14 0 0 1 14 14v72a14 14 0 0 1-14 14H148l-30-28z" fill="#fff"/><circle cx="142" cy="246" r="9" fill="#0b4f45"/><text x="164" y="263">te koop</text></g>
<path d="M220 132C186 158 150 196 142 246" fill="none" stroke="#0b4f45" stroke-width="5"/>
</svg>`;

export const teKoop = ({ site, favicon }) => `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>teamgeschenk.nl is te koop</title>
<meta name="description" content="De domeinnaam teamgeschenk.nl is te koop. Interesse? Stuur een mail met je vraag of bod.">
<link rel="canonical" href="${site}/">
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_NL">
<meta property="og:title" content="teamgeschenk.nl is te koop">
<meta property="og:description" content="Interesse in deze domeinnaam? Stuur een mail met je vraag of bod.">
<meta property="og:url" content="${site}/">
<meta name="theme-color" content="#0b4f45">
<link rel="icon" href="${favicon}">
<link rel="preload" href="/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:Gabarito;src:url(/fonts/gabarito.woff2) format("woff2");font-weight:400 900;font-display:swap}
@font-face{font-family:Figtree;src:url(/fonts/figtree.woff2) format("woff2");font-weight:300 900;font-display:swap}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;background:#0b4f45}
body{margin:0;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;background:#0b4f45;color:#fff;font:1.12rem/1.55 Figtree,system-ui,-apple-system,"Segoe UI",sans-serif}
main{flex:1;display:grid;grid-template-columns:1.25fr 1fr;gap:48px;align-items:center;width:100%;max-width:1120px;margin:0 auto;padding:48px 20px}
h1{font:800 clamp(2.15rem,5.6vw,4.1rem)/1.04 Gabarito,"Trebuchet MS",system-ui,sans-serif;letter-spacing:-.015em;margin:0 0 18px}
h1 span{display:block}
h1 .na{color:#ffc23d}
p{margin:0;color:#d3e8e1;max-width:32em}
button{margin:30px 0 14px;background:#ffc23d;color:#14302b;border:0;border-radius:14px;padding:18px 34px 20px;font:700 1.45rem/1 Gabarito,"Trebuchet MS",system-ui,sans-serif;cursor:pointer}
button:hover{background:#ffce62}
:focus-visible{outline:3px solid #fff;outline-offset:4px;border-radius:14px}
a{color:#fff}
.klein{font-size:1rem}
#mail:empty{display:none}
svg{width:100%;height:auto;max-width:440px;display:block;margin:0 auto}
svg text{font:800 44px Gabarito,"Trebuchet MS",system-ui,sans-serif;fill:#14302b}
.label{transform-origin:130px 246px;transform:rotate(-5deg)}
@media (prefers-reduced-motion:no-preference){.label{animation:zwaai 1.5s cubic-bezier(.3,.7,.4,1) .2s both}@keyframes zwaai{0%{transform:rotate(16deg)}35%{transform:rotate(-14deg)}65%{transform:rotate(1deg)}100%{transform:rotate(-5deg)}}}
footer{padding:0 20px 28px;max-width:1120px;width:100%;margin:0 auto;font-size:.92rem;color:#a9cfc4}
@media (max-width:760px){main{grid-template-columns:1fr;gap:28px;padding-top:40px}main svg{max-width:270px;order:-1}button{width:100%}}
</style>
</head>
<body>
<main>
<div>
<h1><span>teamgeschenk.nl</span> <span class="na">is te koop</span></h1>
<p>Een duidelijke Nederlandse domeinnaam voor teamcadeaus, kerstpakketten of relatiegeschenken.</p>
<button type="button" id="interesse">Interesse?</button>
<p class="klein" id="mail" aria-live="polite"></p>
<noscript><p class="klein">Mail naar partners [at] matchcheck.nl.</p></noscript>
</div>
${cadeau}
</main>
<footer>Aangeboden door Matchcheck · KvK 42213411</footer>
<script>
document.getElementById('interesse').addEventListener('click', function () {
  var adres = atob('${MAIL}'.split('').reverse().join(''));
  var link = 'mailto:' + adres + '?subject=' + encodeURIComponent('Interesse in teamgeschenk.nl') +
    '&body=' + encodeURIComponent('Hallo,\\n\\nIk heb interesse in de domeinnaam teamgeschenk.nl.\\n\\nMijn naam: \\nMijn vraag of bod: \\n');
  var uit = document.getElementById('mail'), a = document.createElement('a');
  a.href = link; a.textContent = adres;
  uit.textContent = 'Gaat je mail niet open? Mail dan naar ';
  uit.appendChild(a);
  location.href = link;
});
</script>
</body>
</html>
`;
