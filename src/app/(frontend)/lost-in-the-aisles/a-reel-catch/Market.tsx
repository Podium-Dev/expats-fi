'use client'
import {useEffect,useState} from 'react'
import {fish,swaps,dishes,labels} from '../fish'
import {Fin} from '../Fins'
import {ShoppingList} from '../Shop'
import {matches} from '../stock'

const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
export function Market({initialMonth}:{initialMonth:number}){
 const [choice,pick]=useState(0)
 const [query,search]=useState('')
 const [meal,dine]=useState('')
 const [month,select]=useState(initialMonth)
 const [smoke,open]=useState(1)
 const found=query.trim()?matches(query):fish
 const shown=fish.filter(x=>meal?x.meals.some(m=>m===meal):found.includes(x))
 const f=shown.find(x=>x.fishId===choice)??shown[0]??fish[choice]
 useEffect(()=>{
   function follow(){
     const i=fish.findIndex(x=>location.hash==='#fish-'+x.slug)
     if(i!==-1){pick(i);search('');dine('')}
   }
   follow()
   window.addEventListener('hashchange',follow)
   return ()=>window.removeEventListener('hashchange',follow)
 },[])
 function choose(i:number){
   pick(i)
   history.replaceState(history.state,'','#fish-'+fish[i].slug)
   requestAnimationFrame(()=>{
   const card=document.getElementById('rc-ticket')
   card?.focus({preventScroll:true})
   if(window.matchMedia('(max-width:900px)').matches || (card && (card.getBoundingClientRect().top>innerHeight-200 || card.getBoundingClientRect().bottom<180))) card?.scrollIntoView({block:'start'})
   })
 }
 return <>
 <section className="rc-wrap" id="counter">
 <div className="la-find"><label htmlFor="rc-search">What’s in the recipe?</label>
 <input id="rc-search" type="search" value={query} placeholder="Try snapper, kuha or hoki…" onChange={e=>{search(e.target.value);dine('')}}/></div>
 <div className="la-tags">{dishes.map(d=><button key={d} aria-pressed={meal===d} onClick={()=>{search('');dine(meal===d?'':d)}}>{d}</button>)}</div>
 <p className="rc-hint" role="status">{shown.length?shown.length+' on the counter · Pick a fish for names, bones and cooking tips.':'Nothing on the ice for that one. Try a shorter name.'} {(query||meal)&&<button onClick={()=>{search('');dine('')}}>Show all</button>}</p>
 {meal==='Cooked sushi'&&<p>For cooked fillings only. See <a href="#smoke">raw fish guidance</a> below.</p>}
 {shown.length>0&&<div className="rc-grid">
 <div className="rc-ice">{shown.map(x=><button key={x.slug} onClick={()=>choose(x.fishId)} aria-pressed={x===f} aria-controls="rc-ticket">
 <Fin i={x.fishId}/><span>{x.name}<small>{x.en}</small></span></button>)}</div>
 <div id="rc-ticket" tabIndex={-1}>
 {fish.map(x=><span className="la-anchor" id={'fish-'+x.slug} key={x.slug}/>)}
 <div key={f.slug} aria-live="polite">
 <small>Fishmonger’s notes · {String(f.fishId+1).padStart(2,'0')} / 12</small>
 <Fin i={f.fishId}/><h2>{f.name}</h2><b>{f.en}</b> · <i>{f.latin}</i>
 <h3>{f.taste}</h3><p>{f.tip}</p><h3>Back home</h3><p>{f.abroad}</p></div>
 <ShoppingList name={f.name}/>
 </div></div>}</section>
 <section className="rc-wrap" id="swap"><small>Recipe rescue</small><h2>Gone fishing for an equivalent?</h2>
 <p>These are kitchen swaps, not translations. Pick the fish your recipe calls for. We’ll tell you what we’d buy here and what to change.</p>
 <div className="rc-swaps">{swaps.map(([name,region,i,why])=><details key={name}><summary>{name} <span>→ {fish[i].name}</span></summary><small>{region}</small><p>{why}</p><button onClick={()=>{dine('');search('');choose(i)}}>See {fish[i].name} ↑</button></details>)}</div></section>
 <section className="rc-wrap" id="smoke"><small>Read the packet</small><h2>Holy smokes!</h2>
 <div className="rc-house"><div><svg viewBox="0 0 300 180" aria-hidden="true">
 <g stroke="#ffedc8" strokeWidth="6" fill="none" strokeLinecap="round">{[0,1,2].map(n=><path key={n} className="rc-puff" d={'M'+(190+n*14)+' 55q18 -14 0 -25t0 -23'}/>)}</g>
 <path d="M183 48h47v55h-47Z" fill="#ec845d"/><path d="M44 107L150 39L256 107V180H44Z" fill="#d55c42"/><path d="M25 117L150 36L275 117" stroke="#ffe0a2" strokeWidth="12" fill="none"/><path d="M122 180V110H178V180" fill="#123548"/></svg>
 <div className="la-tags">{labels.map(([l],i)=><button key={l} aria-pressed={smoke===i} onClick={()=>open(i)}>{l}</button>)}</div></div>
 <div aria-live="polite"><small>{labels[smoke][0]}</small><h3>{labels[smoke][1]}</h3><p>{labels[smoke][2]}</p></div></div></section>
 <Safety/>
 <section className="rc-wrap" id="calendar"><small>Finnish wild catch</small><h2>What’s biting?</h2>
 <p>Pick a month for some seasonal catches from Pro Kala’s calendar. Not a fishing permit guide or a stock guarantee. Farmed kirjolohi is available year-round.</p>
 <div className="la-tags">{months.map((m,i)=><button key={m} aria-pressed={month===i} onClick={()=>select(i)}>{m}</button>)}</div>
 <div className="rc-season" aria-live="polite">{fish.filter(x=>x.season.includes('123456789ABC'[month])).map(x=><button key={x.slug} onClick={()=>{dine('');search('');choose(x.fishId)}}><Fin i={x.fishId}/>{x.name}</button>)}</div></section>
 </>
}
function Safety(){
 return <aside className="rc-wrap rc-care">
 <h3>Making sushi? Ask before you buy.</h3>
 <p>Fresh doesn’t mean suitable for eating raw. Ask <i>Voiko tätä syödä raakana?</i> (Can this be eaten raw?) Check that any required parasite treatment has been done. Curing alone won’t do it. If unsure, cook it through.</p>
 <p>Pregnant, older or immunocompromised? For listeria protection, the Finnish Food Authority advises heating raw, gravad and cold-smoked fish, including in sushi, to over 70°C throughout. Freezing doesn’t replace that step. <a href="https://www.ruokavirasto.fi/elintarvikkeet/ohjeita-kuluttajille/uutisia-kuluttajille/nain-ehkaiset-listeriatartuntaa/">Listeria guidance (Finnish)</a>.</p>
 <p>Keep fish cold, preferably 0 to 3°C. Follow the pack temperature and use-by date. For children, people of childbearing age, pregnancy, breastfeeding and regular local catches, check the <a href="https://www.ruokavirasto.fi/en/foodstuffs/instructions-for-consumers/safe-use-of-foodstuffs/safe-use-of-fish/">species and location limits</a>, especially for large Baltic herring, wild Baltic salmon and predatory fish.</p>
 </aside>
}
