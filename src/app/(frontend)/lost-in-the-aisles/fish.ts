export const counter='/lost-in-the-aisles/a-reel-catch/'
export const dishes=['Fish & chips','Tacos','Curry','Barbecue','Fish pie','Salmon soup','Cooked sushi'] as const
const shelf=[
 ['Lohi','Atlantic salmon','Salmo salar','Rich, buttery, big flakes','For lohikeitto, cut even chunks and add once the potatoes are tender. Run a finger along the centre for pin bones first.','Fresh Atlantic salmon is the same species sold in Britain, Ireland, Australia and North America. Pacific sockeye is a different, often leaner fish.','5679A',[1,2,3,4,5,6],'lohikeitto salmon fillet'],
 ['Kirjolohi','Rainbow trout','Oncorhynchus mykiss','Mild, pink and softly flaky','Try a skin-on side with lemon and dill. Check for pin bones and start checking the thin tail before the thick end.','US steelhead and Australian ocean trout can be this same species, raised or living in different conditions. For a salmon recipe, compare thickness first.','',[1,3,4,5,6],'steelhead ocean trout lohikeitto'],
 ['Siika','European whitefish','Coregonus lavaretus group','Delicate, fine flakes','Ask for a pin-boned fillet. Crisp the skin in a pan and serve with new potatoes. Go easy on the sauce.','Think North American lake whitefish for cooking, not the catch-all “white fish” in a British recipe. A light sea bass recipe suits it too.','56789AB',[1,3],'lake whitefish seabass sea bass'],
 ['Kuha','Zander','Sander lucioperca','Mild, firm, white flakes','A lovely starting point if you’re wary of bones. Ask for the centre strip of bones to be removed. Use chunky pieces in a coconut curry.','Also called pike-perch. US and Canadian walleye is a relative, not the same species. Try kuha for pan-fried Australasian snapper or barramundi fillets.','1459ABC',[0,1,2,3,4],'pikeperch pike perch walleye snapper barramundi barra'],
 ['Ahven','European perch','Perca fluviatilis','Sweet, small, fine-grained','Dust little fillets in rye flour and fry in butter. Check for a line of fine bones near the head end. Buy by weight, not fillet count.','A good stand-in for North American yellow perch. In Australia you may know European perch as redfin. Not ocean perch.','459A',[0,1],'yellow perch redfin'],
 ['Hauki','Northern pike','Esox lucius','Lean, firm, very little fat','Ask for the Y-bones to be cut out before making fish cakes. Check again before mincing. Add a little cream for a softer mix.','Northern pike is the same species in North America. For a UK cod fishcake recipe, use thoroughly boned pike and add moisture. Not pike-perch.','12345ABC',[2,4],'fishcakes fish cakes'],
 ['Muikku','Vendace','Coregonus albula','Tiny, delicate, crisp when fried','Try paistetut muikut: cleaned vendace tossed in rye flour, pan-fried and piled beside mash. Often served with fine bones, so check before sharing.','Think of a basket of fried smelt for the serving style. Not a translation of smelt, British whitebait or New Zealand whitebait.','12389A',[],'smelt whitebait fried fish'],
 ['Silakka','Baltic herring','Clupea harengus membras','Oily, savoury, pronounced','Try a pair of fillets sandwiched around dill and fried as silakkapihvit. Fine bones can remain. Check the Baltic advice below.','Related to the Atlantic herring sold as silli. A fresh fillet won’t taste like the pickled herring in a jar. Try it where you’d grill fresh sardines.','123456789ABC',[3],'sardines silli'],
 ['Made','Burbot','Lota lota','Firm, white, almost springy','Ask for skinned, boned pieces for madekeitto, a lovely winter soup. Check the pieces for ribs before they go in the pot.','Also known as eelpout in parts of North America. Think monkfish for a chunky stew, not for a like-for-like flavour match.','123BC',[2,4],'eelpout monkfish stew'],
 ['Nieriä','Arctic char','Salvelinus alpinus','Silky, gentle, pink','Try skin-on fillets on the grill. Feel for pin bones before seasoning and support the delicate flesh with a fish basket.','Also written Arctic charr in the UK. Try it in a baked rainbow trout recipe or in place of salmon when you want a milder filling.','',[1,3,4,6],'arctic charr'],
 ['Turska','Cod','Gadus morhua (Atlantic cod)','Mild, chunky, flakes apart','Choose thick, unseasoned portions for batter. Check for bones and pat dry. For pie, separate the flakes gently so you keep a few decent chunks.','Check the species on imported packs. A handy swap for UK haddock, Irish hake, NZ hoki or Australian blue grenadier. Not Australian Murray cod.','345',[0,1,2,4],'haddock hake hoki blue grenadier pollock'],
 ['Kampela','Flounder','Platichthys species','Thin, delicate, mild','Ask for fillets off the frame. Check the edges for bones. A dusting of flour, a hot pan and a squeeze of lemon will do nicely.','A cooking swap for thin plaice, sole or US flounder fillets. Flatfish names vary across oceans. Check the pack for the exact species.','',[1],'plaice sole flatfish'],
] as const
export const fish=shelf.map(([name,en,latin,taste,tip,abroad,season,uses,alias],i)=>({
 name,en,latin,taste,tip,abroad,season,meals:uses.map(n=>dishes[n]),fishId:i,
 slug:name.toLowerCase().replace('ä','a'),terms:[latin,alias,'fish kala',...uses.map(n=>dishes[n])].join(' ')
}))
export const swaps=[
 ['Snapper','Australia & NZ / US',3,'For crisp-skinned fillets, try kuha. Australasian snapper and US red snapper aren’t the same fish either. Match thickness, not the name.'],
 ['Haddock','UK & Ireland',10,'For a battered supper, turska gives you big flakes. Plain cod won’t replace the smoky flavour of smoked haddock in a pie.'],
 ['Barramundi','Australia',3,'Try a thick kuha fillet for the pan or barbecue. It’s lean, so brush with oil. A whole steamed barra is a different proposition.'],
 ['Sea bass','UK & Europe',2,'For a delicate skin-on European bass recipe, fry siika skin-side down. For thicker portions, try kuha. This isn’t a match for Chilean sea bass.'],
 ['Hoki / blue grenadier','NZ & Australia',10,'For crumbed strips, choose turska. Cut portions to a similar thickness and adjust cooking time for thicker pieces.'],
 ['Walleye','Canada & US',3,'For a lakeside fry-up, the close relative kuha is a natural fit. Perch works for smaller bite-sized pieces.'],
 ['Yellow perch','Great Lakes',4,'Butter, a light coating and a wee squeeze of lemon suit ahven too. Ask for the pin bones out.'],
 ['Hake','Ireland & South Africa',10,'Use turska for battered hake or Cape-style fish. Expect larger flakes and turn gently.'],
 ['Steelhead / ocean trout','North America & Australia',1,'Look for kirjolohi. Check whether the recipe expects a big sea-grown side or a small freshwater trout.'],
 ['Sole / plaice','UK & Europe',11,'For meunière with brown butter, try thin kampela fillets. Don’t use the timing for a thick cod loin.'],
 ['Monkfish','UK & Ireland',8,'Try made in a winter stew. It holds its shape nicely but won’t have quite the same bite.'],
 ['Smelt','North America',6,'For a plate of little fried fish, try cleaned muikku. Similar idea, different species.']
] as const
export const labels=[
 ['Savustettu','Smoked','Hot or cold? This alone doesn’t tell you. Look for the full description and preparation directions.'],
 ['Lämminsavustettu','Hot-smoked','Cooked in hot smoke, usually flaky. For a ready-to-eat pack, try flaking it over warm potatoes.'],
 ['Kylmäsavustettu','Cold-smoked','Smoky, silky slices. Not heat-cooked. Read the risk-group advice below.'],
 ['Graavattu','Salt-cured','Think graavilohi on rye. Cured, not cooked. Salt alone doesn’t kill parasites.'],
 ['Suolattu','Salted','Tells you about salt, not cooking. Check whether the product needs soaking or cooking.'],
 ['Marinoitu','Marinated','Seasoned, not necessarily cooked. Cook raw marinated fillets according to the pack.']
]
