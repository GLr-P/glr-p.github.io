// Writes index.html from apps.mjs. Run: node build.mjs
import fs from 'node:fs'
import { featured, sections, rows } from './apps.mjs'

const esc = (s) => s.split('&').join('&amp;').split('<').join('&lt;').split('"').join('&quot;')
const icon = (a, size) => `<img class="icon${a.pixel ? ' pixel' : ''}" src="img/${a.icon}" alt="" width="${size}" height="${size}"${a.iconBg ? ` style="background:${a.iconBg}"` : ''}>`
const data = (a, on) => (a.repo && on ? ` data-repo="${a.repo}" data-asset="${a.asset}"` : '')
const button = (a) => `<a class="get" href="${a.button[1]}"${data(a, !a.second)} aria-label="${esc(a.button[0] + ' ' + a.name)}">${a.button[0]}</a>`
const links = (a) => a.links.map(([t, u]) => `<a href="${u}"${data(a, t === a.second)} aria-label="${esc(a.name + ': ' + t)}">${t}</a>`).join('')

const card = (a) => `
      <article class="card">
        <a class="shot${a.flat ? ' flat' : ''}" style="--tint:${a.tint}" href="${(a.links.find((l) => l[0] === 'Website') || a.button)[1]}" tabindex="-1" aria-hidden="true"><img src="img/${a.shot}" alt="" loading="lazy"></a>
        <div class="head">${icon(a, 56)}<div><h3>${esc(a.name)}</h3><p class="kind">${esc(a.kind)}</p></div>${button(a)}</div>
        <p class="text">${esc(a.text)}</p>
        <p class="links">${links(a)}${a.size && !a.second ? `<span${a.repo ? ` data-info="${a.repo}"` : ''}>${a.size}</span>` : ''}</p>
      </article>`

const row = (a) => `
        <li>${icon(a, 48)}<div><h3>${esc(a.name)}</h3><p>${esc(a.text)}</p></div>${button(a)}</li>`

const f = featured
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GLRP: apps, tools and games by Alex</title>
<meta name="description" content="Free apps, tools and games made by Alex: Troubleshootr, Plannr, Lockr, Deep Static and more.">
<meta property="og:title" content="GLRP: apps, tools and games by Alex">
<meta property="og:description" content="Free to download or play in the browser.">
<meta property="og:image" content="https://glr-p.github.io/img/card.png">
<meta property="og:url" content="https://glr-p.github.io/">
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="img/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="img/icon-180.png">
<link rel="preload" href="fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="top">
  <a class="brand" href="./"><img src="img/icon.svg" alt="" width="32" height="32">GLRP</a>
  <nav><a href="#apps">Apps</a><a href="#games">Games</a><a href="#repairs">Repairs</a><a href="https://github.com/GLr-P">GitHub</a></nav>
</header>
<main>
  <div class="intro">
    <h1>Things I’ve made</h1>
    <p>Apps, tools and games by Alex. All free, no ads.</p>
  </div>

  <section class="feature" id="games" aria-label="Featured game">
    <a class="scene" href="${f.button[1]}" tabindex="-1" aria-hidden="true"><img src="img/${f.shot}" alt=""></a>
    <div class="bar">
      ${icon(f, 72)}
      <div><h2>${f.name}</h2><p class="kind">${f.kind}</p><p class="text">${esc(f.text)}</p></div>
      ${button(f)}
    </div>
  </section>
${sections.map((s) => `
  <section id="${s.id}"${s.half ? ' class="half"' : ''}>
    <h2>${s.title}</h2>
    <div class="grid">${s.apps.map(card).join('')}
    </div>${s.note ? `
    <p class="note">${esc(s.note)}</p>` : ''}
  </section>`).join('\n').replace(/<\/section>\s+(<section [^>]*class="half")/g, (m, b, i, all) => (all.lastIndexOf('class="half"', i) > 0 ? '</section>' + b : m))}

  <div class="lists">${rows.map((r) => `
    <section id="${r.id}">
      <h2>${r.title}</h2>
      <ul>${r.apps.map(row).join('')}
      </ul>
    </section>`).join('')}
  </div>
</main>
<footer>
  <p>Found a bug or have an idea? Open an issue on the app’s <a href="https://github.com/GLr-P">GitHub page</a>.</p>
  <p>Got a broken computer or phone? <a href="https://nanotech.it.com">nanotech.it.com</a></p>
</footer>
<script src="releases.js" defer></script>
</body>
</html>
`
fs.writeFileSync(new URL('index.html', import.meta.url), html)
console.log('index.html written')
