import languageIndex from '../data/editions/language-index.json'
import citylifeIndex from '../data/editions/citylife-index.json'
import parksIndex from '../data/editions/parks-index.json'
import worklifeIndex from '../data/editions/worklife-index.json'
import travelIndex from '../data/editions/travel-index.json'
import familiesIndex from '../data/editions/families-index.json'
import careIndex from '../data/editions/care-index.json'
import permitsIndex from '../data/editions/permits-index.json'
import consumersIndex from '../data/editions/consumers-index.json'
import homesIndex from '../data/editions/homes-index.json'
import everydaylifeIndex from '../data/editions/everydaylife-index.json'
import practicalIndex from '../data/editions/practical-index.json'
import ykiIndex from '../data/editions/yki-index.json'
export type ArticleImage = { src: string; alt: string; credit?: string; creditUrl?: string }

export const articleImages: Record<string, ArticleImage> = {
  ...languageIndex.images,
  ...citylifeIndex.images,
  ...parksIndex.images,
  ...worklifeIndex.images,
  ...travelIndex.images,
  ...familiesIndex.images,
  ...careIndex.images,
  ...permitsIndex.images,
  ...consumersIndex.images,
  ...homesIndex.images,
  ...everydaylifeIndex.images,
  ...practicalIndex.images,
  ...ykiIndex.images,
  'guide-moving-to-finland-relocation-services': {
    src: '/images/heroes/moving-relocation.webp', alt: '',
  },
  'english-speaking-accountants-finland': {
    src: '/images/heroes/work-money-financial-planning.webp', alt: 'Reviewing a report beside a laptop and a cup of coffee',
  },
  'guide-moving-to-finland-international-movers': {
    src: '/images/heroes/housing-running-home.jpg', alt: 'Two people checking a tablet among packed moving boxes',
  },
  'guide-housing-furnished-apartments-in-finland': {
    src: '/images/heroes/housing-helsinki-apartments.webp', alt: 'A Helsinki apartment building with glazed balconies and a green courtyard',
  },
  'fishing-licence-finland': {
    src: '/images/heroes/fishing-licence-finland.avif',
    alt: 'A fishing rod held above a calm lake beneath a cloudy sky',
    credit: 'Yellowj / Unlimphotos',
    creditUrl: 'https://unlimphotos.com/27934952/fishing-on-the-lake.html',
  },
}
