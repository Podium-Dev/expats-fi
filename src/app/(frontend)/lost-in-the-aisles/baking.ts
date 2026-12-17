export const flour='/lost-in-the-aisles/flour-power/'
export const shelves=['Flour & starch','Raising agents','Sugar & flavour']
export const pantry=[
  ['Puolikarkea vehnäjauho','Plain / all-purpose flour','AP white wheat flour pulla biscuits cookies pancakes','The bag to start with for everyday baking. Puolikarkea describes the grind, not the strength. It has no built-in raising agent. Lovely for pulla, pancakes and biscuits.','JAUHO'],
  ['Erikoisvehnäjauho','Wheat flour for cakes','cake flour sponge muffins special','A handy option for a sponge. Erikois means special, not self-raising. Don’t assume it matches low-protein American cake flour just because there’s a cake on the packet.','KAKKU'],
  ['Hiivaleipäjauho','Darker wheat bread flour','strong bread flour dough rolls','For a heartier loaf. Despite the word hiiva, you still need yeast. For a strong white bread flour recipe, compare white wheat flours by protein and look for bread or pizza dough uses instead.','LEIPÄ'],
  ['Täysjyvävehnäjauho','Wholemeal / whole wheat flour','graham brown bread','Graham is another useful word to spot. The bran changes the texture and how much water your dough takes up. Start with a wholemeal recipe rather than replacing every gram of white flour.','GRAHAM'],
  ['Ruisjauho','Rye flour','rye bread sourdough','That wonderfully Finnish loaf is ruisleipä. Rye behaves differently from wheat. Don’t keep tipping in flour just because your rye dough is sticky.','RUIS'],
  ['Maissitärkkelys','Cornstarch / UK cornflour','corn flour maizena starch thickener','For a silky custard, look for tärkkelys, meaning starch. Yellow maissijauho is ground maize, not the same thing. Mix starch with a splash of cold liquid first.','MAISSI'],
  ['Perunajauho','Potato starch','potato flour berry soup kiisseli','Despite the literal translation, the familiar Finnish baking ingredient is starch. Handy for berry kiisseli and light sponges. It isn’t a bag of dried mashed potato.','PERUNA'],
  ['Leivinjauhe','Baking powder','self raising self rising flour scones','The one to add to plain flour for self-raising recipes. It contains an acid as well as a base. Use the mix calculator below, not a heaped spoon from the cutlery drawer.','LEIVIN'],
  ['Ruokasooda','Baking soda / bicarbonate of soda','bicarb sodium bicarbonate','A good friend of acidic ingredients like piimä. Don’t replace baking powder spoon for spoon with this. Nobody ordered a soapy muffin.','SOODA'],
  ['Kuivahiiva','Dry yeast','instant dried yeast sachet packet','Check the packet, especially if your recipe assumes a 7 g sachet. For 7 g of the same type, weigh 7 g rather than emptying an 11 g Finnish bag. Follow the brand’s mixing instructions.','HIIVA'],
  ['Tuorehiiva','Fresh yeast','cake yeast compressed fridge','Look in the chilled section for a little wrapped block. It’s sold by weight, not by the magic unit of “one packet”. See the Sunnuntai comparison below.','TUORE'],
  ['Taloussokeri','Granulated sugar','white sugar regular','Everyday white sugar. If your recipe starts with creaming butter and caster sugar, the finer bag next door will make life easier.','SOKERI'],
  ['Erikoishieno sokeri','Caster / superfine sugar','castor fine white sugar siro meringue','Small crystals dissolve quickly. Lovely for meringues and sponge cakes. Not the powdery stuff you dust over a finished cake.','HIENO'],
  ['Tomusokeri','Icing / powdered sugar','confectioners frosting glaze','For a quick glaze, add lemon juice a few drops at a time. A teaspoon too many and you’ve made lemonade.','TOMU'],
  ['Fariinisokeri','Moist brown sugar','soft dark light brown sugar cookies','A handy option for chewy cookies. The flavour and moisture can differ from the light brown sugar back home. Seal it up tightly or you’ll be chiselling out the next batch.','FARIINI'],
  ['Vaniljasokeri','Vanilla sugar','vanilla extract vanilla essence','Sugar flavoured with vanilla. If your recipe specifies liquid extract, look for vaniljauute. These aren’t interchangeable by the teaspoon.','VANILJA'],
].map(([name,en,terms,tip,stamp],i)=>({name,en,terms,tip,stamp,shelf:i<7?0:i<11?1:2}))

export const measures=[
  ['Wheat flour',65],['Granulated sugar',85],['Icing sugar',55],['Brown sugar',70]
] as const
export function convert(value:number,mode:string,index:number){
  if(!Number.isFinite(value)||value<=0||value>10000)return ''
  const fmt=(n:number)=>n>0 && n<.005?'<0.005':String(Math.round(n*100)/100)
  switch(mode){
    case 'uk':return fmt(value)+' g plain flour + '+fmt(value*2/150)+' tsp baking powder'
    case 'us':return fmt(value)+' g all-purpose flour + '+fmt(value/80)+' tsp baking powder + '+fmt(value/480)+' tsp table salt'
    case 'dl':return '≈ '+fmt(value*measures[index][1])+' g'
    case 'g':return '≈ '+fmt(value/measures[index][1])+' dl'
    case 'f':return fmt((value-32)*5/9)+' °C'
    case 'cup':return fmt(value*2.4)+' dl · '+fmt(value*240)+' ml'
    case 'metric':return fmt(value*2.5)+' dl · '+fmt(value*250)+' ml'
    case 'au':return fmt(value*20)+' ml · '+fmt(value*4)+' Finnish teaspoons'
    default:return ''
  }
}
