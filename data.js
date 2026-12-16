const CATS = [
  {
    id: 'stitching',
    name: 'Stitching & Tailoring',
    icon: '🧵',
    bg: 'var(--tint-stitching)',
    img: 'https://images.pexels.com/photos/3342364/pexels-photo-3342364.jpeg?auto=compress&cs=tinysrgb&w=600',
    intro: 'Suits, bridal wear, alterations and more, stitched by women near you.',
  },
  {
    id: 'baking',
    name: 'Baking & Cooking',
    icon: '🧁',
    bg: 'var(--tint-baking)',
    img: 'https://images.unsplash.com/photo-1623246123320-0d6636755796?auto=format&fit=crop&w=600&q=70',
    intro: 'Cakes, home-cooked meals and party orders from local home kitchens.',
  },
  {
    id: 'mehndi',
    name: 'Mehndi Art',
    icon: '🌿',
    bg: 'var(--tint-mehndi)',
    img: 'https://images.pexels.com/photos/5866707/pexels-photo-5866707.jpeg?auto=compress&cs=tinysrgb&w=600',
    intro: 'Bridal and festive mehndi artists who can come to you.',
  },
  {
    id: 'freelance',
    name: 'Freelance & Digital',
    icon: '💻',
    bg: 'var(--tint-freelance)',
    img: 'https://images.pexels.com/photos/5052875/pexels-photo-5052875.jpeg?auto=compress&cs=tinysrgb&w=600',
    intro: 'Design, writing, data entry and online skills, delivered remotely.',
  },
  {
    id: 'handmade',
    name: 'Handmade Items',
    icon: '👜',
    bg: 'var(--tint-handmade)',
    img: 'https://images.unsplash.com/photo-1782576417426-4ae01da20440?auto=format&fit=crop&w=600&q=70',
    intro: 'Crochet, jewellery, decor and gifts made by hand.',
  },
  {
    id: 'calligraphy',
    name: 'Calligraphy & Art',
    icon: '🖋️',
    bg: 'var(--tint-calligraphy)',
    img: 'https://images.pexels.com/photos/3826674/pexels-photo-3826674.jpeg?auto=compress&cs=tinysrgb&w=600',
    intro: 'Calligraphy, paintings and custom artwork.',
  },
  {
    id: 'maids',
    name: 'House Help',
    icon: '🏠',
    bg: 'var(--tint-maids)',
    img: 'https://images.unsplash.com/photo-1758273238415-01ec03d9ef27?auto=format&fit=crop&w=600&q=70',
    intro: 'Verified house help for daily or part-time work.',
  },
]
// A short, friendly description shown on each skill card on the front page: [English, Urdu]
// Keep each one to about one or two lines so the cards stay the same height.
const CAT_DESC = {
  stitching: [
    'Custom suits, bridal wear and alterations, stitched to your measurements.',
    'آپ کے ناپ کے مطابق سوٹ، دلہن کے جوڑے اور تبدیلیاں۔',
  ],
  baking: [
    'Fresh cakes, home-cooked meals and party orders from local home kitchens.',
    'تازہ کیک، گھر کا پکا کھانا اور پارٹی آرڈرز، مقامی گھریلو کچنز سے۔',
  ],
  mehndi: [
    'Bridal and festive mehndi artists who can come to you.',
    'دلہن اور تقریبات کی مہندی، فنکارائیں آپ کے گھر بھی آ سکتی ہیں۔',
  ],
  freelance: [
    'Design, writing, data entry and more, delivered online from home.',
    'ڈیزائن، تحریر، ڈیٹا انٹری اور دیگر آن لائن کام، گھر بیٹھے۔',
  ],
  handmade: [
    'Crochet, jewellery, decor and gifts, made by hand with care.',
    'کروشیا، زیورات، سجاوٹ اور تحائف، محبت سے ہاتھ کے بنے ہوئے۔',
  ],
  calligraphy: [
    'Calligraphy, paintings and custom artwork made to order.',
    'خطاطی، پینٹنگز اور آپ کی فرمائش پر بنے فن پارے۔',
  ],
  maids: [
    'Daily or part-time household help. Look for the verified badge.',
    'روزانہ یا جز وقتی گھریلو مدد۔ تصدیق شدہ کا نشان دیکھیں۔',
  ],
}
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
