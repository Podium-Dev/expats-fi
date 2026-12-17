import { JsonLd } from '@/components/JsonLd'
import { absoluteUrl, breadcrumbJsonLd, publisher, socialMetadata } from '@/lib/seo'
import { Countryside, Spud } from './Garden'
import { Patch, Quiz, Seasons } from './Patch'
import { bags, dishes, potatoes } from './potatoes'
import './potato.css'

const parent = '/eats/finland-on-a-plate/'
const path = parent + 'finnish-potato-guide/'
const title = 'Finnish potato guide: which spuds for mash, soup or roasting?'
const description = 'Decode kiinteä, yleisperuna and jauhoinen, dig up six potato varieties sold in Finland and find the right bag for tonight’s dinner.'
export const metadata = socialMetadata({ title, description, path, image: '/images/heroes/food-dishes-lohikeitto.webp' })

export default function PotatoGuide() {
  return <main className="potato" id="main">
    <JsonLd data={[breadcrumbJsonLd([{name:'Home',path:'/'},{name:'Eats',path:'/eats/'},{name:'Finland on a Plate',path:parent},{name:'Finnish potato guide',path}]),
      {'@context':'https://schema.org','@type':'Article',headline:title,description,mainEntityOfPage:absoluteUrl(path),author:publisher,publisher,datePublished:'2026-12-17',dateModified:'2026-12-17'}]}/>
    <header className="pot-intro">
      <a href="/lost-in-the-aisles/">← Lost in the Aisles</a>
      <h1>Know your <em>spuds!</em></h1>
      <p>Finland. The land of a thousand lakes and apparently just as many potatoes.</p>
      <nav><a href="#patch">Dig in ↓</a><a href="#bag-guide">I’m at the shops</a><a href="#quiz">Quiz me</a></nav>
    </header>
    <section id="patch" aria-label="Interactive Finnish potato guide">
      <div className="pot-sky"><Countryside/>
        <div><h2>Roast, mash, hash or smash?</h2><p>Pick a dish or tap a potato to pull it up.</p></div>
      </div>
      <Patch/>
    </section>
    <div className="pot-wrap">
      <section id="bag-guide">
        <small>The supermarket cheat sheet · Save this bit</small>
        <h2>Three words. Dinner sorted.</h2>
        <p>Look for the Finnish word first. The colour code is handy when it’s there, but not every pack uses it. And we’re talking about the label, not the skin.</p>
        <div className="pot-bags">{bags.map((bag,i)=><article key={bag.word}>
          <div className="pot-sack" style={{ backgroundColor:bag.ink,color:i===1?'#432715':'white' }} aria-hidden="true">
            <Spud index={[3,1,2][i]}/><b>{bag.word}</b>
          </div>
          <div><small>{bag.colour} · {bag.meaning}</small><h3>{bag.word}</h3><p>{bag.tip}</p>
            <strong>Our picks</strong>
            <p>{dishes.filter(d=>d.bag===i).map(d=>d.label).join(' · ')}</p>
          </div>
        </article>)}</div>
      </section>
      <section className="pot-index">
        <h2>What if there’s no colour?</h2>
        <p>Standing over a crate of loose potatoes with a little sign saying <i>peruna</i>? Congratulations, you’ve established it’s a potato. Here’s the bit that actually helps.</p>
        <details><summary>Read the shelf label</summary>
          <p>Look for <b>käyttötarkoitus</b> (what it’s for) or <b>keittotyyppi</b> (how it cooks). <i>Keittoon</i> means for soup, <i>salaattiin</i> for salad, <i>muusiin</i> for mash and <i>uuniin</i> for the oven. <i>Lajike</i> is the variety.</p>
          <p><i>Pesty</i> means washed and <i>multaperuna</i> still has soil on it. Neither tells you whether it’ll hold together in a stew.</p>
        </details>
        <details><summary>Ask someone in Finnish</summary>
          <p><i>Mitkä perunat sopivat muusiin?</i> Which potatoes are good for mash? Swap <i>muusiin</i> for <i>lohikeittoon</i> if you’re making salmon soup.</p>
        </details>
        <details><summary>Already home with a mystery bag?</summary>
          <p>Simmer a couple of cubes until tender. If they keep neat edges when you lift them out, think salad or a pan of hash. If the corners go fluffy and the cubes crumble under a fork, you’re halfway to mash.</p>
          <p>If you bought red for soup, try a smooth leek and potato soup instead. Got green for mash? Boil them, squash them on a tray and roast with oil and salt. Crispy edges beat wrestling with a potato masher.</p>
        </details>
        <h2>Got a name on the bag?</h2>
        <p>These are variety names, so we’ve given you the closest description in English. Origin means where the variety comes from, not where your dinner grew. If the bag and our guide disagree, go with the bag.</p>
        {potatoes.map(p=><details key={p.name}><summary>{p.name} <span>{p.english}</span></summary>
          <p><strong>{p.origin} · {p.uses}</strong></p><p>{p.note}</p></details>)}
      </section>
      <section className="pot-index">
        <small>From the trolley to the table</small>
        <h2>Back home we’d use…</h2>
        <p>Think of these as cooking matches, not identical varieties. If your recipe names a potato you can’t find, work backwards from the texture you want.</p>
        <details><summary>Maris Piper or King Edward for roasties</summary>
          <p>Look for a red <b>jauhoinen</b> label. Rosamunda or a floury batch of Van Gogh gives you those soft edges that catch the oil. If the Van Gogh bag is yellow, save it for a creamy potato bake instead.</p>
        </details>
        <details><summary>A big American russet for baking</summary>
          <p>Look for <b>uuniperuna</b>. That’s a baking potato, not a variety. Choose a large floury one, then head to <a href="/lost-in-the-aisles/dairy/#sour">the dairy aisle for your sour cream fix</a>.</p>
        </details>
        <details><summary>Charlotte or baby potatoes for a salad</summary>
          <p>Choose green <b>kiinteä</b>. Nicola or firm Siikli will keep those neat little slices. Small doesn’t always mean waxy, especially if you’re eyeing up a wee Puikula.</p>
        </details>
        <details><summary>How long do I boil new potatoes?</summary>
          <p>Scrub similar-sized spuds, lower them into gently boiling salted water and start checking at eight minutes. <a href="https://www.valio.fi/raaka-aineet/uudet-perunat/">Valio suggests about 8 to 15 minutes</a>. A knife should slide into the middle easily. Drain, then add butter and dill.</p>
        </details>
        <details><summary>Where do I keep the rest of the bag?</summary>
          <p>Somewhere dark, cool and ventilated, ideally around 5°C. A paper bag helps keep the light out. Green label? Great for salad. Green skin? Don’t eat that potato. <a href="https://www.martat.fi/wp-content/uploads/2017/05/Martat_peruna2017_lores-Parasta-perunasta-arkeen-ja-juhlaan-vihkonen.pdf#page=18">Martat’s storage guide (PDF)</a>.</p>
        </details>
      </section>
      <Seasons/>
      <section className="pot-history">
        <div><small>A little Finnish food history</small><h2>How did a spud from the Andes end up here?</h2></div>
        <div><p>According to the Finnish Seed Potato Centre, German tinsmiths brought potatoes to Finland in the 1730s. It took a few decades and a bit of travelling for them to catch on.</p>
        <p>Finnish soldiers got acquainted with potatoes in Germany during the Pomeranian War of 1757 to 1762. Back home, clergymen helped spread the word about growing them. Imagine finishing the Sunday service with a few tips for your potato patch.</p>
        <p>Fast forward to midsummer and a bowl of little potatoes with butter and dill can steal the show. Looking for the rest of the menu? <a href={parent+'finnish-food-calendar/'}>Explore the Finnish food year →</a></p></div>
      </section>
      <Quiz/>
      <footer className="pot-sources">
        <h2>Where we dug this up</h2>
        <p>Expats.fi · Checked 17 December 2026. Illustrations are for fun, not for identifying varieties by sight.</p>
        <p><a href="https://www.ruokavirasto.fi/globalassets/tietoa-meista/julkaisut/esitteet/kasvit/laadukas_peruna_esite.pdf#page=10">Finnish Food Authority: cooking types (PDF)</a> · <a href="https://www.martat.fi/yhdistyskanava/marttailta-aiheet/perunatasting/">Martat</a> · <a href="https://www.spk.fi/fi/perunan-historiaa/">Potato history</a> · <a href="https://finland.fi/life-society/taste-the-summer-in-finland/">ThisisFINLAND: new potatoes</a></p>
        <p><a href="https://www.finpom.com/perunalajikkeet">Siikli</a> · <a href="https://boreal.fi/lajikkeet/perunalajikkeet/peruna/timo/">Timo</a> · <a href="https://www.energiapaju.fi/palstaviljely/rosamunda.htm">Rosamunda</a> · <a href="https://www.europotato.org/varieties/view/Nicola-E">Nicola</a> · <a href="https://jukuri.luke.fi/server/api/core/bitstreams/402ffa49-f2e9-42ab-84bf-e0ec8480b71c/content#page=37">Van Gogh (PDF)</a> · <a href="https://www.spk.fi/fi/puikula/">Puikula</a></p>
        <a href={parent+'finnish-supermarket-starter-pack/'}>More supermarket survival tips →</a>
      </footer>
    </div>
  </main>
}
