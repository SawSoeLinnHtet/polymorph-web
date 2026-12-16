import { profiles, collections, posterSet, galleryGroups } from '../src/collection.js'

const title = 'POLYMORPH | Official Rock Band Website & Poster Gallery'
const description = 'Meet POLYMORPH, a five-piece rock band playing across genres. Explore the lineup, browse the artwork and download group and solo posters.'
const photoAlt = 'Cyrus, Soul, Saint, Evykian and Innocent of POLYMORPH under a red moon.'

export function siteMetadata(siteUrl = 'https://polymorph-band.harharheehee847.chatgpt.site/') {
  const base = new URL(siteUrl)
  if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
    throw new Error('SITE_URL must be a public HTTP(S) URL without credentials, query or fragment')
  }
  if (!base.pathname.endsWith('/')) base.pathname += '/'
  const url = path => new URL(path, base).href
  const home = base.href
  const photo = url('assets/photos/blood-moon.jpg')
  const band = {
    '@type': 'MusicGroup',
    '@id': url('#band'),
    name: 'POLYMORPH',
    url: home,
    genre: 'Rock',
    description: 'A five-piece rock band playing across genres. One band. Many forms.',
    logo: url('assets/PM.png'),
    image: photo,
    member: profiles.map(person => ({
      '@type': 'Person',
      name: person.name,
      jobTitle: person.role,
      image: url(person.download)
    }))
  }
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      band,
      { '@type': 'WebSite', '@id': url('#website'), url: home, name: band.name, publisher: { '@id': band['@id'] } },
      { '@type': 'WebPage', '@id': home, name: title, description, url: home, inLanguage: 'en',
        isPartOf: { '@id': url('#website') }, mainEntity: { '@id': band['@id'] }, image: photo }
    ]
  }
  const tags = [
    { tag: 'title', children: title },
    { tag: 'link', attrs: {rel: 'canonical', href: home} },
    ...Object.entries({
      description,
      robots: 'index, follow, max-image-preview:large',
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': photo,
      'twitter:image:alt': photoAlt
    }).map(([name, content]) => ({tag: 'meta', attrs: {name, content}})),
    ...Object.entries({
      'og:type': 'website', 'og:site_name': band.name, 'og:title': title,
      'og:description': description, 'og:url': home, 'og:image': photo,
      'og:image:type': 'image/jpeg', 'og:image:width': '1774', 'og:image:height': '887',
      'og:image:alt': photoAlt
    }).map(([property, content]) => ({tag: 'meta', attrs: {property, content}})),
    {tag: 'script', attrs: {type: 'application/ld+json'}, children: JSON.stringify(graph).replaceAll('<','\\u003c')}
  ]
  // These are filters on one page. Only the canonical homepage is a page URL.
  const images = new Set([
    ...collections.flatMap((_, index) => posterSet(index)),
    ...galleryGroups.flatMap(group => group.works)
  ].map(item => url(item.download)))
  const xml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    '  <url>',
    '    <loc>' + xml(home) + '</loc>',
    ...Array.from(images, image => '    <image:image><image:loc>' + xml(image) + '</image:loc></image:image>'),
    '  </url>',
    '</urlset>',
    ''
  ].join('\n')
  return {
    tags,
    sitemap,
    robots: 'User-agent: *\nAllow: /\n\nSitemap: ' + url('sitemap.xml') + '\n'
  }
}
