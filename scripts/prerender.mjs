import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { render, routes, routeInfo } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : ''
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Sumanth Gowda', jobTitle: 'Frontend & Mobile Application Developer', sameAs: ['https://github.com/sumanthgowdahs', 'https://www.linkedin.com/in/hssumanth'], ...(origin ? { url: origin + '/' } : {}) }
for (const path of routes) {
  const info = routeInfo(path)
  const title = escape(info.title)
  const description = escape(info.description)
  let html = template
    .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta name="description" content=")[^"]*"/, '$1' + description + '"')
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"/g, '$1' + title + '"')
    .replace(/(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*"/g, '$1' + description + '"')
    .replace('<div id="root"></div>', '<div id="root">' + render(path) + '</div>')
  if (path !== '/') html = html.replace(/<link rel="preload" as="image"[^>]*>/, '')
  let extras = path === '/' ? '<script type="application/ld+json">' + JSON.stringify(person).replaceAll('<', '\\u003c') + '</script>' : ''
  if (origin) {
    html = html.replaceAll('content="/images/portrait.webp"', 'content="' + escape(origin + '/images/portrait.webp') + '"')
    extras += '<link rel="canonical" href="' + escape(origin + path) + '"><meta property="og:url" content="' + escape(origin + path) + '">'
  }
  html = html.replace('</head>', extras + '</head>')
  const dir = join('dist', path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir,'index.html'), html)
}
if (origin) {
  const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + routes.map(path => '<url><loc>' + escape(origin + path) + '</loc></url>').join('') + '</urlset>'
  await writeFile('dist/sitemap.xml', xml)
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n')
} else await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n')
console.log('Prerendered ' + routes.length + ' pages.')
