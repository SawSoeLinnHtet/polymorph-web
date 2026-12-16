import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { siteMetadata } from '../scripts/metadata.js'
import { profiles, collections, posterSet, galleryGroups } from '../src/collection.js'

test('the canonical, preview and structured data identify the same site and members', () => {
  const { tags } = siteMetadata()
  const home = tags.find(t => t.attrs?.rel === 'canonical').attrs.href
  const meta = key => tags.find(t => (t.attrs?.name || t.attrs?.property) === key).attrs.content
  assert.equal(home, 'https://polymorph-band.harharheehee847.chatgpt.site/')
  assert.equal(meta('og:url'), home)
  assert.equal(meta('og:image'), meta('twitter:image'))
  assert.equal(meta('og:image'), home + 'assets/photos/blood-moon.jpg')
  assert.equal(readFileSync('public/assets/photos/blood-moon.jpg').readUInt16BE(0), 0xffd8)
  const graph = JSON.parse(tags.find(t => t.attrs?.type === 'application/ld+json').children)['@graph']
  const band = graph.find(t => t['@type'] === 'MusicGroup')
  assert.equal(band.url, home)
  assert.equal(graph.find(t => t['@type'] === 'WebPage').mainEntity['@id'], band['@id'])
  assert.deepEqual(band.member.map(m => [m.name, m.jobTitle]), profiles.map(m => [m.name, m.role]))
})

test('robots and the image sitemap use the configured host and include every artwork once', () => {
  const base = 'https://example.org/music/'
  const { sitemap, robots } = siteMetadata('https://example.org/music')
  assert.ok(robots.includes('Allow: /'))
  assert.ok(robots.includes('Sitemap: ' + base + 'sitemap.xml'))
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)/g)].map(match => match[1]), [base])
  const works = [...collections.flatMap((_, i) => posterSet(i)), ...galleryGroups.flatMap(g => g.works)]
  const expected = new Set(works.map(w => new URL(w.download, base).href))
  const urls = [...sitemap.matchAll(/<image:loc>([^<]+)/g)].map(match => match[1])
  assert.equal(urls.length, expected.size)
  assert.deepEqual(new Set(urls), expected)
  assert.throws(() => siteMetadata('https://example.org/?query=x'), /SITE_URL/)
  assert.throws(() => siteMetadata('file:///tmp/'), /SITE_URL/)
})
