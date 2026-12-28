export const garden='/lost-in-the-aisles/root-awakening/'

// Keep shopping aliases separate from suggested substitutes.
function bed(group:string, rows:string[][]){
  return rows.map(([name,en,terms,tip])=>({
    name,en,terms,tip,group,plant:name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll(' ','-')
  }))
}
export const roots=bed('Roots',[
 ['Lanttu','Swede · rutabaga','yellow turnip neeps turnip','Yellow flesh, hefty shoulders. UK, Australia and NZ: swede. US and Canada: rutabaga. An Irish “turnip” or Scottish neeps often means this one. Mash with butter and black pepper.'],
 ['Nauris','Turnip','white turnip baby turnips','Want a little white turnip rather than a great yellow one? Look for pale flesh, not just a purple top. Slice a tender summer nauris into slaw.'],
 ['Porkkana','Carrot','carrots','Pick a bunch with the tops on in summer. Roast with thyme or grate into a Finnish carrot salad with crushed pineapple.'],
 ['Punajuuri','Beetroot · beet','red beets punajuuret','US recipes often say beets. Roast for a salad. Etikkapunajuuri is pickled, so check before it goes in the brownie mix!'],
 ['Palsternakka','Parsnip','parsnips','Creamy white with broad shoulders and a long taper. Sweet when roasted. Don’t confuse it with parsley root (juuripersilja).'],
 ['Juuriselleri','Celeriac · celery root','mukulaselleri knob celery','The knobbly ball, not the green sticks. Trim the rough skin and mash with potato or cut into matchsticks for rémoulade.']
])
export const herbs=bed('Herbs',[
 ['Tilli','Dill','dill weed','Soft feathery fronds. Snip over new potatoes or stir into lohikeitto just before serving. Dill seed is a different purchase.'],
 ['Korianteri','Coriander leaves · cilantro','fresh coriander chinese parsley','US cilantro and British, Irish, Aussie or Kiwi fresh coriander are the same leaves. For ground coriander look for jauhettu korianteri in the spice aisle.'],
 ['Persilja','Parsley','flat leaf parsley continental parsley italian parsley lehtipersilja kähäräpersilja','For Italian or Australian continental parsley, choose flat lehtipersilja. Kähäräpersilja is curly. Both work in garlic butter.'],
 ['Ruohosipuli','Chives','chive','Thin hollow blades. Snip onto eggs. Not the thick white-ended bunch you want for scallion pancakes.'],
 ['Basilika','Basil','sweet basil','Rub a leaf gently for that tomato-and-mozzarella smell. Thai basil (thaibasilika) has a different, anise-like kick.'],
 ['Minttu','Mint','spearmint viherminttu peppermint piparminttu','For a herby pea salad try viherminttu (spearmint). Piparminttu is the punchier peppermint.'],
 ['Rosmariini','Rosemary','rosemary sprigs','Woody sprigs with firm needles. Strip and chop the leaves for roast potatoes, or use a whole sprig and fish it out.'],
 ['Timjami','Thyme','garden thyme','Tiny paired leaves. Pull against the stem and scatter over mushrooms. Sitruunatimjami is lemon thyme.']
])
export const harvest=[...roots,...herbs,...bed('Veg',[
 ['Keltasipuli','Yellow onion · brown onion','onions ruokasipuli bulb onion','The everyday papery brown onion. If your recipe starts with “soften an onion” and leaves you guessing, grab this one.'],
 ['Punasipuli','Red onion','purple onions','For a gentler bite in salads, slice thinly and toss with lemon juice while you get the rest of dinner ready.'],
 ['Valkosipuli','Garlic','garlic cloves kynsi valkosipulinkynsi','One kynsi is one clove. One kokonainen valkosipuli is the whole bulb. Quite a difference in the garlic butter.'],
 ['Kurkku','Cucumber','english cucumber telegraph cucumber kasvihuonekurkku','For English or telegraph cucumber, look for the long smooth one. Avomaankurkku is often shorter and bumpier, lovely for pickling.'],
 ['Parsa','Asparagus','green asparagus valkoinen parsa vihreä parsa','Vihreä is green, valkoinen is white. Peel the tough skin on white spears before simmering. Don’t grab parsakaali by mistake.'],
 ['Bataatti','Sweet potato · kūmara','kumara sweet potatoes yams','US “yams” in a sweet potato casserole often mean orange sweet potatoes. NZ yams are oca, and true yams are different again. Check the flesh colour for your mash.'],
 ['Kesäkurpitsa','Courgette · zucchini','summer squash courgettes','UK, Ireland and NZ: courgette. US and Australia: zucchini. Look for the smooth green one for fritters. Salt and squeeze after grating.'],
 ['Munakoiso','Aubergine · eggplant','brinjal baingan','Aubergine in Britain and Ireland, eggplant in North America and Australia, brinjal in South Asia and South Africa. Small round varieties cook differently.'],
 ['Paprika','Bell pepper · capsicum','sweet pepper red pepper vihreä punainen','In the produce aisle it’s a fresh pepper. Australians and Kiwis call it capsicum. The spice is paprikajauhe.'],
 ['Kevätsipuli','Spring onion · scallion','green onions salad onions shallots','Look for long green tops and slim white bases. Some Australian recipes call these shallots. For the little brown bulbs, buy salottisipuli.'],
 ['Salottisipuli','Shallot','eschalot french shallot','The little papery bulb for a dressing. In Australia you may see eschalot. If a recipe calls for sliced green tops, check kevätsipuli.'],
 ['Purjo','Leek','purjosipuli leeks','A chunky white stem with flat leaves. Split lengthwise and rinse between layers before making potato and leek soup.'],
 ['Varsiselleri','Celery stalks','lehtiselleri celery sticks','Crunchy green ribs for a lunchbox or the start of a stew. Lehtiselleri is another label to look for.'],
 ['Maissi','Corn · sweetcorn','sweet corn corn on the cob maissintähkä','Maissintähkä is an ear of corn. For chowder, pakastemaissi gets you frozen kernels without the knife work.'],
 ['Myskikurpitsa','Butternut squash','butternut pumpkin','The pear-shaped squash an Aussie recipe might call butternut pumpkin. Roast cut-side down for soup.'],
 ['Kukkakaali','Cauliflower','cauliflower florets','Break into little florets for kesäkeitto. A head is a good buy if you’ll slice the stem into the pot too.'],
 ['Herne','Pea','peas silpoherne sokeriherne snow pea mangetout','For shelling look for silpoherne or silpoydinherne. For flat edible pods (snow peas or mangetout), look for sokeriherne.']
]),...bed('Greens',[
 ['Roomansalaatti','Romaine · cos lettuce','romaine lettuce cos salad','For Caesar salad, look for long, crisp leaves with a firm rib. Cos and romaine are the same lettuce.'],
 ['Jäävuorisalaatti','Iceberg lettuce','crisphead lettuce iceberg salad','A tight round head. Shred it for tacos or burgers. Jääsalaatti is a different, looser lettuce despite the similar name.'],
 ['Paksoi','Bok choy · pak choi','pak choy bok choi pinaattikiinankaali','Spoon-shaped leaves on juicy stems. Slice off the stems and stir-fry those first, then toss in the leaves for the last minute.'],
 ['Parsakaali','Broccoli','broccoli florets','Parsa is asparagus, but add kaali and you’ve got broccoli. Peel the thick stem and slice the centre into your stir-fry.'],
 ['Ruusukaali','Brussels sprouts','brussel sprouts','Look for tiny cabbage heads. Halve them, oil lightly and roast cut-side down until the edges go crisp.'],
 ['Rucola','Rocket · arugula','rukola sinappikaali','Peppery salad leaves. US arugula is the rocket you’ll find on a British, Irish, Australian or NZ pizza. Add after baking.'],
 ['Lehtikaali','Kale','curly kale','Strip the tough middle rib. For a recipe using collard greens this can stand in, but check tenderness earlier.'],
 ['Kiinankaali','Chinese cabbage · napa','napa cabbage wombok','Australian wombok. Crinkled pale leaves in an elongated head, not the separate spoon-shaped stems of pak choi.'],
 ['Mangoldi','Swiss chard','silverbeet silver beet chard','Silverbeet in Australia and NZ. Slice the thick stems and give them a head start before adding the leaves.'],
 ['Pinaatti','Spinach','baby spinach babypinaatti','For salad, try babypinaatti. For spinach pancakes, plain frozen chopped spinach saves a lot of wilting.'],
 ['Keräkaali','White cabbage','valkokaali green cabbage','Dense pale head for slaw or Finnish kaalikääryleet. Varhaiskaali is tender early cabbage and needs less cooking.']
]),...bed('Fruit',[
 ['Mustikka','Bilberry · wild blueberry','blueberries wild blueberries','The little Nordic berry that stains everything purple. For the larger cultivated blueberry with a pale centre, try pensasmustikka.'],
 ['Pensasmustikka','Cultivated blueberry','highbush blueberries','The bigger berry you might know from a supermarket punnet back home. Handy for muffins if you like the batter to stay pale.'],
 ['Puolukka','Lingonberry','cowberry','Tart little red berries for meatballs. Cranberry (karpalo) sauce can pinch-hit, but it’s a different berry.'],
 ['Lakka','Cloudberry','hilla suomuurain','Golden and soft. Try lakkahillo, cloudberry jam, with warm Finnish leipäjuusto. Hilla is another name for the berry.'],
 ['Mansikka','Strawberry','strawberries','Look for kotimainen for Finnish-grown berries. Best eaten on the walk home. Buy a second punnet for the cake.'],
 ['Vadelma','Raspberry','raspberries','A handful of fresh raspberries and bilberries makes the classic kuningatar combination for jam.'],
 ['Omena','Apple','apples','For a crumble, ask for a tart hapokas omena. A sweet eating apple won’t necessarily collapse like a Bramley.'],
 ['Herukka','Currant','blackcurrant redcurrant mustaherukka punaherukka viinimarja','Mustaherukka is blackcurrant, punaherukka redcurrant. The dried currants in a British fruitcake are tiny dried grapes (korintit).']
])]
