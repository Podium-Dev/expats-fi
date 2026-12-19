import {socialMetadata} from '@/lib/seo'
import {home} from '../stock'
import {fish,counter} from '../fish'
import {Fin,Shoal} from '../Fins'
import {Market} from './Market'
import '../shop.css'
import './catch.css'

export const metadata=socialMetadata({title:'A Reel Catch: Finnish fish names in English and recipe swaps',description:'Explore 12 fish at a Finnish supermarket, compare lohi and kirjolohi, decode smoked fish and find local alternatives to snapper, haddock and hoki.',path:counter,image:'/images/heroes/food-supermarket-cart.webp'})

export default function CatchGuide(){
 return <main className="la rc" id="main">
 <div className="la-stripe"/>
 <header><div><a href={home}>← Lost in the Aisles · 05</a>
 <h1>A Reel <em>Catch</em></h1>
 <p>You’ve asked for salmon. They’ve asked which one. You’ve nodded. Let’s sort that wee problem out.</p>
 <nav className="la-tags"><a href="#counter">Fish counter</a><a href="#swap">Swaps</a><a href="#salmon">Lohi vs kirjolohi</a><a href="#smoke">Smoked & cured</a><a href="#calendar">Seasons</a></nav></div><Shoal/></header>
 <Market initialMonth={Number(new Intl.DateTimeFormat('en',{month:'numeric',timeZone:'Europe/Helsinki'}).format())-1}/>
 <section className="rc-wrap" id="salmon"><small>Spot the difference</small><h2>Two pink fillets. One’s a trout.</h2>
 <div className="rc-pair">{[0,1].map(i=><div key={i}><Fin i={i}/><h3>{fish[i].name} · {fish[i].en}</h3>
 <p>{i?'Often a slimmer fillet with a gentler flavour. Finland farms rainbow trout. We’d happily put it in a creamy soup, especially if it’s the better buy.':'Often a thick, rich portion with visible pale seams of fat. You’ll see farmed salmon from Norway as well as wild catches. Check the origin on the sign.'}</p></div>)}</div>
 <p>Pink isn’t proof. Read the name and compare <b>€/kg</b> for the same trim. A whole fish includes the head and frame. <i>Filee</i> means fillet, <i>nahaton</i> means skinless and <i>ruodoton</i> means deboned. Still check for stray bones.</p>
 <p>Try <i>Saisinko puoli kiloa ruodotonta kirjolohifileetä?</i> Half a kilo of deboned rainbow trout fillet, please.</p></section>
 <section className="rc-wrap"><small>Order like a local</small><h2>Four names worth remembering</h2>
 <div className="rc-pair">{[
 ['Lohikeitto','The bowl you’ll want after a cold ferry ride. Salmon, potatoes, dill and often a very generous splash of cream.',0],
 ['Paistetut muikut','Little fried vendace, often in rye flour. Lovely with mash, lemon and absolutely no plans to share.',6],
 ['Kalakukko','That round rye loaf from Savo might have a whole lunch tucked inside. Traditionally baked with fish and pork, so ask if you avoid meat.',4],
 ['Graavilohi','Thin slices of salt-cured salmon. Try them on rye with dill. This one isn’t cooked, so see the advice above.',0]
 ].map(([title,copy,i])=><div key={title}><Fin i={Number(i)}/><h3>{title}</h3><p>{copy}</p></div>)}</div></section>
 <section className="rc-wrap"><h2>Before you head home</h2>
 <p>Look for <i>pyydetty</i> (caught) or <i>kasvatettu</i> (farmed). Check species, origin and catch method against <a href="https://wwf.fi/ruoka/kalaopas/">WWF Finland’s Kalaopas</a>. Two fish with the same name can get different ratings.</p>
 <details><summary>Sources & how we chose the swaps</summary>
 <p>Names and seasons: <a href="https://ahven.net/kalastus/yleisimmat-kalalajit/">Federation of Finnish Fisheries Associations</a>, Pro Kala’s <a href="https://prokala.fi/kalalajit/lohi/">salmon</a>, <a href="https://prokala.fi/kalalajit/kirjolohi/">rainbow trout</a>, <a href="https://prokala.fi/kalalajit/kuha/">zander</a> and <a href="https://prokala.fi/wp-content/uploads/2021/07/kalenteri-printable-3.pdf">wild catch calendar (PDF)</a>.</p>
 <p>Our swaps are cooking suggestions based on texture, size and method. See SeafoodSource’s <a href="https://www.seafoodsource.com/seafood-handbook/finfish/hoki/">hoki</a>, <a href="https://www.seafoodsource.com/seafood-handbook/finfish/barramundi">barramundi</a> and <a href="https://www.seafoodsource.com/seafood-handbook/finfish/haddock">haddock</a> profiles, plus <a href="https://www.visitfinland.com/en/articles/finlands-traditional-and-iconic-foods/">Visit Finland’s food guide</a>.</p>
 <p>Finnish Food Authority: <a href="https://www.ruokavirasto.fi/en/foodstuffs/instructions-for-consumers/handling-and-storage/hygiene-at-home/fish/">handling fish</a> and <a href="https://www.ruokavirasto.fi/en/foodstuffs/instructions-for-consumers/handling-and-storage/hygiene-at-home/fish/microbiological-dangers-and-other-risks/">storage and microbiological risks</a>.</p>
 </details></section></main>
}
