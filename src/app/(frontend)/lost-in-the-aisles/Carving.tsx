import {useId} from 'react'
import {cuts, type animals} from './cuts'

type Animal=typeof animals[number]
type Zone=[string,number,number,string]
export const zones:Record<Animal,Zone[]>={
  Beef:[
    ['chuck',137,99,'M95 90Q118 39 205 53L216 147L116 152Z'],
    ['ribeye',251,86,'M205 53L292 57L292 122L213 121Z'],
    ['strip',343,80,'M292 57L392 49L390 101L292 106Z'],
    ['fillet',348,123,'M292 106L390 101L391 138L292 144Z'],
    ['rump',443,78,'M392 49Q478 32 505 91L391 111Z'],
    ['inside',422,154,'M391 111L454 100L457 202L392 205Z'],
    ['outside',485,152,'M454 100L505 91Q534 162 498 219L457 202Z'],
    ['brisket',222,177,'M116 152L216 147L213 121L292 122L292 212L195 220Q127 221 116 152Z'],
    ['flank',343,174,'M292 144L391 138L392 205L292 212Z'],
    ['shin',167,236,'M140 205L195 220L186 258L149 258Z'],
    ['petite-tender',185,122,'M163 145Q156 115 203 89Q219 136 163 145Z'],
  ],
  Pork:[
    ['collar',154,101,'M95 119Q127 60 207 64L215 132L116 148Z'],
    ['blade',169,176,'M116 148L215 132L224 221L145 212Z'],
    ['loin',303,82,'M207 64Q288 41 396 65L395 108L212 106Z'],
    ['pork-fillet',348,128,'M294 107L395 108L397 145L294 148Z'],
    ['belly',312,195,'M219 174L397 162L391 218Q309 241 224 221Z'],
    ['ribs',252,141,'M212 106L294 107L294 148L397 145V162L219 174Z'],
    ['ham',450,142,'M396 65C534 56 535 212 463 229L391 218L397 162Z'],
  ],
  Lamb:[
    ['neck',122,98,'M84 71L119 48L179 87L141 158Z'],
    ['shoulder',194,148,'M141 158L179 87L248 74L245 211Q158 230 141 158Z'],
    ['rack',284,119,'M248 74L327 74L326 206L245 211Z'],
    ['lamb-loin',365,119,'M327 74L402 69L410 192L326 206Z'],
    ['leg',454,144,'M402 69C525 41 536 191 468 221L410 192Z'],
    ['shank',459,235,'M424 198L482 211L477 259L446 259Z'],
  ],
  Chicken:[
    ['breast',205,161,'M172 70Q200 112 312 103L290 225Q175 264 143 154Z'],
    ['wing',295,142,'M221 108Q273 74 395 124Q288 229 221 108Z'],
    ['thigh',347,197,'M290 225Q283 178 338 163L395 124Q449 196 362 233Z'],
    ['drum',316,249,'M303 212Q333 204 354 227L321 274L288 264Z'],
  ]
}
const cream='#ffefc8'
const dark='#173c3b'
function Details({animal}:{animal:Animal}){
  const wool=animal==='Lamb'
  if(animal==='Chicken')return <>
    <path d="M259 110Q382 106 427 45Q485 14 460 72Q517 25 484 94Q504 94 488 117L397 176Z"/>
    <path d="M410 101L451 66M429 116L477 81" stroke={cream} fill="none"/>
    <path d="M139 93L85 78L121 60M134 50Q101 50 119 26Q126 12 141 31Q163 3 165 32Q199 15 185 58L151 70Z" fill="#bc5436"/>
    <path d="M122 69Q143 21 180 56Q204 106 240 103L201 125L180 118L164 145L143 154Z"/>
    <circle cx="142" cy="64" r="5" fill={cream}/>
    <path d="M117 88Q103 124 132 108L140 92Z" fill="#bf4934"/>
    <path d="M306 264L293 295L257 300M293 295L313 303M359 227L372 290L339 296M372 290L394 297" strokeWidth="7" fill="none"/>
  </>
  return <>
    <path d="M176 191L184 286H156L143 201M212 196L227 280H201L175 207M420 172L433 214L409 281H433L464 210M458 203L461 288H488L485 237L500 170"/>
    {animal==='Pork'?<>
      <path d="M125 95Q93 84 54 135L20 130L23 165Q94 208 145 179Z"/>
      <path d="M91 125L70 68Q134 70 91 125Z" fill="#da9c78"/>
      <path d="M498 121Q552 113 532 89C515 72 500 111 541 105L552 96" fill="none" strokeWidth="6"/>
      <ellipse cx="22" cy="148" rx="9" ry="20" fill="#d99873"/>
    </>:<>
      <path d="M116 104L96 55Q59 31 44 79L15 119Q6 141 38 144L89 119L122 146Z"/>
      <path d="M85 79Q98 31 132 50Q127 77 85 79Z" fill="#af6947"/>
      {!wool&&<path d="M55 60Q23 50 30 18Q41 44 72 48Z" fill="#e1ae6d"/>}
      <path d="M492 83Q534 81 525 181" fill="none" strokeWidth="7"/>
      {!wool&&<path d="M525 167Q545 194 529 212Q512 203 525 167Z"/>}
    </>}
    {wool&&Array.from({length:14},(_,i)=><circle key={i} cx={173+i*23} cy={85-Math.sin(i*.22)*14} r={19} fill="#e7cc99"/>)}
    <circle cx={animal==='Pork'?65:60} cy={animal==='Pork'?132:86} r="5" fill={cream}/>
    <path d={animal==='Pork'?'M40 166q12 4 20-2':'M23 130q11 4 19-4'} stroke={cream} fill="none"/>
  </>
}

export function Carving({animal,active,onPick,onPreview}:{animal:Animal;active:string;onPick?:(id:string)=>void;onPreview?:(id:string)=>void}){
  const stamp='hatch'+useId().replace(/\W/g,'')
  const palette=['#a94b32','#b67438','#397365','#853e37','#54735b','#aa593f']
  const rows=zones[animal]
  return <svg viewBox="0 0 570 326" className="mc-map" aria-hidden="true">
    <defs><pattern id={stamp} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
      <path d="M0 0V6" stroke="#fff9d9" strokeOpacity=".27" strokeWidth="1.5"/></pattern></defs>
    <ellipse cx="303" cy="300" rx="208" ry="7" fill="#48291318"/>
    <g fill={dark} stroke={dark} strokeWidth="3" strokeLinejoin="round"><Details animal={animal}/></g>
    {rows.map(([id,x,y,d],i)=><g key={id} className={'mc-part'+(id===active?' mc-hot':'')}
      {...(onPreview && {
        onPointerEnter:(e:React.PointerEvent<SVGGElement>)=>{if(e.pointerType==='mouse')onPreview(id)},
        onPointerLeave:()=>onPreview(''),
      })}
      {...(onPick && {onClick:()=>onPick(id)})}>
      <title>{cuts.find(c=>c.id===id)?.name}</title>
      <path d={d} fill={palette[i%6]} stroke={cream} strokeWidth="3" strokeLinejoin="round"/>
      <path d={d} fill={'url(#'+stamp+')'}/>
      <circle cx={x} cy={y} r="16" fill={cream} stroke={dark} strokeWidth="2"/>
      <text x={x} y={y+6} fontFamily="Georgia,serif" textAnchor="middle" fill={dark} fontWeight="bold" fontSize="18">{i+1}</text>
      <path d={d} fill="transparent"/>
    </g>)}
  </svg>
}
