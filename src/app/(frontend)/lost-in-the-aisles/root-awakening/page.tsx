import {socialMetadata} from '@/lib/seo'
import {home,spuds} from '../stock'
import {garden} from '../garden'
import {Patch} from '../Sprouts'
import {Garden} from './Garden'
import '../shop.css'
import './garden.css'

export const metadata=socialMetadata({title:'Root Awakening: Finnish vegetables, fruit and herbs in English',description:'Look up 40 Finnish supermarket labels, compare swede and turnip, pick fresh herbs and find equivalents for British, Irish, US, Australian and New Zealand recipes.',path:garden,image:'/images/heroes/food-supermarket-cart.webp'})

export default function RootAwakening(){
 return <main className="la ra" id="main">
 <div className="la-stripe"/>
 <header><div><a href={home}>← Lost in the Aisles · 06</a>
 <h1>Root <em>Awakening</em></h1>
 <p>Mum’s recipe says “one turnip”. Brilliant. Now, which country was Mum in when she wrote it?</p>
 <nav className="la-tags"><a href="#lookup">Find a label</a><a href="#dig">Get digging</a><a href="#season">In season</a><a href="#rescue">Recipe rescue</a></nav></div>
 <Patch/></header>
 <Garden/>
 <section id="season"><small>Kotimainen · grown in Finland</small>
 <h2>What’s good when?</h2>
 <p>Look for <b>alkuperämaa</b> (country of origin) and <b>Suomi</b> (Finland). These are rough shopping windows. A warm June in Turku and a chilly one in Oulu won’t give you quite the same basket.</p>
 <div className="ra-grid">{[
 ['Dec to Feb · Cellar treasures','Stored swede, carrots and beetroot. For lanttulaatikko, mash cooked swede, stir in cream, syrup and a little ginger, then bake with a crumb topping.'],
 ['Mar to May · The long wait','Lean on stored roots and greenhouse herbs. When the first local rhubarb (raparperi) turns up in late spring, it’s time for a crumble.'],
 ['Jun to Jul · The market bag','New potatoes, dill, strawberries and peas. For kesäkeitto, simmer new potatoes and carrots first, then add cauliflower, peas and a splash of milk.'],
 ['Aug to Sep · Stained fingers','Bilberries, lingonberries and early apples take turns. Stir crushed lingonberries with a little sugar for a sharp spoonful alongside meatballs.'],
 ['Oct to Nov · Soup weather','Look for local cabbage, late apples and just-harvested roots. Roast parsnip and celeriac together, then blend with stock. Save a few crispy bits for the top.']
 ].map(([title,copy])=><div key={title}><b>{title}</b>{copy}</div>)}</div></section>
 <section id="rescue"><small>Close enough for dinner?</small><h2>Recipe rescue</h2>
 <details open><summary>My Irish stew needs a turnip.</summary><p>If you remember a big yellow wedge, grab lanttu. Little white rounds? Nauris. In a pinch use either, but cut the firmer swede smaller and start it earlier. Making neeps and tatties? Pair lanttu with <a href={spuds}>floury potatoes</a>.</p></details>
 <details><summary>No coriander for the tacos?</summary><p>Chopped flat-leaf parsley with lime zest gives you freshness, not the flavour of cilantro. Ground coriander won’t do the same job. Save that for the spice rub.</p></details>
 <details><summary>I miss roast kūmara.</summary><p>Orange bataatti roasts up softer than a floury red-skinned NZ kūmara. Give it a hot tray and plenty of space. For the crisp edges, add a few chunks of potato too.</p></details>
 <details><summary>Can I use frozen blueberries?</summary><p>Finnish wild mustikka works beautifully in muffins. Fold in gently unless you fancy purple cake. For imported frozen berries, follow the <a href="https://www.ruokavirasto.fi/">Finnish Food Authority’s</a> heating guidance before eating.</p></details>
 <details><summary>A little Finnish for the market</summary><p><i>Onko tämä kotimaista?</i> Is this Finnish? <i>Saisinko nipun porkkanoita ja ruukun tilliä?</i> Could I have a bunch of carrots and a pot of dill? On the sign, kpl means each, nippu a bunch and rasia a punnet or tub.</p></details>
 <details><summary>Where we checked</summary><p>See <a href="https://kasvikset.fi/kasvitieto/juurekset/lanttu/">Kasvikset’s lanttu guide</a>, <a href="https://satokausi.fi/kotimaisten-kasvisten-sesonki-huipentuu/">Satokausikalenteri’s Finnish harvest notes</a>, <a href="https://www.bordbia.ie/whats-in-season/vegetables-salads/swedes/">Bord Bia on swedes</a> and Vegetables NZ on <a href="https://www.vegetables.co.nz/vegetable-a-z/vegetables-a-z/yams-uwhiuwhi">yams</a> and <a href="https://www.vegetables.co.nz/vegetable-a-z/vegetables-a-z/spring-onions">spring onions</a>. Regional names vary by family too. Our kitchen swaps are suggestions, not botanical equivalents.</p></details>
 </section></main>
}
