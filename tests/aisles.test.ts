import test from 'node:test'
import {convert} from '../src/app/(frontend)/lost-in-the-aisles/baking'

test('baking measures distinguish recipe origins and ingredient weights',()=>{
  assert.equal(convert(300,'uk',0),'300 g plain flour + 4 tsp baking powder')
  assert.equal(convert(120,'us',0),'120 g all-purpose flour + 1.5 tsp baking powder + 0.25 tsp table salt')
  assert.equal(convert(3,'dl',0),'≈ 195 g')
  assert.equal(convert(3,'dl',1),'≈ 255 g')
  assert.equal(convert(255,'g',1),'≈ 3 dl')
  assert.equal(convert(1,'cup',0),'2.4 dl · 240 ml')
  assert.equal(convert(1,'metric',0),'2.5 dl · 250 ml')
  assert.equal(convert(1,'au',0),'20 ml · 4 Finnish teaspoons')
  assert.equal(convert(350,'f',0),'176.67 °C')
  for(const n of [0,-1,Infinity,NaN])assert.equal(convert(n,'uk',0),'')
})
import assert from 'node:assert/strict'
import {fridge, matches, stock} from '../src/app/(frontend)/lost-in-the-aisles/stock'

test('the aisle finder accepts common recipe terms and unaccented labels',()=>{
  const search=(s:string)=>matches(s).map(x=>x.name)
  assert.deepEqual(search('sour cream'),['Kermaviili','Smetana','Ranskankerma'])
  assert.deepEqual(search(' PIIMA '),['Piimä'])
  assert.deepEqual(search('buttermilk'),['Piimä'])
  assert.deepEqual(search('roast potatoes'),['Jauhoinen'])
  assert.deepEqual(search('peruna'),['Kiinteä','Yleisperuna','Jauhoinen','Perunajauho'])
  assert.deepEqual(search('self-raising flour'),['Leivinjauhe'])
  assert.deepEqual(search('bicarb'),['Ruokasooda'])
  assert.deepEqual(search('caster sugar'),['Erikoishieno sokeri'])
  assert.deepEqual(search('creme fraiche'),['Ranskankerma'])
  assert.deepEqual(search('shoe polish'),[])
})

test('each carton and tub can be found by its own name',()=>{
  assert.equal(new Set(stock.map(x=>x.name)).size,stock.length)
  for (const product of fridge) assert.ok(matches(product.name).includes(product))
})

import {animals,cuts,meals} from '../src/app/(frontend)/lost-in-the-aisles/cuts'
import {zones} from '../src/app/(frontend)/lost-in-the-aisles/Carving'

test('each illustrated cut has four international names and a dinner suggestion',()=>{
  assert.equal(new Set(cuts.map(c=>c.id)).size,cuts.length)
  for(const a of animals)assert.deepEqual(zones[a].map(z=>z[0]).sort(),cuts.filter(c=>c.animal===a).map(c=>c.id).sort())
  for(const c of cuts){
    assert.equal(c.labels.length,4)
    assert.ok(c.labels.every(label=>label.trim()))
    assert.ok(c.uses.length)
    assert.ok(matches(c.name).includes(c))
  }
  for(const m of meals)assert.ok(cuts.some(c=>c.uses.some(u=>u===m)))
})

test('meat search finds local packs and regional recipe terms',()=>{
  for(const [term,id] of [['kassler','collar'],['chicken thighs','thigh'],['pork shoulder','blade'],['scotch fillet','ribeye'],['porterhouse','strip']])
    assert.ok(matches(term).some(c=>'id' in c && c.id===id),term)
})

test('the secret cut is beef, not tenderloin or hanger steak',()=>{
  for(const term of ['petite tender','butchers cut','butcher’s cut','teres major','shoulder tender']){
    assert.deepEqual(matches(term).map(c=>c.name),['Naudan petite tender'])
  }
  assert.ok(zones.Beef.some(([id])=>id==='petite-tender'))
})

import {fish,swaps,dishes} from '../src/app/(frontend)/lost-in-the-aisles/fish'
test('the fish counter links regional searches to real species and covers every dish and month',()=>{
  assert.equal(new Set(fish.map(x=>x.slug)).size,12)
  for(const x of fish)assert.ok(matches(x.name).includes(x))
  for(const [name,,i] of swaps)for(const alias of name.split(' / '))assert.ok(matches(alias).includes(fish[i]),alias)
  for(const month of '123456789ABC')assert.ok(fish.some(x=>x.season.includes(month)))
  for(const dish of dishes)assert.ok(fish.some(x=>x.meals.includes(dish)))
})

import {listItems,shoppingText} from '../src/app/(frontend)/lost-in-the-aisles/shopping-list'
import {harvest} from '../src/app/(frontend)/lost-in-the-aisles/garden'

test('produce has unique links, regional aliases and bilingual shopping entries',()=>{
  assert.equal(new Set(harvest.map(p=>p.plant)).size,harvest.length)
  for(const [term,name] of [['kumara','Bataatti'],['cilantro','Korianteri'],['cos lettuce','Roomansalaatti'],['bok choy','Paksoi']]){
    assert.ok(matches(term).some(item=>item.name===name),term)
  }
  assert.equal(listItems(harvest.map(p=>p.name)).length,harvest.length)
})

test('shopping exports use trusted bilingual names and keep existing browser lists',()=>{
 const old=['Kevytmaito','Jauhoinen','Kevytmaito','made up',false]
 assert.deepEqual(listItems(old).map(i=>i.name),['Kevytmaito','Jauhoinen'])
 assert.deepEqual(listItems(null),[])
 assert.match(shoppingText(['Jauhoinen']),/Jauhoinen peruna — Floury potatoes/)
 assert.match(shoppingText(['Kevytmaito']),/Kevytmaito — Semi-skimmed milk/)
 assert.equal(listItems(stock.map(i=>i.name)).length,stock.length)
})
