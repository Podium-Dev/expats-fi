'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Spud } from './Garden'
import { bags, dishes, potatoes, questions } from './potatoes'

export function Patch() {
  const [dish,setDish] = useState(-1)
  const [filter,setFilter] = useState<number | null>(null)
  const [chosen,setChosen] = useState(0)
  const [preview,setPreview] = useState<number>()
  const meal = dishes[dish]
  const active = preview ?? chosen
  const p = potatoes[active]
  const bag = bags[meal?.picks.includes(active) ? meal.bag : p.bag]

  function cook(i:number) {
    setDish(i)
    setPreview(undefined)
    setChosen(dishes[i]?.picks[0] ?? 0)
  }

  return <>
    <div className="pot-menu" role="group" aria-label="What are you making?">
      <div role="group" aria-label="Filter dishes by bag colour" className="pot-filters">
        {bags.map((item,i)=><button type="button" key={item.word} aria-pressed={filter===i}
          onClick={()=>{
            const next = filter===i ? null : i
            setFilter(next)
            cook(-1)
            if(next!==null) setChosen(potatoes.findIndex(x=>x.bag===next))
          }}>
          <span className="pot-dot" style={{background:item.ink}}/>{item.colour} · {item.word}
        </button>)}
      </div>
      <p className="pot-hint" aria-live="polite">{filter===null ? 'Pick a dish below or filter by bag colour above.' : bags[filter].meaning+' · '+bags[filter].tip}</p>
      <div>{['All spuds', ...dishes.map(d=>d.label)].map((label,i)=>
        i===0 || filter===null || dishes[i-1].bag===filter ?
        <button key={label} type="button" aria-pressed={i===0 ? filter===null && !meal : dish===i-1}
          onClick={()=>{if(!i)setFilter(null);cook(i-1)}}>
          {i>0 && <span className="pot-dot" style={{background:bags[dishes[i-1].bag].ink}}/>}
          {label}
        </button> : null)}</div>
      <div role="status">{meal && <p className="pot-result">
        <span className="pot-dot" style={{background:bags[meal.bag].ink}}/>
        <b>{bags[meal.bag].colour} · {bags[meal.bag].word}</b> for {meal.fi.toLowerCase()}. Try {meal.picks.map(i=>potatoes[i].name).join(' or ')}.
      </p>}</div>
    </div>
    <div className="pot-field">
      <svg className="pot-worm" viewBox="0 0 80 50" aria-hidden="true">
        <ellipse cx="39" cy="43" rx="33" ry="5" fill="#28150e"/>
        <g><path d="M56 42C51 11 22 58 26 15" fill="none" stroke="#f4886a" strokeWidth="13" strokeLinecap="round"/>
          <path d="M20 24l12-2m-9 10 11-7m1 14 2-12m9 10-2-12" stroke="#b53f38" strokeWidth="2"/>
          <circle cx="26" cy="13" r="11" fill="#ffa18a"/>
          <path d="M25 14q4 6 8 0" fill="none" stroke="#48291f" strokeWidth="1.5"/>
          <circle cx="24" cy="10" r="2"/><circle cx="32" cy="10" r="2"/>
        </g>
      </svg>
      <div className="pot-row" role="group" aria-label="Pick a potato">
        {potatoes.map((item,i)=>{
          const match = meal ? meal.picks.includes(i) : filter!==null && item.bag===filter
          return <button type="button" key={item.name} aria-pressed={i===chosen} aria-controls="pot-card"
            className={(active===i?'dug ':'')+(match?'pick':'')}
            onPointerEnter={e=>{if(e.pointerType==='mouse')setPreview(i)}} onPointerLeave={()=>setPreview(undefined)}
            onClick={()=>{setChosen(i);setPreview(undefined)}}>
            <span className="pot-root" aria-hidden="true"/>
            <span className="pot-crop"><Spud index={i}/></span>
            <span className="pot-earth" aria-hidden="true"/>
            <span className="pot-stake">{item.name}</span>
            {match && <span className="pot-star">Our pick</span>}
          </button>
        })}
      </div>
      <div id="pot-card" aria-live="polite" aria-atomic="true">
        <div className="pot-file">
          <div className="pot-portrait" key={p.name}><Spud index={active}/></div>
          <div><small>Variety 0{active+1} / 06 · {p.origin}</small><h2>{p.name}</h2><strong>{p.english}</strong></div>
        </div>
        <div className="pot-bio"><strong>Lovely for {p.uses.toLowerCase()}</strong><p>{p.note}</p>
          <a href="#bag-guide"><span className="pot-dot" style={{background:bag.ink}}/>{bag.colour} · {bag.word} · {bag.meaning} ↓</a></div>
      </div>
      {meal && <aside className="pot-recipe" style={{borderLeft:'8px solid '+bags[meal.bag].ink}} aria-live="polite"><strong>{meal.fi} · {bags[meal.bag].colour} · {bags[meal.bag].word}</strong>
        <p>Try {meal.picks.map(i=>potatoes[i].name).join(' or ')}. {meal.tip}</p>
        {meal.fi==='Lohikeitto' && <Link href="/eats/finland-on-a-plate/three-finnish-recipes-to-start-with/">Get the salmon soup recipe →</Link>}</aside>}
    </div>
  </>
}

