'use client'
import {useEffect,useState} from 'react'
import {Carving,zones} from '../Carving'
import {animals,countries,cuts,meals} from '../cuts'
import {ShoppingList} from '../Shop'
import {matches} from '../stock'

export function Counter(){
  const [picked,setPicked]=useState('strip')
  const [hover,preview]=useState('')
  const [meal,dinner]=useState('')
  const [query,search]=useState('')
  const item=cuts.find(c=>c.id===picked) ?? cuts[0]
  const {animal}=item
  const rows=zones[animal]
  const selected=cuts.find(c=>c.id===hover && c.animal===animal) ?? item
  const results=query.trim()?cuts.filter(c=>matches(query).includes(c)):cuts.filter(c=>c.uses.some(u=>u===meal))
  useEffect(()=>{
    function follow(){
      const id=location.hash.slice(5)
      if(location.hash.startsWith('#cut-') && cuts.some(c=>c.id===id))setPicked(id)
    }
    follow()
    window.addEventListener('hashchange',follow)
    return ()=>window.removeEventListener('hashchange',follow)
  },[])
  function choose(id:string){
    setPicked(id)
    preview('')
    history.replaceState(history.state,'','#cut-'+id)
  }
  return <>
    <section className="mc-finder">
      <label htmlFor="cut-search">What’s it called back home?</label>
      <input id="cut-search" type="search" value={query} placeholder="Try scotch fillet, Boston butt or kassler…" onChange={e=>{search(e.target.value);dinner('')}}/>
      <small>Or pick dinner</small>
      <div className="la-tags">{meals.map(m=><button key={m} aria-pressed={meal===m} onClick={()=>{search('');dinner(meal===m?'':m)}}>{m}</button>)}</div>
      {(meal||query.trim())&&<div className="mc-options"><p role="status">{results.length?results.length+' suggestions. Choose one to see the cut.':'No match. Try a shorter word like rib, thigh or shoulder.'}</p>
        {results.map(c=><button key={c.id} onClick={()=>{
          choose(c.id)
          search('');dinner('')
          document.getElementById('mc-board')?.scrollIntoView()
        }}>{c.animal} · {c.en} <b>{c.name} →</b></button>)}</div>}
    </section>
    <section id="mc-board" aria-label="Interactive butcher’s counter">
      {cuts.map(c=><span key={c.id} id={'cut-'+c.id} className="la-anchor"/>)}
      <div className="la-tags">{animals.map(a=><button key={a} aria-pressed={animal===a} onClick={()=>choose(zones[a][0][0])}>{a}</button>)}</div>
      <div className="mc-grid">
        <div className="mc-plate">
          <small>Plate 0{animals.indexOf(animal)+1} · {animal}</small>
          <Carving key={animal} animal={animal} active={selected.id} onPick={choose} onPreview={preview}/>
          <b className="mc-caption">{selected.name} · {selected.en}</b>
          <a className="mc-jump" href="#mc-details">Compare UK, AU, NZ &amp; US names ↓</a>
          <div className="mc-key">{rows.map(([id],i)=><button key={id} aria-pressed={id===picked} onClick={()=>choose(id)}>
            <b>{i+1}</b> {id==='petite-tender' && 'Secret cut · '}{cuts.find(c=>c.id===id)?.en}
          </button>)}</div>
          <p>Tap a number to choose. The drawings show approximate areas, including cuts that sit underneath others.</p>
        </div>
        <div className="mc-paper" id="mc-details">
          <div aria-live="polite">
            <small>{item.match} · {animal}</small>
            <h2 key={picked}>{item.name}</h2>
            <b>{item.en}</b>
            <dl>{countries.map((country,i)=><div key={country}><dt>{country}</dt><dd>{item.labels[i]}</dd></div>)}</dl>
            <strong>Try it for: {item.uses.join(' · ')}</strong>
            <p>{item.tip}</p>
          </div>
          <ShoppingList name={item.name}/>
        </div>
      </div>
    </section>
  </>
}
