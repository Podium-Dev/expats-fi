const bulbs=[
 ['#eaa640','#984262','M28 85Q55 67 92 85C115 104 94 136 67 143L59 155L57 144Q10 130 28 85Z'],
 ['#fff6cf','#ba587c','M26 88Q60 69 94 88Q107 117 67 129L59 151L56 130Q13 119 26 88Z'],
 ['#ff7625','#ff7625','M39 85Q59 75 81 85Q79 110 57 159Q40 132 39 85Z'],
 ['#ae2556','#ae2556','M32 89Q60 68 88 89C111 116 71 131 66 140L55 158L57 140C49 133 10 114 32 89Z'],
 ['#ffe5a0','#ffe5a0','M33 87Q60 73 87 87Q83 106 71 115L59 159L51 116Q37 109 33 87Z'],
 ['#dfbb83','#dfbb83','M26 89Q30 78 46 82Q60 73 73 81Q99 79 96 99Q108 112 94 122Q96 140 76 138L66 144L50 140Q28 143 28 128Q11 124 22 107Q16 98 26 89Z']
]
function Sprig({kind,n}:{kind:number,n:number}){
 const green=['#25624b','#458b49','#87ae37','#397448','#1b5944'][n]
 const leaf=kind===1?'M0 0Q-25-10-12-17Q-14-26-5-23Q0-36 6-23Q18-26 12-15Q24-12 0 0':
 kind===2?'M0 0L-14-10L-8-12L-14-22L-5-18L0-33L5-18L14-22L8-12L14-10Z':
 kind===5?'M0 0L-12-9L-8-10L-13-16L-8-16L-9-21L0-30L9-21L8-16L13-16L8-10L12-9Z':
 'M0 0Q-23-18 0-34Q23-18 0 0'
 return <g transform={'rotate('+((n-2)*22)+' 60 85) translate(60 '+(n%2?11:0)+')'} fill={green}>
 <path d="M0 88Q-4 40 0 22" fill="none" stroke={green} strokeWidth="3"/>
 {kind===3?<path d="M0 88Q-12 20 5 5Q-4 20 6 88M-4 88Q-3 50-10 21L-8 88"/>:
 kind===0||kind===6?Array.from({length:7},(_,i)=><path key={i} transform={'translate(0 '+(24+i*7)+')'} stroke={green} strokeWidth={kind?4:1.6} strokeLinecap="round" fill="none" d={kind?'M-10-17L0 0L9-18':'M-14-14L0 0L14-14M-8-19L-6-6M8-19L6-6M0 0V-19'}/>):
 Array.from({length:kind===7?11:3},(_,i)=><g key={i} transform={'translate(0 '+(32+i*(kind===7?4:16))+') rotate('+(i?i%2?55:-55:0)+') scale('+(kind===7?.34:1)+')'}>
 <path d={leaf}/><path d="M0 0V-22" stroke="#fff9bd" strokeOpacity=".6" strokeWidth="1.5"/></g>)}
 </g>
}
export function Sprout({i,pot=false}:{i:number,pot?:boolean}){
 const [skin,cap,shape]=bulbs[i%6]
 return <svg viewBox="0 0 120 166" aria-hidden="true">
 <g className="ra-leaves">{[0,1,2,3,4].map(n=><Sprig key={n} n={n} kind={pot?i:[4,5,0,4,2,1][i]}/>)}</g>
 {pot?<g stroke="#642f24" strokeWidth="2"><path fill="#cb623c" d="M21 91H99L89 148Q60 156 31 148Z"/><path fill="#853626" stroke="none" d="M25 105H96L94 116H26Z"/><rect x="14" y="81" width="92" height="23" rx="6" fill="#ed8751"/><path d="M36 116L39 139M25 87H44" stroke="#ffba79" strokeLinecap="round" strokeWidth="5"/><path d="M60 140Q41 117 60 126Q79 117 60 140" fill="#ffeac0" stroke="none"/></g>:
 <g stroke="#522f29" strokeWidth="2" strokeLinejoin="round">
 <path fill={skin} d={shape}/>
 {i<2&&<path d={i?'M26 88Q60 69 94 88L96 98Q64 109 24 98Z':'M28 85Q55 67 92 85L99 97Q60 111 22 98Z'} stroke="none" fill={cap}/>}
 <path d={shape} fill="none"/>
 <path stroke="#fff9dc" strokeOpacity=".65" strokeWidth="5" strokeLinecap="round" d="M50 89L48 99"/>
 <path d="M61 108h10m-21 7h6m3 8h6M61 94h9" opacity=".45"/>
 {i===5&&<path d="M32 130l-7 12m21-10l-4 20m34-20l6 19m6-25l10 14" fill="none"/>}
 </g>}</svg>
}
export function Patch(){
 return <div className="ra-patch" aria-hidden="true">{[3,2,0].map(i=><Sprout key={i} i={i}/>)}</div>
}
