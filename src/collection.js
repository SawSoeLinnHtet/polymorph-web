// The order here is also the order in the group portrait.
export const members = [
  {
    name: 'Cyrus', role: 'Bass',
    description: 'Cyrus connects Innocent’s kick drum to Saint’s piano. A change in his bass line can give the same chords a completely different groove.',
    look: 'wearing a black hoodie and high-tops'
  },
  {
    name: 'Soul', role: 'Vocals',
    description: 'Soul is the voice of POLYMORPH. A melody can sound intimate over a few piano notes, then open up when the full band comes in.',
    look: 'in a white jacket and blue bandana'
  },
  {
    name: 'Saint', role: 'Piano',
    description: 'Saint plays piano. A different chord beneath the same vocal line can turn a bright chorus into something darker.',
    look: 'wearing silver chains and black cargo pants'
  },
  {
    name: 'Evykian', role: 'Lead guitar & bandleader',
    description: 'Evykian leads the band and plays lead guitar. A phrase that starts on Saint’s piano can come back as a guitar riff in the next section.',
    look: 'in a charcoal T-shirt and blue jeans'
  },
  {
    name: 'Innocent', role: 'Drums',
    description: 'Innocent plays drums. Switching from a straight beat to half-time can make the whole band feel heavier without changing the tempo.',
    look: 'in a quilted red jacket'
  }
]

export const collections = [
  { label: 'Signature', path: 'portraits' },
  { label: 'Thorns', path: 'editions/slam' },
  { label: 'Chrome', path: 'editions/chrome' }
]
export const asset = name => './assets/' + name
export const fileOf = item => item.name.toUpperCase()

export function posterSet(edition = 0) {
  const series = collections[edition]
  const cast = [{name:'Lineup', look: 'the entire five-piece band'}, ...members]
  if (edition === 2) cast.push({name:'Nameplates', look:'the original lineup with individual names'})
  return cast.map(person => {
    const key = fileOf(person)
    const path = series.path + '/' + key
    return {
      name: person.name,
      subtitle: series.label + ' edition',
      src: asset(path+'.webp'),
      download: asset(path + (edition === 0 ? '.png' : '.webp')),
      filename: 'Polymorph-' + series.label + '-' + key + (edition === 0 ? '.png' : '.webp'),
      alt: person.role ? person.name+' '+person.look+', with the '+ series.label +' band logo.' : 'POLYMORPH poster featuring '+person.look+'.'
    }
  })
}

export const profiles = members.map((member,i) => ({
  ...posterSet()[i+1], ...member, subtitle: member.role
}))

function art(name, path, alt, original) {
  const fmt = (original || path).split('.').pop()
  return {name, src: asset(path), download: asset(original || path), alt,
    filename: 'Polymorph-' + name.toLowerCase().replace(/[^a-z0-9]+/g,'-') + '.' + fmt}
}
export const galleryGroups = [
  {
    label:'Band',
    works:[
      art('Blood Moon', 'photos/blood-moon.webp', 'The five members against a crimson moon and a forest of black pines.'),
      art('Into the Woods', 'photos/rock-band-forest.webp', 'Saint stands in front of the group under a canopy of trees.'),
      art('Golden Hour', 'photos/rock-band-portrait.webp', 'The band in black suits on a sunlit headland with a guitar and an amplifier.'),
      art('After Dark', 'photos/rock-band-black.webp', 'The band in black suits beside a guitar and amplifier.'),
      art('Still Life', 'photos/somber.webp', 'A quiet portrait of the group in black suits.'),
      art('Black Tie', 'photos/rock-band-focused.webp', 'All five members in dark suits with focused expressions.')
    ]
  },
  {
    label:'Portraits',
    works: members.map(person => art(person.name, 'photos/'+fileOf(person)+'.webp', person.name+' in the black tie portrait series.'))
  },
  {
    label:'Logos',
    works: [
      art('Signature', 'portraits/POLYMORPH.webp', 'The white POLYMORPH logo with long tapered spikes and diamond stars.', 'portraits/POLYMORPH.png'),
      art('PM monogram', 'PM.png', 'A white interlocking P and M with a pointed spine.'),
      art('Thorns', 'editions/slam/POLYMORPH.webp', 'The original POLYMORPH thorn lettering.')
    ]
  }
]
