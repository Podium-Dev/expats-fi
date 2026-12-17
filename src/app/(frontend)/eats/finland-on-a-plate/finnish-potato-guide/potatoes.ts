export const bags = [
  { word: 'Kiinteä', meaning: 'Waxy', colour: 'Green', ink: '#236142', tip: 'Keeps its shape. You’ll still have chunks of potato in your salmon soup and neat slices in your salad.' },
  { word: 'Yleisperuna', meaning: 'All-purpose', colour: 'Yellow', ink: '#f6bf47', tip: 'One bag for the week? Start here. Boil a few extra at dinner and fry the leftovers for breakfast.' },
  { word: 'Jauhoinen', meaning: 'Floury', colour: 'Red', ink: '#ae3d2c', tip: 'Breaks down easily. Lovely for fluffy mash, crisp roasties and a jacket potato big enough to call dinner.' },
]

export const potatoes = [
  { name: 'Siikli', origin: 'Germany', english: 'Waxy summer potato', bag: 0, uses: 'Salad, salmon soup, dill potatoes', note: 'Also called Sieglinde. If you’ve just brought home the first little ones of summer, give them a scrub, leave the skins on and get the butter out.' },
  { name: 'Timo', origin: 'Finland', english: 'Early potato', bag: 1, uses: 'New potatoes, skillet hash', note: 'One of the first Finnish varieties you’ll see in summer. Varhaisperuna means an early harvest, not a potato called Varhais.' },
  { name: 'Rosamunda', origin: 'Sweden', english: 'Floury baking potato', bag: 2, uses: 'Jackets, roasties, chips, mash', note: 'The big red one. Bake it whole, split it while it’s hot and give the middle a wee fluff with a fork. A spoonful of cold smoked salmon filling works beautifully.' },
  { name: 'Nicola', origin: 'Germany', english: 'Waxy salad potato', bag: 0, uses: 'Potato salad, soup, smashed potatoes', note: 'A tidy little all-rounder for dishes where the pieces matter. Boil until just tender, then gently flatten and crisp in a hot oven.' },
  { name: 'Van Gogh', origin: 'Netherlands', english: 'All-purpose to floury', bag: 1, uses: 'Hash, roasties, chips, casserole', note: 'The one to double-check. You can find Van Gogh in both yellow and red categories. Pick yellow for a pan of leftovers and red for fluffier roasties.' },
  { name: 'Lapin Puikula', origin: 'Finnish Lapland', english: 'Floury fingerling', bag: 2, uses: 'Mash, sweetened potato casserole', note: 'Long, narrow and liable to fall apart in the pot. Just what you want for silky mash. Puikula is the variety. The protected name Lapin Puikula ties it to Lapland.' },
]

export const dishes = [
  { label: 'Boiled', fi: 'Keitetyt perunat', bag: 1, picks: [1,4], tip: 'Choose similar sizes so they finish together. When a knife slips through the middle, drain and let them steam dry. Lovely with a knob of butter and chopped dill.' },
  { label: 'Creamy bake', fi: 'Kermaperunat', bag: 1, picks: [4], tip: 'Slice thinly and evenly, layer with garlic and cream and bake until a knife slides through the centre. Yellow gives you tender slices and a creamy sauce. For firmer layers, try green.' },
  { label: 'Beetroot salad', fi: 'Rosolli', bag: 0, picks: [3,0], tip: 'For the version with potatoes, cook and cool them before dicing. Add carrot, pickled cucumber and beetroot. Stir the beetroot in last unless you fancy the whole bowl pink.' },
  { label: 'Flatbread', fi: 'Perunarieska', bag: 2, picks: [5,2], tip: 'Got mash left? Mix cold mash with egg, a pinch of salt and enough barley flour for a soft dough. Pat into thin rounds, prick with a fork and bake in a hot oven until speckled brown.' },
  { label: 'Roast', fi: 'Paahdetut perunat', bag: 2, picks: [2,4], tip: 'Parboil, drain and give the pot a shake. Those scruffy edges go wonderfully crispy.' },
  { label: 'Mash', fi: 'Perunamuusi', bag: 2, picks: [5,2], tip: 'Drain well, let the steam escape and mash by hand with warm milk and butter. Leave the blender in the cupboard.' },
  { label: 'Hash', fi: 'Pyttipannu', bag: 1, picks: [4,1], tip: 'Dice yesterday’s cold boiled potatoes. Brown in a wide pan with onion and leftover sausage, then top with a fried egg.' },
  { label: 'Smash', fi: 'Lyttyperunat', bag: 0, picks: [3,0], tip: 'Boil small potatoes, press each one flat with a glass, then oil, salt and roast until the edges crunch.' },
  { label: 'Salmon soup', fi: 'Lohikeitto', bag: 0, picks: [0,3], tip: 'Cut even chunks and simmer in the broth until nearly tender before adding the salmon. Finish with dill.' },
  { label: 'Jackets', fi: 'Uuniperunat', bag: 2, picks: [2], tip: 'Look for a big baking potato. Rub with oil and salt and bake directly on the rack for a proper crisp skin.' },
  { label: 'Salad', fi: 'Perunasalaatti', bag: 0, picks: [3,0], tip: 'Slice once cool enough to handle. Toss with a mustard vinaigrette while still warm so the potatoes soak it up.' },
  { label: 'Chips', fi: 'Ranskalaiset', bag: 2, picks: [2,4], tip: 'Cut evenly, rinse, dry thoroughly and spread over a hot oiled tray. Give them space or you’ll steam your chips.' },
  { label: 'New potatoes', fi: 'Varhaisperunat', bag: 0, picks: [0], tip: 'For a firm bite try Siikli with dill, spring onion and salted butter. Early Timo is another summer favourite.' },
  { label: 'Christmas bake', fi: 'Imelletty perunalaatikko', bag: 2, picks: [5,4], tip: 'This Finnish Christmas casserole starts with floury potatoes. The traditional sweetness develops during a warm rest with flour, so allow a good stretch of time.' },
]

export const questions = [
  ['You want potato chunks in your lohikeitto. Which word?', ['Jauhoinen','Kiinteä','Perjantai'], 1, 'Kiinteä holds together in soup. Perjantai is Friday, which also goes well with soup.'],
  ['Which one is the red-skinned jacket potato?', ['Rosamunda','Siikli','Timo'], 0, 'Rosamunda is a floury favourite for baking whole.'],
  ['What does varhaisperuna tell you?', ['It’s organic','It’s from Lapland','It’s harvested early'], 2, 'An early potato. Bring on the butter and dill.'],
  ['You have cold potatoes, sausage and an egg. What’s for tea?', ['Lohikeitto','Pyttipannu','Perunasalaatti'], 1, 'Pyttipannu is a brilliant excuse to fry yesterday’s leftovers.'],
  ['Van Gogh says jauhoinen on the bag. What wins?', ['The bag','The variety','The portrait'], 0, 'The cooking type on this particular bag is your best clue.'],
] as const
