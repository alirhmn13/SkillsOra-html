// ==========================================================
// TRANSLATIONS (English + Urdu)
// To add or fix a word, edit it here. Pages call t('key').
// Values can be plain text or a function when a number or name is inserted.
// ==========================================================

const I18N = {
  // ------------------------------------------------------
  // ENGLISH
  // ------------------------------------------------------
  en: {
    // Page, header, footer
    pageTitle: 'SkillsOra.pk - Skilled women of Lahore, one place',
    navBrowse: 'Browse skills',
    navLogin: 'Log in',
    joinSeller: 'Join as a seller',
    joinShort: 'Join',
    switchLang: 'Switch language',
    nightMode: 'Night mode',
    footerTagline: 'Empowering skills. Connecting dreams. Skilled women of Lahore, one place.',

    // Landing page
    heroTitle: 'Find trusted services near you',
    heroText:
      'Discover skilled professionals, explore their work, compare prices and connect with the right people.',
    anySkill: 'Any skill',
    anywhereLahore: 'Anywhere in Lahore',
    findServices: 'Find services',
    joinPrompt: 'Are you a skilled professional?',
    joinLink: 'Join SkillsOra →',
    servicesHeading: 'Services you can find on SkillsOra',
    topRated: 'Top-rated near you',
    step1Title: 'Search by skill and area',
    step1Text: 'Pick what you need and your neighbourhood so help is close.',
    step2Title: 'Check their work',
    step2Text: 'See portfolios, prices and reviews before you decide.',
    step3Title: 'Contact directly',
    step3Text: 'Call or WhatsApp her. No middle person, no commission.',
    ctaTitle: 'Have a skill? Start earning from home.',
    ctaText: 'Create your free profile in two minutes.',
    ctaButton: 'Create my profile',

    // Browse page and seller cards
    browseAll: 'Browse all skills',
    browseIntro: 'Filter by skill and area to find someone close to you.',
    filters: 'Filters',
    skill: 'Skill',
    area: 'Area',
    allSkills: 'All skills',
    allLahore: 'All of Lahore',
    maxPrice: 'Max price: Rs',
    verifiedOnly: 'Verified sellers only',
    noMatch: 'No sellers match yet. Try a different area or a higher price.',
    verifiedBadge: '✓ CNIC verified',
    sellersFound: (n) => `${n} seller${n !== 1 ? 's' : ''} found`,
    placeInLahore: (area) => `${area}, Lahore`,
    fromPrice: (price) => `from ${price}`,

    // Seller profile page
    about: 'About',
    services: 'Services',
    portfolio: 'Portfolio',
    reviews: 'Reviews',
    reviewsCount: (n) => `${n} reviews`,
    sampleReview: '"Beautiful work and delivered on time."',
    customerFrom: (area) => `Customer from ${area}`,
    startingFrom: 'Starting from',
    whatsapp: 'Message on WhatsApp',
    callHer: 'Call her',
    report: 'Report this profile',
    reportThanks: 'Thank you. This profile has been reported for review.',

    // Login and signup
    welcomeBack: 'Welcome back',
    email: 'Email',
    password: 'Password',
    newHere: 'New here?',
    createSeller: 'Create a seller profile',
    signupTitle: 'Create your seller profile',
    stepOf: (s) => `Step ${s} of 2`,
    fullName: 'Full name',
    phonePh: 'Phone (0300 1234567)',
    passwordPh: 'Password (6+ characters)',
    continue: 'Continue',
    yourAreaPh: 'Your area in Lahore',
    yourSkills: 'Your skills',
    back: 'Back',
    createProfile: 'Create profile',
    alreadySeller: 'Already a seller?',
    chooseSkill: 'Choose at least one skill.',

    // Seller dashboard
    tabOverview: 'Overview',
    tabEdit: 'Edit profile',
    tabServices: 'My services',
    tabPortfolio: 'Portfolio',
    tabReviews: 'Reviews',
    tabVerify: 'Get verified',
    profileViews: 'Profile views',
    contactClicks: 'Contact clicks',
    rating: 'Rating',
    completeness: 'Profile 70% complete. Add portfolio photos to reach more customers.',
    fieldName: 'Name',
    fieldArea: 'Area',
    fieldPhone: 'Phone / WhatsApp',
    aboutYou: 'About you',
    saveChanges: 'Save changes',
    saved: 'Changes saved.',
    remove: 'Remove',
    serviceNamePh: 'Service name',
    pricePh: 'Price',
    addService: 'Add service',
    portfolioDrop: '📸 Drag photos of your work here, or tap to upload.',
    portfolioNote: 'Photo upload connects when the backend is added.',
    verifySubmitted:
      '✓ Submitted. We will review your CNIC photos and add the badge if all is well.',
    verifyInfo:
      'Optional. Verified sellers get a badge and more trust from customers. Upload clear photos of both sides of your CNIC. Only our review team can see them, never customers.',
    cnicFront: 'CNIC front',
    cnicBack: 'CNIC back',
    submitVerify: 'Submit for verification',

    // Not found
    notFound: 'Page not found.',
    goHome: 'Go home',
  },

  // ------------------------------------------------------
  // URDU
  // ------------------------------------------------------
  ur: {
    // Page, header, footer
    pageTitle: 'SkillsOra.pk - لاہور کی ہنرمند خواتین، ایک ہی جگہ',
    navBrowse: 'ہنر تلاش کریں',
    navLogin: 'لاگ اِن',
    joinSeller: 'بطور ہنرمند شامل ہوں',
    joinShort: 'شامل ہوں',
    switchLang: 'زبان تبدیل کریں',
    nightMode: 'نائٹ موڈ',
    footerTagline: 'ہنر کو طاقت، خوابوں کو جوڑنا۔ لاہور کی ہنرمند خواتین، ایک ہی جگہ۔',

    // Landing page
    heroTitle: 'اپنے قریب قابلِ اعتماد خدمات تلاش کریں',
    heroText:
      'ہنرمند پیشہ ور افراد کو دریافت کریں، ان کا کام دیکھیں، قیمتوں کا موازنہ کریں اور صحیح لوگوں سے رابطہ کریں۔',
    anySkill: 'کوئی بھی ہنر',
    anywhereLahore: 'لاہور میں کہیں بھی',
    findServices: 'خدمات تلاش کریں',
    joinPrompt: 'کیا آپ ایک ہنرمند پیشہ ور ہیں؟',
    joinLink: 'SkillsOra میں شامل ہوں ←',
    servicesHeading: 'SkillsOra پر دستیاب خدمات',
    topRated: 'آپ کے قریب اعلیٰ ریٹنگ والی',
    step1Title: 'ہنر اور علاقے کے مطابق تلاش کریں',
    step1Text: 'اپنی ضرورت اور اپنا علاقہ منتخب کریں تاکہ مدد آپ کے قریب ہو۔',
    step2Title: 'ان کا کام دیکھیں',
    step2Text: 'فیصلے سے پہلے پورٹ فولیو، قیمتیں اور جائزے دیکھیں۔',
    step3Title: 'براہِ راست رابطہ کریں',
    step3Text: 'انہیں کال کریں یا واٹس ایپ کریں۔ نہ کوئی بیچ کا واسطہ، نہ کوئی کمیشن۔',
    ctaTitle: 'کیا آپ کے پاس کوئی ہنر ہے؟ گھر بیٹھے کمانا شروع کریں۔',
    ctaText: 'دو منٹ میں اپنا مفت پروفائل بنائیں۔',
    ctaButton: 'میرا پروفائل بنائیں',

    // Browse page and seller cards
    browseAll: 'تمام ہنر دیکھیں',
    browseIntro: 'ہنر اور علاقے کے مطابق فلٹر کریں اور اپنے قریب کسی کو تلاش کریں۔',
    filters: 'فلٹرز',
    skill: 'ہنر',
    area: 'علاقہ',
    allSkills: 'تمام ہنر',
    allLahore: 'پورا لاہور',
    maxPrice: 'زیادہ سے زیادہ قیمت (روپے):',
    verifiedOnly: 'صرف تصدیق شدہ ہنرمند خواتین',
    noMatch: 'ابھی کوئی مطابقت نہیں ملی۔ کوئی اور علاقہ یا زیادہ قیمت آزما کر دیکھیں۔',
    verifiedBadge: '✓ شناختی کارڈ سے تصدیق شدہ',
    sellersFound: (n) => (n === 1 ? '1 ہنرمند خاتون ملی' : `${n} ہنرمند خواتین ملیں`),
    placeInLahore: (area) => `${area}، لاہور`,
    fromPrice: (price) => `${price} سے`,

    // Seller profile page
    about: 'تعارف',
    services: 'خدمات',
    portfolio: 'پورٹ فولیو',
    reviews: 'جائزے',
    reviewsCount: (n) => `${n} جائزے`,
    sampleReview: '"خوبصورت کام اور وقت پر ڈیلیور کیا۔"',
    customerFrom: (area) => `${area} سے گاہک`,
    startingFrom: 'ابتدائی قیمت',
    whatsapp: 'واٹس ایپ پر پیغام بھیجیں',
    callHer: 'کال کریں',
    report: 'اس پروفائل کی رپورٹ کریں',
    reportThanks: 'شکریہ۔ اس پروفائل کو جانچ کے لیے رپورٹ کر دیا گیا ہے۔',

    // Login and signup
    welcomeBack: 'خوش آمدید',
    email: 'ای میل',
    password: 'پاس ورڈ',
    newHere: 'نئے ہیں؟',
    createSeller: 'ہنرمند پروفائل بنائیں',
    signupTitle: 'اپنا ہنرمند پروفائل بنائیں',
    stepOf: (s) => `مرحلہ ${s} از 2`,
    fullName: 'پورا نام',
    phonePh: 'فون (0300 1234567)',
    passwordPh: 'پاس ورڈ (کم از کم 6 حروف)',
    continue: 'آگے بڑھیں',
    yourAreaPh: 'لاہور میں آپ کا علاقہ',
    yourSkills: 'آپ کے ہنر',
    back: 'واپس',
    createProfile: 'پروفائل بنائیں',
    alreadySeller: 'پہلے سے رجسٹرڈ ہیں؟',
    chooseSkill: 'کم از کم ایک ہنر منتخب کریں۔',

    // Seller dashboard
    tabOverview: 'خلاصہ',
    tabEdit: 'پروفائل میں ترمیم',
    tabServices: 'میری خدمات',
    tabPortfolio: 'پورٹ فولیو',
    tabReviews: 'جائزے',
    tabVerify: 'تصدیق کروائیں',
    profileViews: 'پروفائل ویوز',
    contactClicks: 'رابطے کے کلکس',
    rating: 'ریٹنگ',
    completeness:
      'آپ کا پروفائل 70٪ مکمل ہے۔ مزید گاہکوں تک پہنچنے کے لیے اپنے کام کی تصاویر شامل کریں۔',
    fieldName: 'نام',
    fieldArea: 'علاقہ',
    fieldPhone: 'فون / واٹس ایپ',
    aboutYou: 'اپنے بارے میں',
    saveChanges: 'تبدیلیاں محفوظ کریں',
    saved: 'تبدیلیاں محفوظ ہو گئیں۔',
    remove: 'ہٹائیں',
    serviceNamePh: 'خدمت کا نام',
    pricePh: 'قیمت',
    addService: 'خدمت شامل کریں',
    portfolioDrop: '📸 اپنے کام کی تصاویر یہاں گھسیٹیں، یا اپ لوڈ کرنے کے لیے ٹیپ کریں۔',
    portfolioNote: 'بیک اینڈ شامل ہونے پر فوٹو اپ لوڈ کام کرے گا۔',
    verifySubmitted:
      '✓ جمع ہو گیا۔ ہم آپ کے شناختی کارڈ کی تصاویر کا جائزہ لیں گے اور سب ٹھیک ہوا تو بیج لگا دیں گے۔',
    verifyInfo:
      'اختیاری۔ تصدیق شدہ ہنرمند خواتین کو بیج ملتا ہے اور گاہکوں کا اعتماد بڑھتا ہے۔ اپنے شناختی کارڈ کے دونوں طرف کی صاف تصاویر اپ لوڈ کریں۔ انہیں صرف ہماری جائزہ ٹیم دیکھ سکتی ہے، گاہک کبھی نہیں۔',
    cnicFront: 'شناختی کارڈ (سامنے)',
    cnicBack: 'شناختی کارڈ (پیچھے)',
    submitVerify: 'تصدیق کے لیے جمع کروائیں',

    // Not found
    notFound: 'صفحہ نہیں ملا۔',
    goHome: 'ہوم پر جائیں',
  },
}

