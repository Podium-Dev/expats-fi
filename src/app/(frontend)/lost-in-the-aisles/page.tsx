import {Patch} from './Sprouts'
import {garden} from './garden'
import {Shoal} from './Fins'
import {counter} from './fish'
import {Carving} from './Carving'
import {butcher} from './cuts'
import {Bowl} from './OvenArt'
import {flour} from './baking'
import Link from 'next/link'
import {socialMetadata} from '@/lib/seo'
import {Cart,Market} from './Art'
import {Finder} from './Shop'
import {home,spuds,dairy} from './stock'
import './shop.css'

export const metadata=socialMetadata({title:'Lost in the Aisles: Finnish supermarket guide in English',description:'Find Finnish names for familiar ingredients. Explore dairy substitutes, potato bag colours, baking equivalents and Finnish meat cuts, fish, fruit, vegetables and herbs.',path:home,image:'/images/heroes/food-supermarket-cart.webp'})

export default function Aisles(){
  return <main className="la" id="main">
    <div className="la-stripe"/>
    <header>
      <small>Expats.fi · The Finnish supermarket guide</small>
      <h1>Lost in the <em>Aisles?</em></h1>
      <p>You popped in for milk. You’re now standing in front of forty cartons wondering what a “milk drink” is. We’ve been there.</p>
      <Finder/>
    </header>
    <div className="la-track"><Cart/></div>
    <section className="la-stalls" aria-label="Explore the aisles">
      <a href={spuds}><Market/><div><small>Aisle 01 · Fruit & veg</small><h2>Know your spuds!</h2><p>Roast, mash, hash or smash? Dig up six varieties and match the bag to dinner.</p><b>Dig in →</b></div></a>
      <a href={dairy}><Market milk/><div><small>Aisle 02 · The dairy fridge</small><h2>Know your dairy</h2><p>Buttermilk, sour cream and the great maitojuoma mystery. Pick a carton to find out what’s inside.</p><b>Open the fridge →</b></div></a>
      <a href={flour} className="fp-sign"><div className="la-art"><Bowl/></div><div><small>Aisle 03 · Baking</small><h2>Flour Power</h2><p>No self-raising flour? Grab a whisk. Find Finnish baking equivalents and convert the recipe from home.</p><b>Get baking →</b></div></a>
      <a href={butcher} className="mc-sign"><div className="la-art"><Carving animal="Beef" active="ribeye"/></div><div><small>Aisle 04 · The butcher’s counter</small><h2>A Cut Above</h2><p>What’s kassler? Where’s the brisket? Explore four butcher’s diagrams and find the Finnish cut for dinner.</p><b>Meet the butcher →</b></div></a>
      <a href={counter} className="rc-sign"><Shoal/><div><small>Aisle 05 · The fish counter</small><h2>A Reel Catch</h2><p>After snapper? Stumped by siika? Meet twelve fish and find a Finnish swap for tonight’s dinner.</p><b>Explore the catch →</b></div></a>
      <a href={garden} className="ra-sign"><Patch/><div><small>Aisle 06 · The produce stand</small><h2>Root Awakening</h2><p>Is that a turnip or a swede? Pull up a root, pick a herb or find the Finnish name for your five a day.</p><b>Get digging →</b></div></a>
    </section>
    <section className="la-story"><small>One more thing before the checkout</small>
      <h2>Where’s the rest of the shop?</h2>
      <p>For bread, grains and handy words on the packaging, start with the <Link href="/eats/finland-on-a-plate/finnish-supermarket-starter-pack/">Finnish supermarket starter pack</Link>. Still deciding where to do the big shop? <Link href="/resources/guide-shopping-in-finland-groceries/">Compare grocery stores and prices</Link>.</p>
      <p>What’s the one ingredient from home you still can’t find? <a href="mailto:moi@expats.fi?subject=Lost%20in%20the%20Aisles">Tell us what you’re hunting for.</a></p>
    </section>
  </main>
}
