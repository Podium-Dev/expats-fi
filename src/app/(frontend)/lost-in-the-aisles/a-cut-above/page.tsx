import Link from 'next/link'
import {socialMetadata} from '@/lib/seo'
import {butcher,cuts} from '../cuts'
import {home} from '../stock'
import {Counter} from './Counter'
import '../shop.css'
import './counter.css'

export const metadata=socialMetadata({title:'A Cut Above: Finnish meat cuts in English, with butcher’s diagrams',description:`Find brisket, kassler, lamb shanks and chicken thighs in Finland. Compare UK, Australian, New Zealand and US names for ${cuts.length} cuts of meat.`,path:butcher,image:'/images/heroes/food-supermarket-cart.webp'})

export default function Meat(){
  return <main className="la mc" id="main">
    <div className="la-stripe"/>
    <header>
      <a href={home}>← Lost in the Aisles</a>
      <h1>A Cut <em>Above</em></h1>
      <p>You’ve invited half the neighbourhood over for pulled pork. You’re standing in front of something called kassler. Good news, you’re in exactly the right spot.</p>
      <nav className="la-tags"><a href="#mc-board">Explore the diagrams</a><a href="#labels">Read the packet</a><a href="#ask">Ask in Finnish</a></nav>
    </header>
    <Counter/>
    <article className="la-story">
      <small>The secret cut · Beef</small>
      <h2>Petite tender? Never heard of it till you moved to Finland?</h2>
      <p>Funny how you can move to Finland, spend half your time translating the labels and then get stumped by one that’s in English. <a href="#cut-petite-tender">Naudan petite tender</a> is a small muscle tucked into the beef shoulder. It looks a bit like a miniature fillet, but it comes from the other end of the animal.</p>
      <p>You might hear it called butcher’s steak. The catch? Ask for “the butcher’s cut” and you could come home with hanger steak instead. If you’re after this one, try <i>Onko teillä naudan petite tenderiä?</i> (Do you have beef petite tender?) The muscle name is <i>teres major</i>.</p>
      <small>Before you get the barbecue out</small>
      <h2>Same name, different dinner</h2>
      <p><b>Porterhouse.</b> In Australia, you might mean the boneless sirloin steak you’d find here as <i>naudan ulkofilee</i>. In the US, you’re usually expecting a T-shaped bone with strip steak on one side and tenderloin on the other. If it’s the bone you’re after, show the butcher a photo.</p>
      <p><b>Scotch fillet.</b> With beef, you’re looking for entrecôte. With Australian pork, you’re up at the neck. That’s your kassler. The animal matters every bit as much as the cut.</p>
      <p><b>Silverside.</b> If you grew up in New Zealand or Australia and you’re picturing corned beef with mustard sauce, remember the curing is a separate step. A plain piece of ulkopaisti won’t taste like the one back home.</p>
      <aside>Read “regional match” as a starting point for a conversation. Butchers divide joints differently. For a special order, specify the muscle or dish, the bone, the skin and whether you want it fresh or cured.</aside>
      <h2 id="labels">Decoding the packet</h2>
      <p><b>Nauta</b> is beef. <b>Sika</b>, <b>porsas</b> and <b>possu</b> are your pork clues. <b>Karitsa</b> means lamb, while <b>lammas</b> means sheep more generally. <b>Broileri</b> is the chicken you’ll see all over the meat fridge.</p>
      <p><b>Jauheliha</b> is mince or ground meat. For beef, look for <i>naudan jauheliha</i>. <i>Sika-nauta</i> contains pork and beef. <b>Paistijauheliha</b> refers to the cuts used for the mince. Check the fat percentage separately if you’re following a burger recipe.</p>
      <p><b>Luuton</b> means boneless, <b>luullinen</b> means bone-in. <b>Nahaton</b> means skinless. <b>Suikaleet</b> are strips, <b>kuutiot</b> cubes and <b>viipaleet</b> slices. Want to carve it yourself? Try <b>palana</b>, in one piece.</p>
      <p><b>Marinoimaton</b> means not marinated. It doesn’t rule out a dry seasoning. For a blank canvas, look for <b>maustamaton</b> or <b>naturel</b> and check the ingredients under <i>ainesosat</i>. <b>Suolattu</b> means salted.</p>
      <h2 id="ask">A wee bit of counter Finnish</h2>
      <p><i>Onko teillä naudan rintaa palana?</i><br/>Do you have beef brisket in one piece?</p>
      <p><i>Saisinko kilon maustamatonta kassleria?</i><br/>Could I have a kilo of unseasoned pork neck?</p>
      <p><i>Onko tässä luuta? Entä nahkaa?</i><br/>Is there a bone in this? What about skin?</p>
      <p><i>Mikä näistä sopii pitkään haudutukseen?</i><br/>Which of these is good for slow cooking?</p>
      <h2>Stretching the food shop</h2>
      <p>For a stew, compare the price per kilo of etuselkä with ready-cut cubes. For chicken, compare a whole koipireisi with boneless thigh, remembering you’re paying for the bone too. And if you’re doing a roast, <Link href="/eats/finland-on-a-plate/finnish-potato-guide/">don’t forget the spuds</Link>.</p>
      <details><summary>Sources and how we matched the cuts</summary>
        <p>We compared where the cut comes from first, then its usual kitchen use. Names are shopping guidance, not a guarantee of matching trade specifications. Reviewed 19 December 2026.</p>
        <p>Petite tender: <a href="https://www.atria.fi/tuotteet/atria-takuumurea-naudan-petite-tender-n400g/">Atria’s Finnish pack</a>, <a href="https://www.beefitswhatsfordinner.com/cuts/cut/2501/shoulder-petite-tender">US shoulder names</a>, <a href="https://www.ausmeat.com.au/cutcodes/2300.pdf">AUS-MEAT blade specification</a>, <a href="https://matangi.co.nz/products/teres-major">Matangi NZ</a> and <a href="https://swaledale.co.uk/products/onglet-steak">Swaledale on hanger steak</a>.</p>
        <p>Finland: <a href="https://www.lihatiedotus.fi/suomalainen-lihantuotanto/tuotantoelaimet/nauta.html">Lihatiedotus beef</a>, <a href="https://www.atria.fi/vinkit/grillaus/savustus/mita-savustaa/">Atria brisket</a>, <a href="https://www.hk.fi/tuotteet/hk-viljaporsaan-kassler/">HK kassler</a>, <a href="https://snellman.fi/fi/liha/maatiaispossun-monipuolisuus-yllattaa/">Snellman pork</a>, <a href="https://lammasyhdistys.fi/wp-content/uploads/2020/04/TY_lammas-reseptivihko-web.pdf#page=20">Finnish Sheep Breeders’ Association (PDF)</a>, <a href="https://www.kariniemen.fi/kanakoulu/kanakoulun-kaikki-vinkit/nain-grillaat-kanaa/">Kariniemen chicken</a> and <a href="https://www.ruokavirasto.fi/yritykset/oppaat/elintarvikkeen-nimi-jauheliha-ja-paistijauheliha/elintarvikkeen-nimi-jauheliha-ja-paistijauheliha/">Finnish Food Authority mince guidance</a>.</p>
        <p>UK: <a href="https://ahdb.org.uk/silverside-steaks">AHDB silverside</a> and <a href="https://horticulture.ahdb.org.uk/sirloin-steaks-standard-trim">sirloin</a>. Australia: <a href="https://www.australianbeef.com.au/cooking/beef-cuts/">beef</a>, <a href="https://www.pork.com.au/cut/scotch-fillet-steaks/">pork</a> and <a href="https://www.australianlamb.com.au/know-your-meat/lamb-cuts-chart/">lamb</a>. New Zealand: <a href="https://recipes.co.nz/learn/let-s-talk-scotch-fillet/">Beef + Lamb NZ</a> and <a href="https://www.pork.co.nz/cuts/scotch-fillet-ribeye">NZ Pork</a>. US: <a href="https://www.beefitswhatsfordinner.com/cuts/cut/2448/porterhouse-steak">Beef Checkoff</a> and <a href="https://new.pork.org/cuts/pork-shoulder/">National Pork Board</a>.</p>
      </details>
      <a href={home}>← Back to the supermarket</a>
    </article>
  </main>
}