// Urdu names for the fixed lists in data.js (categories and Lahore areas).
// English names stay in data.js. Seller-typed text is never translated.
const UR_CATS = {
  stitching: {
    name: 'سلائی اور ٹیلرنگ',
    intro: 'سوٹ، دلہن کے جوڑے، تبدیلیاں اور بہت کچھ، آپ کے قریب کی خواتین کی سلائی میں۔',
  },
  baking: {
    name: 'بیکنگ اور کھانا پکانا',
    intro: 'کیک، گھر کا پکا کھانا اور پارٹی آرڈرز، مقامی گھریلو کچنز سے۔',
  },
  mehndi: {
    name: 'مہندی آرٹ',
    intro: 'دلہن اور تقریبات کی مہندی کی فنکارائیں جو آپ کے پاس آ سکتی ہیں۔',
  },
  freelance: {
    name: 'فری لانس اور ڈیجیٹل',
    intro: 'ڈیزائن، تحریر، ڈیٹا انٹری اور آن لائن ہنر، گھر بیٹھے ڈیلیور۔',
  },
  handmade: {
    name: 'ہاتھ سے بنی چیزیں',
    intro: 'کروشیا، زیورات، سجاوٹ اور تحائف، ہاتھ سے بنے ہوئے۔',
  },
  calligraphy: {
    name: 'خطاطی اور آرٹ',
    intro: 'خطاطی، پینٹنگز اور حسبِ ضرورت فن پارے۔',
  },
  maids: {
    name: 'گھریلو مدد',
    intro: 'روزانہ یا جز وقتی کام کے لیے تصدیق شدہ گھریلو مدد۔',
  },
}

