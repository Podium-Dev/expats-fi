import test from 'node:test'
import assert from 'node:assert/strict'
import {fridge, matches, stock} from '../src/app/(frontend)/lost-in-the-aisles/stock'

test('the aisle finder accepts common recipe terms and unaccented labels',()=>{
  const search=(s:string)=>matches(s).map(x=>x.name)
  assert.deepEqual(search('sour cream'),['Kermaviili','Smetana','Ranskankerma'])
  assert.deepEqual(search(' PIIMA '),['Piimä'])
  assert.deepEqual(search('buttermilk'),['Piimä'])
  assert.deepEqual(search('roast potatoes'),['Jauhoinen'])
  assert.equal(search('peruna').length,3)
  assert.deepEqual(search('creme fraiche'),['Ranskankerma'])
  assert.deepEqual(search('shoe polish'),[])
})

test('each carton and tub can be found by its own name',()=>{
  assert.equal(new Set(stock.map(x=>x.name)).size,stock.length)
  for (const product of fridge) assert.ok(matches(product.name).includes(product))
})
