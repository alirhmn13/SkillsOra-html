const CATS = [
  {
    id: 'stitching',
    name: 'Stitching & Tailoring',
    icon: '🧵',
    bg: 'var(--tint-stitching)',
    intro: 'Suits, bridal wear, alterations and more, stitched by women near you.',
  },
  {
    id: 'baking',
    name: 'Baking & Cooking',
    icon: '🧁',
    bg: 'var(--tint-baking)',
    intro: 'Cakes, home-cooked meals and party orders from local home kitchens.',
  },
  {
    id: 'mehndi',
    name: 'Mehndi Art',
    icon: '🌿',
    bg: 'var(--tint-mehndi)',
    intro: 'Bridal and festive mehndi artists who can come to you.',
  },
  {
    id: 'freelance',
    name: 'Freelance & Digital',
    icon: '💻',
    bg: 'var(--tint-freelance)',
    intro: 'Design, writing, data entry and online skills, delivered remotely.',
  },
  {
    id: 'handmade',
    name: 'Handmade Items',
    icon: '👜',
    bg: 'var(--tint-handmade)',
    intro: 'Crochet, jewellery, decor and gifts made by hand.',
  },
  {
    id: 'calligraphy',
    name: 'Calligraphy & Art',
    icon: '🖋️',
    bg: 'var(--tint-calligraphy)',
    intro: 'Calligraphy, paintings and custom artwork.',
  },
  {
    id: 'maids',
    name: 'House Help',
    icon: '🏠',
    bg: 'var(--tint-maids)',
    intro: 'Verified house help for daily or part-time work.',
  },
]
const AREAS = [
  'DHA',
  'Gulberg',
  'Johar Town',
  'Model Town',
  'Bahria Town',
  'Wapda Town',
  'Iqbal Town',
  'Garden Town',
]
// Sellers are loaded from Supabase at startup (see loadVendors in app.js)
let VENDORS = []
