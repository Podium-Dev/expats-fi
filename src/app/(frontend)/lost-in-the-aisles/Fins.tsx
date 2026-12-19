import {useId} from 'react'

const colours=[
 ['#173f54','#96bfbd','#e59976'],['#284d51','#a4bb8e','#ed776b'],['#37586a','#b9d1cc','#719eaa'],
 ['#415749','#c5bc83','#d39e55'],['#274838','#b5bb57','#ed6333'],['#2d503f','#889554','#eccc6c'],
 ['#193f6d','#86bdd0','#648296'],['#144061','#74bac3','#3d8192'],['#473933','#947a47','#dbb86c'],
 ['#193d4a','#52877b','#fb834e'],['#60453b','#bda678','#ab7542'],['#604336','#ac8761','#f49e45']
]
export function Fin({i}:{i:number}){
 const tag='sea'+useId().replace(/\W/g,'')
 const [ink,mid,accent]=colours[i]
 const flat=i===11, long=i===5, round=i===8, spiny=i===3||i===4
 const h=[38,42,38,38,50,27,30,36,32,39,42,58][i]
 const body=flat?'M23 76Q92 -29 183 32L246 68V88Q139 191 23 76Z':long?'M12 82L58 65Q130 35 248 68V85Q142 118 63 94L15 94Z':
 'M20 78Q82 '+(76-h*2)+' 246 68L246 86Q92 '+(79+h*2)+' 25 89Z'
 return <svg className="rc-fin" viewBox="0 0 310 155" aria-hidden="true">
 <defs>
 <linearGradient id={tag} x2="0" y2="1"><stop stopColor={ink}/><stop offset=".46" stopColor={mid}/><stop offset=".87" stopColor={i===9?accent:'#fff2d6'}/></linearGradient>
 <clipPath id={tag+'c'}><path d={body}/></clipPath>
 </defs>
 <g stroke="#11394a" strokeWidth="2.6" strokeLinejoin="round" fill={i===4?accent:mid}>
 <g className="rc-tail"><path d={round||flat||i===10?'M234 71Q304 15 298 78Q298 137 234 83Z':'M229 73Q264 65 297 36L278 77L297 118Q264 94 229 83Z'}/>
 {[0,1,2,3,4,5,6].map(n=><path key={n} d={'M241 78L'+(275+Math.abs(3-n)*4)+' '+(49+n*9)} opacity=".4" strokeWidth="1.4"/>)}</g>
 <path d={flat?'M55 61Q102 -31 190 22L238 64M51 92Q129 184 234 93':spiny?'M72 55L83 9L93 27L105 6L115 25L129 9L136 28L148 16L156 50Q194 5 212 66Z':long?'M168 63Q205 17 229 63Z':round?'M83 64Q88 18 115 44Q197 20 244 71L228 87Q202 129 135 98Z':i===10?'M72 53Q110 0 124 48Q152 9 178 53Q205 31 228 68Z':'M98 54L139 15Q134 41 163 56Z'}/>
 {!flat&&<path d="M118 96Q130 134 168 135L150 99M184 94L220 117L211 85" fill={accent}/>}
 <path d={body} fill={'url(#'+tag+')'}/>
 <g clipPath={'url(#'+tag+'c)'} stroke="none">
 {i===1&&<path d="M59 72Q119 54 245 75" stroke={accent} strokeWidth="14" opacity=".8"/>}
 {spiny&&Array.from({length:8},(_,n)=><path key={n} d={'M'+(70+n*21)+' 22l16 5 -10 '+(n%2?54:69)+'Z'} fill={ink} opacity=".82"/>)}
 {[0,1,5,8,9,10,11].includes(i)&&Array.from({length:54},(_,n)=><ellipse key={n} cx={64+(n*53)%176} cy={25+(n*17)%(i<2?45:85)} rx={long||round?6:2+n%3} ry={2+n%3} fill={long||i===9||flat?accent:ink} opacity=".8"/>)}
 {Array.from({length:33},(_,n)=><path key={n} d={'M'+(83+n%11*12+(n%2)*3)+' '+(75+Math.floor(n/11)*9)+'q8 4 0 8'} fill="none" stroke="#fff9d8" opacity=".47" strokeWidth="1.5"/>)}
 <path d="M60 75Q111 65 246 77" stroke="#fff6d8" fill="none" opacity=".65" strokeWidth="2"/>
 </g>
 <path d="M61 54Q84 81 59 98M21 83Q37 90 49 81" fill="none"/>
 <path d="M76 84Q103 81 120 102Q90 106 76 84Z" fill={accent}/>
 {(flat?[42,62]:[long?56:45]).map(x=><g key={x}><circle cx={x} cy={flat?62:70} r="8" fill="#ffe4a0"/><circle cx={x-1} cy={flat?62:70} r="4" fill="#10364a"/></g>)}
 {(round||i===10)&&<path d="M31 91Q26 110 17 110" fill="none"/>}
 </g></svg>
}
export function Shoal(){
 return <div className="rc-shoal" aria-hidden="true">
 <svg viewBox="0 0 600 300" className="rc-sea">
 <defs><pattern id="rc-net" width="36" height="44" patternUnits="userSpaceOnUse"><path d="M18 0L36 22L18 44L0 22Z" fill="none" stroke="#ffedc5" opacity=".3"/></pattern></defs>
 <path d="M0 0H280Q35 41 0 248Z" fill="url(#rc-net)"/>
 {[0,1,2].map(n=><path key={n} d="M-50 230q40 -32 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0v100H-50Z" transform={'translate(0 '+n*23+')'} fill={['#237c89','#59b8b2','#b0e1ce'][n]}/>)}
 <g className="rc-bob" stroke="#11394a" strokeWidth="5"><path d="M511 201V133" /><path d="M512 140v-37l43 13Z" fill="#ffb448"/><path d="M477 220L493 158H531L547 220Z" fill="#ff7456"/><path d="M486 181H537L541 197H482Z" fill="#fff3d4"/></g>
 {Array.from({length:12},(_,n)=><circle key={n} cx={40+n*47} cy={30+n*51%176} r={3+n%5} stroke="#bce9d3" fill="none"/>)}
 </svg><Fin i={1}/><Fin i={4}/><Fin i={7}/></div>
}
