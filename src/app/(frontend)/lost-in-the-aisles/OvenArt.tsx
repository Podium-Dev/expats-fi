import {pantry} from './baking'

export function Bag({i}:{i:number}){
  const item=pantry[i]
  const ink=['#ae412b','#375f87','#895336','#7b4227','#46415d','#176e61','#84425c','#b73527','#265989','#795027','#226050','#196790','#a13d56','#4a549a','#80421c','#956219'][i]
  const tin=i===7||i===8||i===15
  return <svg viewBox="0 0 124 148" fill={ink} aria-hidden="true">
    <ellipse cx="62" cy="139" rx="57" ry="7" fill="#381c1426"/>
    <g transform={tin?'translate(6 32) scale(.9 .77)':i===10?'translate(0 60) scale(1 .56)':''}>
      <path d="M14 28H111L116 133L100 140H11Z" fill="#fff3cd"/>
      {tin?<rect x="7" y="12" width="109" height="23" rx="6"/>:<>
        <path d="M14 30L23 14L19 4H107L104 16L111 30Z"/>
        <path d="M22 10H104M23 15H104" stroke="#fff4cc99" strokeWidth="2"/>
      </>}
      <path d="M12 38H100V121H12Z"/>
      <path d="M100 29L111 29L116 133L100 140Z" fill="#64341533"/>
      <path d="M10 132L31 123M99 130L84 124M104 41L108 110" stroke="#83472244" strokeWidth="2"/>
      <circle cx="56" cy="70" r="26" fill="#ffe1a0"/>
      {item.shelf===0?<g stroke="#874822" strokeWidth="2" fill="#d77d28">
        <path d="M56 92V54"/>
        {[0,1,2].map(n=><path key={n} transform={'translate(0 '+n*8+')'} d="M56 68Q42 67 43 56Q54 59 56 68Q59 59 69 56Q70 67 56 68"/>)}
        <path d="M56 63Q49 56 56 47Q63 56 56 63"/>
      </g>:item.shelf===1?<g fill="#fff7ea" stroke="#7e4823" strokeWidth="2">
        <path d="M36 81Q35 58 55 58T76 81Z"/><path d="M44 62l4 9m5-12l4 9m5-9l4 9"/>
      </g>:<path d="M39 69L56 60L73 69V82L56 90L39 82ZM56 77V90M39 69L56 77L73 69" fill="#fffdf3" stroke="#ae7260" strokeWidth="2"/>}
      <text x="56" y="113" fontFamily="Georgia,serif" fontSize="16" textAnchor="middle" fill="#fff9dd" textLength="74" lengthAdjust="spacingAndGlyphs" fontWeight="bold">{item.stamp}</text>
    </g>
  </svg>
}

export function Bowl(){
  return <svg className="fp-bowl" viewBox="0 0 500 245" aria-hidden="true">
    <ellipse cx="250" cy="217" rx="230" ry="15" fill="#79371826"/>
    <g transform="translate(24 20) rotate(-8 80 90)"><svg width="162" height="201"><Bag i={0}/></svg></g>
    <g transform="translate(344 56)"><svg width="124" height="165"><Bag i={7}/></svg></g>
    <g className="fp-whisk" transform="rotate(29 255 135)">
      <path d="M255 94V10" stroke="#994c21" strokeWidth="17" strokeLinecap="round"/>
      <path d="M251 71V12" stroke="#edb46c" strokeWidth="3" strokeLinecap="round"/>
      {[12,24,34].map(w=><ellipse key={w} cx="255" cy="133" rx={w} ry="48" stroke="#214359" fill="none" strokeWidth="4"/>)}
      <path d="M255 73V93" stroke="#263950" strokeWidth="18"/>
    </g>
    {Array.from({length:15},(_,j)=><circle className="fp-puff" key={j} cx={176+j*11} cy={131} r={3+j%5} fill="#fffef2" style={{animationDelay:-j*.27+'s'}}/>)}
    <path d="M146 126Q163 92 201 112Q234 76 274 115Q307 91 352 132Z" fill="#fffdf6"/>
    <path d="M135 130Q146 222 248 222T361 130" fill="#176477"/>
    <path d="M151 160Q242 183 345 160M162 176Q242 197 335 176" fill="none" stroke="#ffe8b5" strokeWidth="6"/>
    <rect x="124" y="121" width="248" height="18" rx="9" fill="#203d52"/>
    <path d="M153 146Q167 193 207 203" fill="none" stroke="#ffffff44" strokeWidth="9" strokeLinecap="round"/>
    {[0,1].map(n=><ellipse key={n} cx={93+40*n} cy={201} rx="22" ry="30" fill={n?'#ffedd2':'#df965e'} transform={'rotate('+(n?34:-20)+' '+(93+40*n)+' 201)'}/>)}
  </svg>
}
