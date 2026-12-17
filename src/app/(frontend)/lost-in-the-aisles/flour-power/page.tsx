import {socialMetadata} from '@/lib/seo'
import {home} from '../stock'
import {flour} from '../baking'
import {Bowl} from '../OvenArt'
import {Bench,Shelf} from './Bench'
import '../shop.css'
import './bake.css'

export const metadata=socialMetadata({title:'Flour Power: Finnish flour and baking equivalents in English',description:'Find plain flour, make self-raising flour in Finland and compare Finnish yeast, sugars and starches. Convert cups, grams, dl and oven temperatures.',path:flour,image:'/images/heroes/food-recipes-berry-pie.webp'})

export default function FlourPower(){
  return <main className="la fp" id="main">
    <div className="la-stripe"/>
    <header>
      <a href={home}>← Lost in the Aisles</a>
      <h1>Flour <em>Power!</em></h1>
      <p>You promised the kids pancakes. The recipe says self-raising. The bag says puolikarkea vehnäjauho. Let’s get breakfast back on track.</p>
      <nav className="la-tags"><a href="#measure">Convert a recipe</a><a href="#swaps">What should I buy?</a></nav>
      <Bowl/>
    </header>
    <Shelf/>
    <Bench/>
    <article className="la-story">
      <small>From the recipe to the till</small>
      <h2 id="swaps">Just tell me which flour to buy</h2>
      <p>For plain or all-purpose flour, start with <b>puolikarkea vehnäjauho</b>. The first word sounds a bit alarming when you translate it as semi-coarse. You haven’t bought gravel. It’s an everyday white wheat flour you can use for biscuits, pancakes and a batch of Finnish pulla.</p>
      <p>For a sponge, <b>erikoisvehnäjauho</b> is another option. Neither name means there’s baking powder inside. You can compare the actual Finnish bags in <a href="https://www.myllynparas.fi/tuotteet/jauhot">Myllyn Paras’s flour range</a>.</p>
      <p>After strong white bread flour? Check <i>proteiinia</i> per 100 g and the mill’s suggestions. A higher protein figure generally gives you more potential for gluten development. <b>Hiivaleipäjauho</b> gives a darker loaf, so it’s not a straight swap. <a href="https://www.kingarthurbaking.com/blog/2023/09/25/protein-percentage">Why protein matters in flour</a>.</p>
      <h2>Self-raising or self-rising?</h2>
      <p>Before you reach for the salt, check where the recipe came from. These two mixes are close, but they’re not identical.</p>
      <p><b>UK:</b> whisk 2 level teaspoons of leivinjauhe into 150 g plain flour, following <a href="https://www.nigella.com/ask/baking-queries">Nigella’s method</a>. For 300 g of plain flour, that’s 4 teaspoons.</p>
      <p><b>US:</b> <a href="https://www.kingarthurbaking.com/recipes/homemade-self-rising-flour-recipe">King Arthur’s mix</a> uses 120 g all-purpose flour, 1½ teaspoons baking powder and ¼ teaspoon table salt. Your biscuits may be less tender than with a softer American self-rising flour.</p>
      <p>If your recipe already lists plain flour and baking powder separately, you’re sorted. Just follow those amounts. <a href="#measure">Scale a mix above</a>.</p>
      <h2>Two little tubs. Very different pancakes.</h2>
      <p><b>Leivinjauhe</b> is baking powder. <b>Ruokasooda</b> is baking soda, also called bicarb. Soda needs acid in the batter, which explains why you keep seeing it alongside buttermilk in recipes. Grab <a href="/lost-in-the-aisles/dairy/#buttermilk">plain piimä from the dairy aisle</a> for those. <a href="https://www.valio.fi/artikkelit/leivinjauhe-ja-ruokasooda-nain-kaytat-niita-leivonnassa/">Valio explains the difference</a>.</p>
      <h2>How much is “one sachet”?</h2>
      <p>That depends whose kitchen you’re in. <a href="https://sunnuntai.fi/leivonta/kuivahiiva-leivonnassa/">Sunnuntai</a> puts 11 g in its dry yeast sachet and equates it to about 30 g fresh yeast. For that dry yeast, mix it into the flour and use liquid at about 42°C. Other brands and slow rises may call for a different approach.</p>
      <p>Say your recipe asks for 7 g of the same kind of dry yeast. Weigh out 7 g and you’ll have 4 g left, not a second full recipe’s worth.</p>
      <h2>What does 3 dl actually mean?</h2>
      <p>Three decilitres is 300 ml. That’s about <b>195 g of wheat flour</b> but <b>255 g of granulated sugar</b> using <a href="https://www.martat.fi/teemat/junnukokki/keittiossa/muut-keittiovinkit/keittiosanastoa-ja-mittoja/mittaamisen-abc/">Martat’s level measures</a>. Different brands vary. <a href="https://www.useinkysytyt.dansukker.fi/org/suomen-sokeri-oy/d/paljonko-desilitra-sokeria-painaa/">Dansukker’s own weights</a> are worth checking if you have their bags.</p>
      <p><b>tl</b> is a teaspoon (5 ml), <b>rkl</b> a tablespoon (15 ml). Baking from an <a href="https://www.nigella.com/ask/weights-and-measures-for-australia">Australian recipe</a>? A 20 ml tablespoon needs an extra Finnish teaspoon. And that comma in <i>1,5 dl</i> is a decimal point. That’s 150 ml, not a litre and a half.</p>
      <a href={home}>← Back to the supermarket</a>
    </article>
  </main>
}