const UR_AREAS = {
  DHA: 'ڈی ایچ اے',
  Gulberg: 'گلبرگ',
  'Johar Town': 'جوہر ٹاؤن',
  'Model Town': 'ماڈل ٹاؤن',
  'Bahria Town': 'بحریہ ٹاؤن',
  'Wapda Town': 'واپڈا ٹاؤن',
  'Iqbal Town': 'اقبال ٹاؤن',
  'Garden Town': 'گارڈن ٹاؤن',
}

// ==========================================================
// HELPERS used by every page
// ==========================================================

// Current language, read from <html lang="..."> (set by the switch and saved)
const getLang = () => (document.documentElement.lang === 'ur' ? 'ur' : 'en')
const isUrdu = () => getLang() === 'ur'

// t('key') returns the text in the current language.
// Extra arguments are passed to function-style entries: t('stepOf', 2)
function t(key, ...args) {
  const value = I18N[getLang()][key] ?? I18N.en[key] ?? key
  return typeof value === 'function' ? value(...args) : value
}

// Category and area names in the current language
const catName = (c) => (isUrdu() ? UR_CATS[c.id].name : c.name)
const catIntro = (c) => (isUrdu() ? UR_CATS[c.id].intro : c.intro)
const areaName = (a) => (isUrdu() ? UR_AREAS[a] || a : a)

// Prices: "Rs 1,500" in English, "1,500 روپے" in Urdu
const fmt = (n) => Number(n).toLocaleString('en-US')
const rs = (n) => (isUrdu() ? `${fmt(n)} روپے` : `Rs ${fmt(n)}`)
