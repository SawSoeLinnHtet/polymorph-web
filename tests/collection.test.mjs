import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, statSync} from 'node:fs'
import {join} from 'node:path'
import {profiles, collections, posterSet, galleryGroups} from '../src/collection.js'

test('lineup, names and instruments match the group poster',()=>{
  assert.deepEqual(profiles.map(({name,role})=>[name,role]),[
    ['Cyrus','Bass'], ['Soul','Vocals'], ['Saint','Piano'],
    ['Evykian','Lead guitar & bandleader'], ['Innocent','Drums']
  ])
  assert.equal(collections.length,3)
  collections.forEach((entry,i)=>assert.deepEqual(posterSet(i).slice(1,6).map(p=>p.name),profiles.map(p=>p.name)))
})
test('each preview, full-size download and gallery image has a real file',()=>{
  const posterList=collections.flatMap((entry,i)=>posterSet(i))
  const art=galleryGroups.flatMap(g=>g.works)
  assert.equal(posterList.length,19)
  assert.equal(art.length,14)
  for (const item of [...profiles,...posterList,...art]) {
    for (const path of [item.src,item.download]){
      assert.ok(statSync(join('public',path)).size>2048,path)
      assert.match(readFileSync(join('public',path)).subarray(0,8).toString('latin1'),/^(RIFF|.PNG)/,path)
    }
    assert.ok(item.alt)
    assert.ok(item.filename)
  }
})
test('poster packs and PM icon have valid signatures',()=>{
  assert.equal(readFileSync('public/assets/Polymorph.zip').subarray(0,2).toString(),'PK')
  assert.equal(readFileSync('public/assets/Polymorph.pdf').subarray(0,4).toString(),'%PDF')
  assert.ok(statSync('public/icon.webp').size>500)
})
