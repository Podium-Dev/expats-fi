import {socialMetadata} from '@/lib/seo'
import {Chiller} from '../Shop'
import {dairy,home,spuds} from '../stock'
import '../shop.css'

export const metadata=socialMetadata({title:'Finnish dairy in English: milk, buttermilk and sour cream equivalents',description:'What is maitojuoma? Pick the right Finnish milk, piimä, sour cream or whipping cream with an illustrated guide to 13 dairy labels.',path:dairy,image:'/images/heroes/food-supermarket-cart.webp'})

export default function Dairy(){
  return <main id="main" className="la la-dairy">
    <div className="la-stripe"/>
    <header>
      <a href={home}>← Lost in the Aisles</a>
      <h1>Know your <em>dairy.</em></h1>
      <p>Having a wee meltdown in the dairy aisle? Tap a carton or tub to see what it’s good for. The packs are our own drawings, so shop by the words, not the colours.</p>
      <nav className="la-tags"><a href="#milk">Milk drink?</a><a href="#sour">Sour cream</a><a href="#buttermilk">Buttermilk</a><a href="#cream">Whipping cream</a></nav>
    </header>
    <Chiller/>
    <article className="la-story">
      <small>The fine print, in plain English</small>
      <h2 id="milk">If maito is milk, what on earth is maitojuoma?</h2>
      <p>Imagine two cartons of cow’s milk. In one, an enzyme splits the lactose into simpler sugars. In the other, the producer actually removes lactose. That difference can change what goes on the front of the carton.</p>
      <p><a href="https://www.valio.fi/artikkelit/maidon-kasittely-ja-sailyvyys/">Valio explains</a> that splitting lactose is allowed for milk sold as <i>maito</i>. Removing it, as they do for their Eila range, takes the product outside that definition. Hence <b>maitojuoma</b>, literally “milk drink”. It doesn’t mean someone’s watered down your milk.</p>
      <p>Read the rest of the name too. <i>Kevytmaitojuoma laktoositon</i> gives you three clues: reduced fat, milk drink, lactose-free. The word maitojuoma on its own doesn’t promise all three.</p>
      <aside><b>Laktoositon ≠ maidoton.</b> The first means lactose-free. The second means milk-free. Lactose-free dairy still contains milk proteins and isn’t suitable for a milk allergy. Check the ingredients and <a href="https://www.ruokavirasto.fi/elintarvikkeet/ohjeita-kuluttajille/ruoka-allergeenit/yleisimmat-ruoka-allergian-aiheuttajat/maito">Finnish Food Authority guidance</a>.</aside>
      <h2 id="sour">Will the real sour cream please stand up?</h2>
      <p>Depends what you’re putting it on. These are kitchen swaps, not three names for the same thing.</p>
      <p><b>For a bowl of dip:</b> try <a href="https://www.valio.fi/artikkelit/valio-kermaviili/">kermaviili</a>. Stir in chopped dill, lemon zest and black pepper. Give it a minute before adding liquid. It’s already softer than you might expect.</p>
      <p><b>For a proper jacket potato:</b> go for <a href="https://www.valio.fi/tuotteet/valio-hyva-suomalainen-arki-smetana/">smetana</a>. Split a hot Rosamunda, fluff the middle and pile on a generous spoonful with chives. <a href={spuds+'#bag-guide'}>Here’s the bag to grab.</a></p>
      <p><b>For a warm sauce:</b> look for <a href="https://www.valio.fi/tuotteet/valio-hyva-suomalainen-arki-creme-fraiche/">ranskankerma</a> or crème fraîche suited to hot cooking. For a cake where fat and moisture matter, check the recipe before swapping tubs one for one.</p>
      <h2 id="buttermilk">Buttermilk pancakes without the international food shop</h2>
      <p>Look for plain <a href="https://www.valio.fi/tuoteryhmat/piimat/">piimä</a>. For a recipe calling for cultured buttermilk, start with the same volume. If it says 250 ml, that’s 2½ dl on a Finnish jug. The tang supplies the acidity that baking soda (<i>ruokasooda</i>) needs. Ordinary milk won’t do that job on its own.</p>
      <p>Not the same thing as the liquid left after churning butter. And if you grabbed <a href="https://www.valio.fi/tuoteryhmat/viilit/">viili</a> instead, you’ve sorted breakfast, just a different one. Get a spoon and some berries.</p>
      <h2 id="cream">One carton for the soup and the cake?</h2>
      <p>Pick plain <b>kuohukerma</b> if you need to do both. Pour some into your salmon soup, then whip the rest cold. For piped decorations, <a href="https://www.valio.fi/artikkelit/mita-eroa-on-kuohukermalla-ja-vispikermalla/">vispikerma holds its shape longer</a>. <b>Ruokakerma</b> is for cooking. Don’t spend ten minutes trying to whip a carton of three-onion cream.</p>
      <p>For a very Finnish shortcut to dessert, fold a little whipped cream into plain <a href="https://www.valio.fi/tuoteryhmat/raikas-rahka/">maitorahka</a> with crushed berries. Sweeten to taste. That’s <i>marjarahka</i>, and the hardest part is washing the whisk.</p>
      <a href={home}>← Back to the supermarket</a>
    </article>
  </main>
}
