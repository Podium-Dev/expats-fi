'use client'
import {useEffect,useState} from 'react'
import {fridge, dairy, matches, spuds, stock} from './stock'
import {flour,pantry} from './baking'
import {garden} from './garden'
import {counter} from './fish'
import {butcher} from './cuts'
import {Basket,ShoppingList,useBasket} from './Basket'
export {ShoppingList} from './Basket'
import {Pack} from './Art'

export function Finder(){
  const [query,setQuery]=useState('')
  const results=matches(query)
  const basket=useBasket()
  return <section className="la-find">
    <label htmlFor="la-lookup">What are you looking for?</label>
    <input id="la-lookup" type="search" autoComplete="off" placeholder="Try sour cream, mash or piimä…" value={query} onChange={e=>setQuery(e.target.value)}/>
    <div className="la-tags">{['Sour cream','Buttermilk','Kassler','Snapper','Turnip','Roast','Self-raising flour'].map(q=><button type="button" key={q} onClick={()=>setQuery(q)}>{q}</button>)}</div>
    {query.trim() && <div className="la-results">
      <small role="status">{results.length ? results.length+' shelf matches' : 'No match yet. Try milk, potatoes or baking powder.'}</small>
      {results.map(item=>{
        const i=stock.indexOf(item)
        if('plant' in item)return <a key={item.name} href={garden+'#plant-'+item.plant}><b>{item.name}</b> · {item.en} →</a>
        const shelf=pantry.findIndex(p=>p.name===item.name)
        const added=basket.list.includes(item.name)
        return <div key={item.name} className="la-result-row"><a href={'slug' in item ? counter+'#fish-'+item.slug : 'id' in item ? butcher+'#cut-'+item.id : shelf>=0 ? flour+'#bake-'+shelf : i<fridge.length ? dairy+'#product-'+i : spuds+'#bag-guide'}><b>{item.name}</b> · {item.en} →</a>
          <button type="button" aria-label={'Shopping list · '+item.name} aria-pressed={added} onClick={()=>basket.toggle(item.name)}>{added?'✓ Added':'+ Add'}</button>
        </div>
      })}
    </div>}
    {basket.list.length===0 && <p className="la-basket-note">Search in either language and add ingredients to a printable Finnish–English list.</p>}
    <Basket basket={basket}/>
  </section>
}

export function Chiller(){
  const [chosen,select]=useState(3)
  useEffect(()=>{
    function follow(){
      const i=fridge.findIndex((_,n)=>location.hash==='#product-'+n)
      if(i>=0) select(i)
    }
    follow()
    window.addEventListener('hashchange',follow)
    return ()=>window.removeEventListener('hashchange',follow)
  },[])
  const item=fridge[chosen]
  return <section className="la-cooler" aria-label="Interactive dairy fridge">
    <div className="la-case">
      {['Milk & piimä','Cultured tubs','Cream'].map((title,r)=><div key={title}>
        <h2>{title}</h2><div className="la-shelf">
          {fridge.map(({name},i)=>(i<5?0:i<10?1:2)===r && <button type="button" key={name} aria-label={name} onClick={()=>{
            select(i)
            if(window.matchMedia('(max-width:850px)').matches) document.getElementById('la-note')?.scrollIntoView({block:'center'})
          }} aria-pressed={i===chosen} aria-controls="la-note">
            <Pack i={i}/><span>{name.includes(' ') ? name : name.replace(/(kerma|maito|juoma|rahka|viili)$/i,'\u00ad$1')}</span></button>)}
        </div></div>)}
    </div>
    <div className="la-ticket">
      {fridge.map((p,i)=><span className="la-anchor" id={'product-'+i} key={p.name}/>)}
      <div aria-live="polite">
        <Pack i={chosen} key={chosen}/>
        <small>From the fridge · {chosen+1} / {fridge.length}</small>
        <h2 id="la-note">{item.name}</h2><b>{item.en}</b>
        <p>{item.tip}</p>
      </div>
      <ShoppingList name={item.name}/>
    </div>
  </section>
}