const seasons = [
  ['Spring','Kevät','Still on last year’s harvest?', 'A tray of golden roasties is a lovely way to use the floury storage potatoes still on the shelf. Look for jauhoinen, even if the variety name is familiar.',2],
  ['Summer','Kesä','The first little spuds','Look for varhaisperuna. Scrub gently, boil with dill and bring the butter straight to the table. Around Juhannus, you’ll understand why a whole country gets excited about boiled potatoes.',1],
  ['Autumn','Syksy','The great taste test','With the new harvest in, boil a waxy Nicola and a floury Puikula separately. Cut them open, add the same dab of butter and taste them side by side. There’s your supermarket lesson for the year.',3],
  ['Winter','Talvi','A tray for the Christmas table','Imelletty perunalaatikko is the gently sweet potato bake you’ll spot at Christmas. That’s sweetened ordinary potato, by the way. The orange sweet potato is bataatti.',5],
] as const

export function Seasons() {
  const [season,setSeason] = useState(3)
  const [,fi,title,copy,index] = seasons[season]
  return <section className="pot-season" aria-label="Seasonal guide">
    <small>Peruna through the year</small>
    <div>{seasons.map(([name],i)=><button type="button" key={name} onClick={()=>setSeason(i)} aria-pressed={season===i}>{name}</button>)}</div>
    <div aria-live="polite"><h2>{fi}: {title}</h2><p>{copy}</p></div>
    <span key={fi}><Spud index={index}/></span>
  </section>
}

export function Quiz() {
  const [answers,setAnswers] = useState<number[]>([])
  const [step,setStep] = useState(0)
  const current = questions[step]
  const score = answers.filter((a,i)=>a===questions[i][2]).length
  const rank = ['Spud in training','Spud in training','Potato apprentice','Potato apprentice','Honorary Finnish granny','Supreme Commander of the Peruna'][score]
  const [message,setMessage] = useState('')
  async function share() {
    const result = 'I scored '+score+'/5 on Expats.fi’s Finnish potato quiz: '+rank+'! Can you beat me? '+location.origin+location.pathname+'#quiz'
    try { await navigator.clipboard.writeText(result); setMessage('Copied! Send it to your favourite spud.') }
    catch { setMessage(result) }
  }
  return <section className="pot-quiz" id="quiz" aria-label="Potato quiz" aria-live="polite">
    <small>The great Finnish potato quiz · {Math.min(step+1,5)} / 5</small>
    {current ? <>
      <h2>{current[0]}</h2>
      <div>{current[1].map((answer,i)=><button key={answer} type="button" disabled={answers.length>step}
        aria-pressed={answers[step]===i} onClick={()=>setAnswers([...answers,i])}>{answer}</button>)}</div>
      {answers.length>step && <><p>{answers[step]===current[2]?'Spot on! ':'Not quite. '}{current[3]}</p>
        <button type="button" onClick={()=>setStep(step+1)}>{step===4?'Get my title':'Next question'} →</button></>}
    </> : <><h2>{score}/5 · {rank}</h2><button type="button" onClick={share}>Copy result to share</button>{' '}
      <button type="button" onClick={()=>{setStep(0);setAnswers([]);setMessage('')}}>Try again</button><p>{message}</p></>}
  </section>
}
