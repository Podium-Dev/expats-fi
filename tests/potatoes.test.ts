import test from 'node:test'
import assert from 'node:assert/strict'
import { bags, dishes, potatoes, questions } from '../src/app/(frontend)/eats/finland-on-a-plate/finnish-potato-guide/potatoes'

test('every dish recommends named potatoes and a label, every potato gets a turn', () => {
  for (const dish of dishes) {
    assert.ok(bags[dish.bag] && dish.picks.length)
    for (const pick of dish.picks) assert.ok(potatoes[pick])
  }
  potatoes.forEach((p,i) => {
    assert.ok(bags[p.bag])
    assert.ok(dishes.some(d=>d.picks.includes(i)))
  })
  assert.equal(bags[dishes.find(d=>d.label==='Salmon soup')!.bag].word,'Kiinteä')
  assert.equal(bags[dishes.find(d=>d.label==='Mash')!.bag].word,'Jauhoinen')
})

test('each colour has a variety and the expected cooking recommendations', () => {
  for (const [i,bag] of bags.entries()) {
    assert.ok(potatoes.some(p=>p.bag===i))
    assert.ok(dishes.some(d=>d.bag===i))
    assert.ok(bag.ink)
  }
  for(const [label,colour] of Object.entries({
    'Salmon soup':'Green', Salad:'Green', 'Beetroot salad':'Green',
    Hash:'Yellow', Boiled:'Yellow', 'Creamy bake':'Yellow',
    Mash:'Red', Roast:'Red', Flatbread:'Red',
  })) assert.equal(bags[dishes.find(d=>d.label===label)!.bag].colour,colour)
})

test('potato quiz has five distinct questions with valid answers', () => {
  assert.equal(new Set(questions.map(q=>q[0])).size,5)
  for(const [,choices,index] of questions) assert.ok(choices[index])
})
