import {harvest} from './garden'
import {fish} from './fish'
import {cuts} from './cuts'
import {pantry} from './baking'
export const home = '/lost-in-the-aisles/'
export const dairy = home+'dairy/'
export const spuds = '/eats/finland-on-a-plate/finnish-potato-guide/'

export const fridge = [
  ['Täysmaito','Whole milk','full cream full fat latte','For a creamy coffee, porridge or a white sauce. If your recipe says whole milk, this is the one.','#bb4034'],
  ['Kevytmaito','Semi-skimmed milk','low fat reduced fat trim 2% cereal','An everyday milk for cereal or tea. Check the percentage if you need an exact fat content.','#2365a8'],
  ['Rasvaton maito','Skimmed milk','skim fat free nonfat','Rasvaton means fat-free. It still contains milk proteins and the word tells you nothing about lactose.','#40869f'],
  ['Maitojuoma','Milk drink','lactose free laktoositon eila','Still dairy. If you want lactose-free, look for laktoositon too. A plain carton works in your tea; check for flavourings before pouring it into mash.','#624797'],
  ['Piimä','Cultured buttermilk equivalent','pancakes soda bread baking','Pick plain piimä for an American buttermilk pancake recipe. Its acidity works with baking soda. It’s also a drink in its own right here.','#267052'],
  ['Viili','Cultured milk','yoghurt yogurt breakfast','A spoonable Finnish favourite. Some kinds stretch as you lift the spoon. Try it with berries, rather than pouring it into your pancake mix.','#ad4d72'],
  ['Kermaviili','Light sour cream alternative','dip dips chips crisps cold sauce','Mix with dill, lemon and a pinch of salt for fish or a crisp dip. Expect a softer, lighter finish than thick sour cream.','#23668b'],
  ['Smetana','Rich sour cream','baked jacket potato topping blini','Try a spoonful on a baked potato with chives or alongside blini. Check the fat percentage: lighter versions exist too.','#a23d32'],
  ['Ranskankerma','Crème fraîche','sour cream sauce soup tacos','For a tangy swirl in soup or a spoonful on tacos. If you’re simmering it, choose a tub marked for hot dishes.','#336645'],
  ['Maitorahka','Quark','rahka cheesecake baking dessert fresh cheese','A thick, tangy fresh cheese. Fold plain rahka into whipped cream with berries for marjarahka. Check for sweetened flavours before baking.','#684285'],
  ['Ruokakerma','Cooking cream','pasta sauce soup salmon','Check the front for garlic, cheese or other flavours. Plain is handy for a creamy pasta sauce. For cake topping, reach for whipping cream instead.','#b04b20'],
  ['Kuohukerma','Whipping cream','heavy cream double cream soup ganache','A good starting point for recipes calling for heavy cream. It whips and cooks, but isn’t necessarily as rich as British double cream. Check the fat percentage.','#175d69'],
  ['Vispikerma','Whipping cream for decorating','cake piping frosting whipped cream','Whip cold for a birthday cake. It can take a little longer than kuohukerma but the foam holds its shape nicely.','#984260'],
].map(([name,en,terms,tip,colour],i)=>({name,en,terms,tip,colour,tub:i>=5 && i<=9}))

export const produce = [
  ['Kiinteä','Waxy potatoes','green salad soup salmon Nicola Siikli'],
  ['Yleisperuna','All-purpose potatoes','yellow boiled hash Timo Van Gogh'],
  ['Jauhoinen','Floury potatoes','red mash roast jackets baking starchy Rosamunda Puikula'],
].map(([name,en,terms])=>({name,en,terms}))

export const stock = [...fridge,...produce,...pantry,...cuts,...fish,...harvest]
const plain = (s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-’' ]+/g,' ').trim()
export function matches(query:string){
  const q = plain(query)
  return stock.filter(item=>{
    const words=plain([item.name,item.en,item.terms,produce.includes(item)?'peruna perunat':''].join(' '))
    return q.split(' ').every(term=>words.includes(term))
  })
}
