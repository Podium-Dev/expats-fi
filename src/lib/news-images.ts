type NewsImage = {
  src: string
  alt: string
}

const newsImages: Record<string, NewsImage> = {
  'finland-rent-1000-euros-five-cities': {
    src: '/images/heroes/housing-helsinki-apartments.webp',
    alt: 'Apartment buildings in Helsinki',
  },
  'kela-christmas-payment-dates-2026': {
    src: '/images/news/kela-benefit-index-changes-2027.webp',
    alt: 'Household paperwork, a calculator and euro coins on a kitchen table',
  },
  'hsl-christmas-new-year-transport-2026': {
    src: '/images/news/helsinki-airport-trains-autumn-2026.webp',
    alt: 'A traveller with a backpack waiting beside a train',
  },
  'finland-tax-card-december-deadline-2026': {
    src: '/images/heroes/work-money-financial-planning.webp',
    alt: 'Planning household finances in Finland',
  },
  'helsinki-school-enrolment-grades-1-7-january-2027': {
    src: '/images/heroes/family-schooling-supplies.jpg',
    alt: 'School supplies for the new school year',
  },
  'finland-72-hour-home-preparedness-checklist': {
    src: '/images/heroes/food-supermarket-cart.webp',
    alt: 'Illustration of everyday groceries for a household shopping trip',
  },
  'finland-student-residence-permit-social-assistance-december-2026': {
    src: '/images/heroes/study-fees-budget.avif',
    alt: 'Illustration for planning the cost of studying in Finland',
  },
  'kela-child-home-care-allowance-2027': {
    src: '/images/heroes/family-benefits-budget.jpg',
    alt: 'Illustration for a guide to planning family finances in Finland',
  },
  'finland-public-healthcare-fees-cap-2027': {
    src: '/images/news/kela-benefit-index-changes-2027.webp',
    alt: 'Household paperwork, a calculator and euro coins arranged on a kitchen table',
  },
  'helsinki-family-weekend-november-27-29-2026': {
    src: '/images/family-kids/annantalo-art-workshop.webp',
    alt: 'Illustrative image of a children’s art workshop',
  },
  'finland-fi-alert-phone-warning-test-2026': {
    src: '/images/news/finland-fi-alert-phone-warning-test-2026.webp',
    alt: 'An official emergency warning displayed on a phone beside a Helsinki tram street',
  },
  'hsl-distance-based-fare-pilot-2026': {
    src: '/images/news/hsl-distance-based-fare-pilot-2026.webp',
    alt: 'A passenger checking a journey fare on her phone at a Helsinki tram stop',
  },
  'eu-social-security-rules-2028-finland': {
    src: '/images/news/eu-social-security-rules-2028-finland.webp',
    alt: 'A cross-border worker organising European social-security documents at home',
  },
  'finland-skills-matching-labour-market-2026': {
    src: '/images/news/finland-skills-matching-labour-market-2026.webp',
    alt: 'An editorial illustration of international professionals connecting their skills with jobs across Finland',
  },
  'finland-russian-short-term-work-entry-2026': {
    src: '/images/news/finland-russian-short-term-work-entry-2026.webp',
    alt: 'An editorial illustration of a traveller with luggage approaching a Finnish border checkpoint',
  },
  'hsl-contactless-fare-cap-november-2026': {
    src: '/images/news/hsl-contactless-fare-cap-november-2026.webp',
    alt: 'A passenger holding a contactless bank card over a payment terminal',
  },
  'kela-therapy-decisions-2027': {
    src: '/images/news/kela-therapy-decisions-2027.webp',
    alt: 'A man reading an important letter at his kitchen table',
  },
  'finland-unemployment-september-2026': {
    src: '/images/news/finland-unemployment-september-2026.webp',
    alt: 'A laptop with job listings and a CV arranged on a quiet home-office desk',
  },
  'kela-benefit-index-changes-2027': {
    src: '/images/news/kela-benefit-index-changes-2027.webp',
    alt: 'Household paperwork, a calculator and euro coins arranged on a kitchen table',
  },
  'kela-two-benefits-income-rules-2026': {
    src: '/images/news/kela-two-benefits-income-rules-2026.webp',
    alt: 'Two adults calmly reviewing benefit paperwork beside a laptop at home',
  },
  'finland-work-burnout-2026': {
    src: '/images/news/finland-work-burnout-2026.webp',
    alt: 'An office worker taking a quiet pause at her desk in a busy Helsinki workplace',
  },
  'helsinki-autumn-break-family-guide-2026': {
    src: '/images/news/helsinki-autumn-break-family-guide-2026.webp',
    alt: 'Children and parents making autumn crafts together in a bright activity space',
  },
  'free-days-helsinki-october-november-2026': {
    src: '/images/news/free-days-helsinki-october-november-2026.webp',
    alt: 'Helsinki Central Station with a bright Expats.fi guide to upcoming free days',
  },
  'coastal-line-trains-september-2026': {
    src: '/images/news/coastal-line-trains-september-2026.png',
    alt: 'Passengers changing between a commuter train and replacement bus at a Helsinki-area station',
  },
  'helsinki-autumn-vaccinations-2026': {
    src: '/images/news/helsinki-autumn-vaccinations-2026.png',
    alt: 'A healthcare professional preparing an adult patient for a seasonal vaccination',
  },
  'finland-international-student-family-reunion-proposal-2026': {
    src: '/images/news/finland-international-student-family-reunion-proposal-2026.jpg',
    alt: 'A student saying goodbye to her parents at an airport before travelling abroad',
  },
  'kela-social-assistance-housing-limits-2027': {
    src: '/images/news/kela-social-assistance-housing-limits-2027.jpg',
    alt: 'A model home, apartment keys, euro notes and a calculator',
  },
  'finland-pisa-2025-immigrant-background-gap': {
    src: '/images/news/finland-pisa-2025-immigrant-background-gap.webp',
    alt: 'A diverse group of teenagers working together on a science task in a Nordic classroom',
  },
  'helsinki-social-services-mykanta-september-2026': {
    src: '/images/news/helsinki-social-services-mykanta-september-2026.jpg',
    alt: 'A person using a laptop with documents open beside them',
  },
  'kesaranta-open-house-september-2026': {
    src: '/images/news/kesaranta-open-house-september-2026.jpg',
    alt: 'The Finnish flag flying above the Helsinki waterfront',
  },
  'finland-driving-licence-rules-october-2026': {
    src: '/images/news/finland-driving-licence-rules-october-2026.webp',
    alt: 'An adult learner driver taking a calm lesson on a Helsinki-area street',
  },
  'finland-foreign-language-residents-kela-benefits-2026': {
    src: '/images/news/finland-foreign-language-residents-kela-benefits-2026-v2.webp',
    alt: 'Two people calmly reviewing paperwork beside a laptop at home',
  },
  'helsinki-international-grocery-store-boom-2026': {
    src: '/images/news/helsinki-international-grocery-store-boom-2026.webp',
    alt: 'Rows of colourful spices in an international food shop',
  },
  'deepfake-images-finland-what-to-do-2026': {
    src: '/images/news/deepfake-images-finland-what-to-do-2026.webp',
    alt: 'A worried woman looking at her phone late at night',
  },
  'english-language-upper-secondary-finland-2026': {
    src: '/images/news/english-language-upper-secondary-finland-2026.webp',
    alt: 'A group of international students working together around a laptop',
  },
  'helsinki-tram-routes-change-31-august-2026': {
    src: '/images/news/helsinki-tram-routes-change-31-august-2026.webp',
    alt: 'A green and yellow Helsinki tram travelling through the city centre',
  },
  'finland-economy-wages-jobs-august-2026': {
    src: '/images/news/finland-economy-wages-jobs-august-2026.webp',
    alt: 'A woman checking an empty purse beside household bills and a calculator',
  },
  'helsinki-design-week-2026-useful-guide': {
    src: '/images/news/helsinki-design-week-2026-useful-guide.webp',
    alt: 'Two designers working together in a bright creative studio',
  },
  'job-applicant-profile-mandatory-september-2026': {
    src: '/images/news/job-applicant-profile-mandatory-september-2026.webp',
    alt: 'A résumé, laptop and magnifying glass arranged on a blue desk',
  },
  'helsinki-population-700000-new-arrivals': {
    src: '/images/news/helsinki-population-700000-new-arrivals.webp',
    alt: 'People, traffic and ferries moving through Helsinki beside the harbour',
  },
  'finland-job-vacancies-small-rise-2026': {
    src: '/images/news/finland-job-vacancies-small-rise-2026.webp',
    alt: 'Two colleagues talking across a desk in a modern office',
  },
  'helsinki-airport-trains-autumn-2026': {
    src: '/images/news/helsinki-airport-trains-autumn-2026.webp',
    alt: 'A traveller with a backpack waiting beside a train',
  },
  'siberian-wildfire-smoke-finland-air-quality': {
    src: '/images/news/siberian-wildfire-smoke-finland-air-quality.webp',
    alt: 'Smoke and haze drifting across a dark forest',
  },
  'aalto-works-unesco-finland-guide': {
    src: '/images/news/aalto-works-unesco-finland-guide.webp',
    alt: 'Alvar Aalto’s red-brick House of Culture in Helsinki',
  },
  'finland-official-mail-digital-inboxes-2026': {
    src: '/images/news/finland-official-mail-digital-inboxes-2026.webp',
    alt: 'A person checking new inbox notifications on a smartphone',
  },
  'helsinki-archipelago-action-plan-2026': {
    src: '/images/news/helsinki-archipelago-action-plan-2026.webp',
    alt: 'A small rocky island and boat in the Helsinki archipelago',
  },
}

const fallbackImage: NewsImage = {
  src: '/images/heroes/news-phone-coffee.webp',
  alt: 'A person catching up on the news over coffee',
}

export function getNewsImage(slug: string): NewsImage {
  return newsImages[slug] ?? fallbackImage
}
