'use client'
import {useEffect,useState} from 'react'
import {harvest,herbs,roots} from '../garden'
import {matches} from '../stock'
import {ShoppingList} from '../Shop'
import {Sprout} from '../Sprouts'

export function Garden(){
 const [picked,pick]=useState(roots[0])
 const [query,search]=useState('')
 const [group,filter]=useState('All')
 const pot=picked.group==='Herbs'
 const bed=pot?herbs:roots
 const index=bed.indexOf(picked)
 const found=matches(query)
 const results=harvest.filter(p=>(group==='All'||group===p.group)&&found.includes(p))

 useEffect(()=>{
   function follow(){
     const p=harvest.find(x=>location.hash==='#plant-'+x.plant)
     if(p){
       pick(p)
       document.getElementById('ra-card')?.scrollIntoView({block:'center'})
     }
   }
   follow()
   window.addEventListener('hashchange',follow)
   return ()=>window.removeEventListener('hashchange',follow)
 },[])
 function choose(p:typeof picked,source:'bed'|'search'|'switch'='bed'){
   pick(p)
   history.replaceState(null,'','#plant-'+p.plant)
   if(source==='search'||(source==='bed'&&matchMedia('(max-width: 760px)').matches)){
     document.getElementById('ra-card')?.focus({preventScroll:true})
     document.getElementById('ra-card')?.scrollIntoView({block:'center'})
   }
 }
 return <>
 <section id="dig">
 <div className="la-tags">
 <button aria-pressed={!pot} onClick={()=>choose(roots[0],'switch')}>Root garden</button>
 <button aria-pressed={pot} onClick={()=>choose(herbs[0],'switch')}>Herb garden</button>
 </div>
 <div className="ra-field">
 <div className={pot?'ra-bed pots':'ra-bed'} aria-label={pot?'Pick a pot':'Pull up a root'} role="group">
 {bed.map((p,i)=><button key={p.name} aria-pressed={p===picked} aria-controls="ra-card" onClick={()=>choose(p)}>
 <Sprout pot={pot} i={i}/><span lang="fi">{p.name}</span></button>)}
 </div>
 <div id="ra-card" tabIndex={-1}>
 <div aria-live="polite">
 <small>{picked.group} · Finnish label</small>
 <h2 lang="fi">{picked.name}</h2><strong>{picked.en}</strong>
 <p key={picked.name}>{picked.tip}</p>
 </div>
 <ShoppingList name={picked.name}/>
 <a href={index<0?'#lookup':'#dig'}>{index<0?'Back to the produce stand':'Pick another ↑'}</a>
 </div></div></section>
 <section id="lookup"><small>At the supermarket?</small><h2>What’s it called here?</h2>
 <div className="la-find"><label htmlFor="ra-q">Search in English or Finnish</label>
 <input id="ra-q" type="search" placeholder="Try cilantro, kūmara, rocket or lanttu…" value={query} onChange={e=>{search(e.target.value);filter('All')}}/></div>
 <div className="la-tags">{['All','Roots','Herbs','Veg','Greens','Fruit'].map(g=><button key={g} aria-pressed={g===group} onClick={()=>filter(g)}>{g}</button>)}</div>
 <p role="status">{results.length?results.length+' labels · Pick one for tips and swaps.':'No luck? Try a shorter word or clear your filters.'}</p>
 <div className="ra-grid">{results.map(p=><button key={p.name} aria-pressed={picked===p} onClick={()=>choose(p,'search')}>
 <b lang="fi">{p.name}</b> {p.en}</button>)}</div>
 {!results.length&&<button className="la-add" onClick={()=>{search('');filter('All')}}>Show everything</button>}
 </section></>
}
