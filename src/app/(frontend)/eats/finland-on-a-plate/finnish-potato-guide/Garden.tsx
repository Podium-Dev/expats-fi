import { useId } from 'react'

const skins = [
  ['#fff0af','#d8a44c','#8b4e23','M23 56C19 37 40 26 58 26C86 28 101 12 129 23C156 34 145 63 127 72C99 87 78 79 56 85C36 90 23 73 23 56Z'],
  ['#ffe6a1','#cb903e','#804124','M38 61C28 35 49 14 74 13C92 13 111 11 124 30C142 55 124 89 99 93C67 99 45 87 38 61Z'],
  ['#ffb28a','#bf5540','#712139','M21 51C21 29 49 12 74 17C92 21 112 8 136 28C155 44 147 74 126 86C103 97 91 88 71 91C38 95 18 77 21 51Z'],
  ['#fff1b1','#dfb250','#8d5220','M28 52Q29 19 70 21C90 23 114 14 132 34C155 62 126 85 105 85Q84 82 66 86C42 88 25 76 28 52Z'],
  ['#ffde87','#c88030','#713818','M27 67C20 39 38 20 61 19C92 14 121 11 135 36C150 61 132 86 110 88Q88 93 71 88C55 86 34 91 27 67Z'],
  ['#ffe79d','#d19944','#8b4d21','M10 58C15 35 43 41 72 33C98 26 122 10 148 28C164 41 148 66 132 67Q105 67 83 78C61 87 3 93 10 58Z'],
]

export function Spud({ index }: { index: number }) {
  const id = 'tuber' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const [light, mid, deep, path] = skins[index]
  return <svg viewBox="0 0 166 108" aria-hidden="true">
    <defs>
      <radialGradient id={id} cx=".38" cy=".28" r=".76">
        <stop stopColor={light}/><stop offset=".62" stopColor={mid}/><stop offset="1" stopColor={deep}/>
      </radialGradient>
      <clipPath id={id+'cut'}><path d={path}/></clipPath>
      <pattern id={id+'dust'} width="34" height="23" patternUnits="userSpaceOnUse">
        <path d="M1 4h.3m7 11h.5m11-6h.1m9 10h.4m1-16h.1M15 20h.1" stroke={deep} strokeWidth="1.45" strokeLinecap="round" opacity=".53"/>
        <path d="M6 9h1m17 6h.4M15 4h.1" stroke={light} strokeWidth="2" opacity=".64"/>
      </pattern>
    </defs>
    <path d={path} fill={'url(#'+id+')'} stroke="#582f20" strokeWidth="2.1"/>
    <g clipPath={'url(#'+id+'cut)'}>
      <path d={path} fill={'url(#'+id+'dust)'}/>
      {Array.from({ length: 10 },(_,i)=><path key={i} d={path} transform={'translate(0 '+(-6-i*2.7)+')'} fill="none" stroke={deep} strokeWidth="1.1" opacity={.55-i*.05}/>)}
      <path d={path} fill="none" stroke={light} strokeWidth="5" opacity=".39"/>
      {[[44,49],[89,34],[117,60],[64,72],[133,39],[83,59],[29,63]].map(([x,y],i)=>
        <g key={i} transform={'translate('+x+' '+(y+6*Math.sin(index+i*3))+') rotate('+(i*51+index*33)+')'}>
          <path d="M-5 0Q-1-6 4-1Q1-2-2 2Z" fill={deep}/><path d="M-4 2Q0 4 3 1" stroke={light} opacity=".7" fill="none"/>
        </g>)}
    </g>
  </svg>
}

export function Countryside() {
  return <svg aria-hidden="true" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice">
    <defs>
      <g id="fir"><path d="M0 0l-14 40 8-3-15 33 11-3-17 37h54L10 67l11 3L6 37l8 3Z" fill="currentColor"/><path d="M0 18v95" stroke="#1b473b" strokeWidth="3"/></g>
      <g id="cloud" fill="#fffdf3"><path d="M0 36Q8 23 38 25Q53-11 84 14Q117-9 135 23Q162 22 174 36Z"/><path d="M47 44h102" stroke="#fffdf3" strokeWidth="3"/></g>
    </defs>
    <circle cx="1070" cy="135" r="77" fill="#ffce58"/>
    <g className="potato-cloud"><use href="#cloud" x="170" y="61"/><use href="#cloud" x="1092" y="92"/></g>
    <path fill="#9abdb0" d="M0 164Q234 80 466 164T909 170Q1249 99 1440 157V300H0Z"/>
    <path fill="#80b5c5" d="M0 194Q736 158 1440 192V300H0Z"/>
    <path stroke="#fef4bd" strokeWidth="4" strokeLinecap="round" d="M1010 185h117m-92 10h59m-89 10h111m-135 9h148M685 198h109m-180 12h70M380 191h136"/>
    <path fill="#508166" d="M0 130Q180 98 539 225L0 290ZM1440 111Q1294 180 1099 230L1440 266Z"/>
    <g transform="translate(238 118)">
      <path fill="#ab432c" d="M0 39L40 0H120L157 39V95H0Z"/>
      <path fill="#732e27" d="M79 38l40-38 38 38v57H79Z"/>
      <path fill="#273f42" d="M-12 44L35-4h88L80 44Z"/><path d="M74 44L119-3l47 47M85 86V43M150 43v49" stroke="#ffedc8" strokeWidth="6" fill="none"/>
      <path fill="#ffe5a7" d="M14 52h18v20H14zm31 0h18v20H45zm65-19h16v16h-16Z"/><path fill="#3c3028" d="M103 94V59h31v35"/>
      <path fill="#354248" d="M53 10v-26h13v26Z"/>
    </g>
    {[[88,75,1.3],[155,32,1.7],[210,102,1],[434,152,.66],[1176,103,1.2],[1213,80,1.45],[1262,29,1.8],[1350,62,1.58]].map(([x,y,k],i)=>
      <use key={i} href="#fir" transform={'translate('+x+' '+y+') scale('+k+')'} color={i%2?'#235749':'#316954'}/>)}
    <path d="M0 182Q345 163 754 242Q1254 161 1440 190V300H0Z" fill="#a2bc56"/>
    <path d="M0 247Q300 190 770 247Q1150 196 1440 231V300H0Z" fill="#7fa443"/>
    <g stroke="#31523c" strokeWidth="3" fill="none"><path d="M964 76q12-4 18 7 3-10 15-12m-64 22q10-2 14 5 5-9 12-8"/></g>
  </svg>
}
