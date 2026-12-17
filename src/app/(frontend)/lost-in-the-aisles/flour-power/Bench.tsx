'use client'
import {useEffect,useState} from 'react'
import {Bag} from '../OvenArt'
import {convert,measures,pantry,shelves} from '../baking'
import {ShoppingList} from '../Shop'

export function Shelf(){
  const [picked,pick]=useState(0)
  const item=pantry[picked]
  useEffect(()=>{
    function follow(){
      const i=pantry.findIndex((_,n)=>location.hash==='#bake-'+n)
      if(i>=0)pick(i)
    }
    follow()
    window.addEventListener('hashchange',follow)
    return ()=>window.removeEventListener('hashchange',follow)
  },[])
  return <section className="fp-shelf" id="shelf" aria-label="Baking ingredients">
    <div className="la-tags">
      {shelves.map((title,i)=><button key={title} aria-pressed={i===item.shelf} onClick={()=>pick(pantry.findIndex(p=>p.shelf===i))}>{title}</button>)}
    </div>
    <div className="fp-stock">
      {pantry.map((p,i)=>item.shelf===p.shelf && <button key={p.name} aria-pressed={i===picked} onClick={()=>pick(i)}>
        <Bag i={i}/><span>{p.en}</span>
      </button>)}
    </div>
    <div className="fp-label">
      {pantry.map((p,i)=><span className="la-anchor" id={'bake-'+i} key={p.name}/>)}
      <div aria-live="polite">
        <small>On the packet · {picked+1} / {pantry.length}</small>
        <h2>{item.name}</h2><b>{item.en}</b>
        <p>{item.tip}</p>
      </div>
      <ShoppingList name={item.name}/>
    </div>
  </section>
}

const modes=[
  ['uk','UK self-raising flour','Plain flour (g)','Use level 5 ml teaspoons. This is the UK mix, with no added salt.'],
  ['us','US self-rising flour','All-purpose flour (g)','Use level 5 ml teaspoons. This mix includes table salt.'],
  ['dl','Decilitres to grams','Decilitres (dl)','Level the measure without packing. Weights vary with the ingredient and how you fill it.'],
  ['g','Grams to decilitres','Grams (g)','Approximate volume. If your recipe gives grams and you have scales, use them.'],
  ['cup','US recipe cups to dl','Cups (240 ml)','Using the rounded 240 ml recipe cup. This measures volume, not the weight of flour.'],
  ['metric','Metric cups to dl','Cups (250 ml)','For recipes using a 250 ml cup, including Australian recipes.'],
  ['au','Australian tablespoons','Tablespoons (20 ml)','One Finnish tablespoon plus one Finnish teaspoon makes an Australian tablespoon.'],
  ['f','Oven °F to °C','Fahrenheit (°F)','Same oven setting. This doesn’t adjust for a fan oven. Round to the nearest available setting.'],
]
export function Bench(){
  const [mode,change]=useState(0)
  const [amount,enter]=useState('150')
  const [ingredient,choose]=useState(0)
  const [id,,unit,hint]=modes[mode]
  const n=Number(amount.trim().replace(',','.'))
  const result=/^\d*([.,]\d+)?$/.test(amount.trim()) && convert(n,id,ingredient)
  return <section id="measure" className="fp-measure">
    <small>The kitchen bench</small>
    <h2>Do the maths for me</h2>
    <div>
      <label>What are we converting?
        <select value={mode} onChange={e=>{
          const i=Number(e.target.value)
          change(i)
          enter(['150','120','1','100','1','1','1','350'][i])
        }}>{modes.map(([,title],i)=><option value={i} key={title}>{title}</option>)}</select>
      </label>
      {(mode===2||mode===3)&&<label>Ingredient<select value={ingredient} onChange={e=>choose(Number(e.target.value))}>
        {measures.map(([title],i)=><option key={title} value={i}>{title}</option>)}
      </select></label>}
      <label>{unit}<input inputMode="decimal" value={amount} onChange={e=>enter(e.target.value)}/></label>
    </div>
    <output aria-live="polite">{result||'Enter a number above 0 and up to 10,000.'}</output>
    <p>{hint}</p>
    {mode<2&&<p>Enter the weight of plain flour you’re starting with. Whisk the mix together, then weigh out the amount of self-raising flour your recipe asks for. Don’t add the mix ingredients twice.</p>}
  </section>
}
