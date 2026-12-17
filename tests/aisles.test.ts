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
