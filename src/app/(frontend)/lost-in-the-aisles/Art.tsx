import { Spud } from '../eats/finland-on-a-plate/finnish-potato-guide/Garden'
import { fridge } from './stock'

export function Pack({i}:{i:number}){
  const {name,colour,tub}=fridge[i]
  return <svg viewBox="0 0 140 190" aria-hidden="true" fill={colour}>
    <ellipse cx="70" cy="181" rx="63" ry="7" fill="#132c4133"/>
    {tub ? <>
      <path d="M7 79H133L119 174Q70 188 21 174Z" fill="#fffbed"/>
      <path d="M7 80H133L130 99Q70 111 10 99Z"/>
      <rect x="2" y="71" width="136" height="17" rx="6"/>
      <path d="M8 75H131" stroke="#fff9" strokeWidth="3"/>
      <path d="M18 157Q50 136 77 153T122 155L119 174Q70 188 21 174Z"/>
      <path d="M113 88L103 177L119 174L132 88" fill="#19384a20"/>
    </> : <>
      <path d="M19 48L42 15H112L130 48V173L108 182H19Z" fill="#fffbed"/>
      <path d="M19 48L42 15H112L108 48Z"/>
      <path d="M108 48L112 15L130 48V173L108 182" fill="#132c412d"/>
      <path d="M40 17V6H114V17Z"/><path d="M42 10H112" stroke="#fff8" strokeWidth="2"/>
      <path d="M19 49H108V60Q63 76 19 60Z"/>
      <ellipse cx="49" cy="33" rx="13" ry="7" fill="#fff9e6" stroke="#17334c44" strokeWidth="3"/>
      <path d="M19 143Q58 110 108 146V182H19Z" fill="#9abb6d"/>
      <path d="M19 150Q58 165 108 134V182H19Z"/>
      <path d="M108 134L130 126V173L108 182" opacity=".8"/>
      <path fill="#fff9e6" d="M37 145V128L49 117L61 128V145H53V135H46V145Z"/>
      <path d="M32 130L49 114L66 130" fill="none" stroke="#233d46" strokeWidth="4"/>
      <circle cx="87" cy="116" r="9" fill="#ffbe47"/>
      <path d="M114 65l11-5m-11 13l11-5m-11 13l11-5m-11 13l11-5" stroke="#142b4155" strokeWidth="3"/>
    </>}
    <text x={tub?69:64} y={tub?129:96} fontFamily="Georgia,serif" textAnchor="middle" fontWeight="bold" fontSize={name.length>9?12:16} textLength={tub?96:81} lengthAdjust="spacingAndGlyphs">{name}</text>
    <path d={tub?'M42 136q28 6 55 0':'M42 102q20 5 42 0'} fill="none" stroke={colour} strokeWidth="2"/>
  </svg>
}

export function Market({milk=false}:{milk?:boolean}){
  return <div className={'la-art '+(milk?'la-milk':'la-taters')} aria-hidden="true">
    {milk ? [4,0,1,7,5].map(i=><Pack key={i} i={i}/>) : <>
      {[5,0,2,4,3,1].map(i=><Spud key={i} index={i}/>)}
      <div className="la-crate"><b>PERUNA</b></div></>}
  </div>
}

export function Cart(){
  return <svg className="la-cart" viewBox="0 0 110 80" aria-hidden="true" fill="none" stroke="#143451" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <g className="la-bounce"><path fill="#fff7df" d="M30 38V12L40 3H58V38Z"/><path d="M30 16H57M31 22H57" stroke="#4387b7"/>
    <ellipse cx="76" cy="26" rx="19" ry="14" fill="#ffbd56" transform="rotate(-25 76 26)"/></g>
    <path d="M5 18H20L34 62H92M25 29H102L94 51H32" fill="#c5e1eb"/>
    <path d="M42 30L45 50M61 30V50M82 30L79 50M30 40H97"/>
    <path d="M4 17H17" stroke="#be4533" strokeWidth="7"/>
    <circle cx="42" cy="71" r="6"/><circle cx="85" cy="71" r="6"/>
  </svg>
}
