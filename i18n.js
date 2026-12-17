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
    tagline: 'Skills for women',
    navBrowse: 'Browse skills',
    navLogin: 'Log in',
    navDashboard: 'My dashboard',
    joinSeller: 'Sign up',
    joinShort: 'Sign up',
    switchLang: 'Switch language',
    nightMode: 'Night mode',
    footerTagline: 'Empowering skills. Connecting dreams. Skilled women of Lahore, one place.',

    // Landing page
    heroTitle: 'Your skill. Our platform.<br/>Endless opportunities.',
    heroText:
      'Find trusted women in your part of Lahore for stitching, baking, mehndi and more. Contact them directly, with no middle person.',
    anySkill: 'Any skill',
    anywhereLahore: 'Anywhere in Lahore',
    search: 'Search',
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
    completeness: (n) =>
      n === 100
        ? 'Your profile is complete.'
        : `Profile ${n}% complete. Add your photo, bio, services and portfolio photos to reach more customers.`,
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
    portfolioDrop: 'Add photos of your work',
    portfolioNote:
      'Up to 6 photos. Clear, well-lit photos of your finished work help customers trust you. They are resized automatically.',
    verifySubmitted:
      '✓ Submitted. We will review your CNIC photos and add the badge if all is well.',
    verifyInfo:
      'Optional. Verified sellers get a badge and more trust from customers. Upload clear photos of both sides of your CNIC. Only our review team can see them, never customers.',
    cnicFront: 'CNIC front',
    cnicBack: 'CNIC back',
    submitVerify: 'Submit for verification',

    // Backend messages
    newSeller: 'New',
    noSellersYet: 'No sellers yet. Be the first to join!',
    loading: 'Loading...',
    loadError: 'Could not load. Please refresh and try again.',
    loginError: 'Wrong email or password.',
    confirmFirst: 'Please confirm your email first. Check your inbox for our message.',
    logout: 'Log out',
    emailTaken: 'This email is already registered. Try logging in.',
    signupError: 'Could not create your profile. Please try again.',
    badPhone: 'Enter a valid Pakistani mobile number, like 0300 1234567.',
    checkEmail: 'Check your email',
    checkEmailText: 'We sent you a link. Tap it to confirm your email, then log in.',
    leaveReview: 'Leave a review',
    yourNamePh: 'Your name (optional)',
    commentPh: 'Write your review',
    submitReview: 'Post review',
    reviewThanks: 'Thank you for your review!',
    reviewError: 'Could not post your review. Please try again in a while.',
    anonymous: 'Anonymous customer',
    noReviews: 'No reviews yet.',
    saveError: 'Could not save. Please try again.',
    uploadError: 'Upload failed. Please try again with a different photo.',
    uploading: 'Uploading...',
    verifyApproved: '✓ You are verified. Your profile shows the CNIC verified badge.',
    verifyRejected: 'We could not verify your last submission. Please upload clearer photos and try again.',

    // Forgot / reset password
    forgot: 'Forgot password?',
    forgotTitle: 'Reset your password',
    forgotText: 'Enter your email and we will send you a link to choose a new password.',
    sendLink: 'Send reset link',
    resetSent: 'If this email is registered, a reset link is on its way. Check your inbox and spam folder.',
    resetError: 'Could not complete this. Please try again in a while.',
    resetTitle: 'Choose a new password',
    newPasswordPh: 'New password (6+ characters)',
    confirmPasswordPh: 'Repeat new password',
    savePassword: 'Save new password',
    passwordMismatch: 'The two passwords do not match.',
    resetExpired: 'This reset link has expired or was opened in a different browser. Please request a new one.',
    resetDone: 'Password changed. You are now logged in.',

    // Skill cards on the front page
    sellersCount: (n) => `${n} seller${n !== 1 ? 's' : ''}`,
    viewSkill: 'See sellers',

    // Profile photo and portfolio
    profilePhoto: 'Profile photo',
    profilePhotoHelp:
      'Add a clear photo of yourself. It shows next to your name, and we crop it to a circle automatically.',
    addPhoto: 'Add photo',
    changePhoto: 'Change photo',
    removePhoto: 'Remove photo',
    removePhotoAsk: 'Remove this photo?',
    photoError: 'Could not save your photo. Please try a different photo.',
    photosCount: (n, max) => `${n} of ${max} photos added`,
    portfolioFull: 'You have added the maximum number of photos. Remove one to add another.',
    portfolioDropHint: 'Tap to choose photos, or drag and drop them here.',
    uploadingN: (i, n) => `Uploading photo ${i} of ${n}...`,
    viewPhoto: 'View photo',
    close: 'Close',
    showPassword: 'Show password',
    hidePassword: 'Hide password',

    // Delete account
    tabAccount: 'Account',
    deleteWarn: 'Deleting your account permanently removes your profile, services, photos and reviews from SkillsOra. This cannot be undone.',
    deleteConfirm: 'I understand this is permanent.',
    deleteButton: 'Delete my account',
    wrongPassword: 'Wrong password.',
    deleteError: 'Could not delete your account. Please try again.',
    deleteDone: 'Your account has been deleted.',

    // Customer accounts and reviews
    haveAccount: 'Already have an account?',
    contactLocked: 'Log in or create a free customer account to see how to contact her.',
    contactError: 'Could not load contact details. Please try again.',
    loginToReview: 'Log in or create a free customer account to leave a review.',
    createCustomer: 'Create a customer account',
    newCustomer: 'Just want to leave reviews?',
    createAccount: 'Create account',
    customerJoinTitle: 'Create a customer account',
    customerJoinText: 'Free. You only need an account to leave reviews. Browsing never needs one.',
    editReview: 'Your review',
    updateReview: 'Update review',
    deleteReview: 'Delete my review',
    deleteReviewAsk: 'Delete your review?',
    hideMyName: 'Post without my name',
    nameShownNote: 'Your name is shown with your review unless you tick the box. One review per seller; you can edit it later.',
    accountHello: (n) => `Hello, ${n}`,
    accountText: 'You can leave reviews on seller profiles.',
    deleteWarnCustomer: 'Deleting your account permanently removes your account and the reviews you wrote. This cannot be undone.',

    // Sign-up choice page
    signupChoiceTitle: 'Join SkillsOra',
    signupChoiceText: 'How would you like to use SkillsOra?',
    chooseSellerTitle: 'I have a skill and want to sell it',
    chooseSellerText: 'Create a free seller profile and start earning from home.',
    chooseCustomerTitle: 'I’m a customer',
    chooseCustomerText: 'Create an account to leave reviews. Browsing never needs one.',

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
    tagline: 'خواتین کے لیے ہنر',
    navBrowse: 'ہنر تلاش کریں',
    navLogin: 'لاگ اِن',
    navDashboard: 'میرا ڈیش بورڈ',
    joinSeller: 'سائن اپ',
    joinShort: 'سائن اپ',
    switchLang: 'زبان تبدیل کریں',
    nightMode: 'نائٹ موڈ',
    footerTagline: 'ہنر کو طاقت، خوابوں کو جوڑنا۔ لاہور کی ہنرمند خواتین، ایک ہی جگہ۔',

    // Landing page
    heroTitle: 'آپ کا ہنر، ہمارا پلیٹ فارم،<br/>لامحدود مواقع۔',
    heroText:
      'لاہور میں اپنے علاقے کی قابلِ اعتماد خواتین سے سلائی، بیکنگ، مہندی اور بہت کچھ کروائیں۔ ان سے براہِ راست رابطہ کریں، بیچ میں کوئی واسطہ نہیں۔',
    anySkill: 'کوئی بھی ہنر',
    anywhereLahore: 'لاہور میں کہیں بھی',
    search: 'تلاش کریں',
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
    completeness: (n) =>
      n === 100
        ? 'آپ کا پروفائل مکمل ہے۔'
        : `آپ کا پروفائل ${n}٪ مکمل ہے۔ مزید گاہکوں تک پہنچنے کے لیے اپنی تصویر، تعارف، خدمات اور اپنے کام کی تصاویر شامل کریں۔`,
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
    portfolioDrop: 'اپنے کام کی تصاویر شامل کریں',
    portfolioNote:
      'زیادہ سے زیادہ 6 تصاویر۔ اپنے مکمل کام کی صاف، روشن تصاویر گاہکوں کا اعتماد بڑھاتی ہیں۔ وہ خود بخود چھوٹی کر دی جاتی ہیں۔',
    verifySubmitted:
      '✓ جمع ہو گیا۔ ہم آپ کے شناختی کارڈ کی تصاویر کا جائزہ لیں گے اور سب ٹھیک ہوا تو بیج لگا دیں گے۔',
    verifyInfo:
      'اختیاری۔ تصدیق شدہ ہنرمند خواتین کو بیج ملتا ہے اور گاہکوں کا اعتماد بڑھتا ہے۔ اپنے شناختی کارڈ کے دونوں طرف کی صاف تصاویر اپ لوڈ کریں۔ انہیں صرف ہماری جائزہ ٹیم دیکھ سکتی ہے، گاہک کبھی نہیں۔',
    cnicFront: 'شناختی کارڈ (سامنے)',
    cnicBack: 'شناختی کارڈ (پیچھے)',
    submitVerify: 'تصدیق کے لیے جمع کروائیں',

    // Backend messages
    newSeller: 'نئی',
    noSellersYet: 'ابھی کوئی ہنرمند خاتون نہیں۔ سب سے پہلے شامل ہوں!',
    loading: 'لوڈ ہو رہا ہے...',
    loadError: 'لوڈ نہیں ہو سکا۔ براہِ کرم صفحہ ریفریش کر کے دوبارہ کوشش کریں۔',
    loginError: 'ای میل یا پاس ورڈ غلط ہے۔',
    confirmFirst: 'پہلے اپنی ای میل کی تصدیق کریں۔ اپنے ان باکس میں ہمارا پیغام دیکھیں۔',
    logout: 'لاگ آؤٹ',
    emailTaken: 'یہ ای میل پہلے سے رجسٹرڈ ہے۔ لاگ اِن کر کے دیکھیں۔',
    signupError: 'آپ کا پروفائل نہیں بن سکا۔ براہِ کرم دوبارہ کوشش کریں۔',
    badPhone: 'درست پاکستانی موبائل نمبر لکھیں، جیسے 0300 1234567۔',
    checkEmail: 'اپنی ای میل دیکھیں',
    checkEmailText: 'ہم نے آپ کو ایک لنک بھیجا ہے۔ ای میل کی تصدیق کے لیے اس پر ٹیپ کریں، پھر لاگ اِن کریں۔',
    leaveReview: 'جائزہ لکھیں',
    yourNamePh: 'آپ کا نام (اختیاری)',
    commentPh: 'اپنا جائزہ لکھیں',
    submitReview: 'جائزہ بھیجیں',
    reviewThanks: 'آپ کے جائزے کا شکریہ!',
    reviewError: 'آپ کا جائزہ نہیں بھیجا جا سکا۔ تھوڑی دیر بعد دوبارہ کوشش کریں۔',
    anonymous: 'گمنام گاہک',
    noReviews: 'ابھی کوئی جائزہ نہیں۔',
    saveError: 'محفوظ نہیں ہو سکا۔ براہِ کرم دوبارہ کوشش کریں۔',
    uploadError: 'اپ لوڈ نہیں ہو سکا۔ کوئی اور تصویر آزما کر دیکھیں۔',
    uploading: 'اپ لوڈ ہو رہا ہے...',
    verifyApproved: '✓ آپ تصدیق شدہ ہیں۔ آپ کے پروفائل پر شناختی کارڈ سے تصدیق کا بیج نظر آتا ہے۔',
    verifyRejected: 'ہم آپ کی پچھلی جمع کروائی گئی تصاویر کی تصدیق نہیں کر سکے۔ براہِ کرم زیادہ صاف تصاویر اپ لوڈ کریں۔',

    // Forgot / reset password
    forgot: 'پاس ورڈ بھول گئے؟',
    forgotTitle: 'اپنا پاس ورڈ ری سیٹ کریں',
    forgotText: 'اپنی ای میل لکھیں، ہم آپ کو نیا پاس ورڈ بنانے کا لنک بھیجیں گے۔',
    sendLink: 'ری سیٹ لنک بھیجیں',
    resetSent: 'اگر یہ ای میل رجسٹرڈ ہے تو ری سیٹ لنک بھیج دیا گیا ہے۔ اپنا ان باکس اور اسپام فولڈر دیکھیں۔',
    resetError: 'یہ کام مکمل نہیں ہو سکا۔ تھوڑی دیر بعد دوبارہ کوشش کریں۔',
    resetTitle: 'نیا پاس ورڈ منتخب کریں',
    newPasswordPh: 'نیا پاس ورڈ (کم از کم 6 حروف)',
    confirmPasswordPh: 'نیا پاس ورڈ دوبارہ لکھیں',
    savePassword: 'نیا پاس ورڈ محفوظ کریں',
    passwordMismatch: 'دونوں پاس ورڈ ایک جیسے نہیں ہیں۔',
    resetExpired: 'یہ ری سیٹ لنک ختم ہو چکا ہے یا کسی دوسرے براؤزر میں کھولا گیا تھا۔ براہِ کرم نیا لنک منگوائیں۔',
    resetDone: 'پاس ورڈ تبدیل ہو گیا۔ آپ لاگ اِن ہیں۔',

    // Skill cards on the front page
    sellersCount: (n) => (n === 1 ? '1 ہنرمند خاتون' : `${n} ہنرمند خواتین`),
    viewSkill: 'ہنرمند خواتین دیکھیں',

    // Profile photo and portfolio
    profilePhoto: 'پروفائل کی تصویر',
    profilePhotoHelp:
      'اپنی ایک صاف تصویر لگائیں۔ یہ آپ کے نام کے ساتھ نظر آئے گی اور خود بخود گول کر دی جائے گی۔',
    addPhoto: 'تصویر لگائیں',
    changePhoto: 'تصویر تبدیل کریں',
    removePhoto: 'تصویر ہٹائیں',
    removePhotoAsk: 'کیا یہ تصویر ہٹا دیں؟',
    photoError: 'آپ کی تصویر محفوظ نہیں ہو سکی۔ کوئی اور تصویر آزما کر دیکھیں۔',
    photosCount: (n, max) => `${max} میں سے ${n} تصاویر شامل`,
    portfolioFull: 'آپ زیادہ سے زیادہ تصاویر شامل کر چکی ہیں۔ نئی تصویر کے لیے کوئی ایک ہٹا دیں۔',
    portfolioDropHint: 'تصاویر چننے کے لیے ٹیپ کریں، یا انہیں یہاں کھینچ کر چھوڑ دیں۔',
    uploadingN: (i, n) => `${n} میں سے ${i} تصویر اپ لوڈ ہو رہی ہے...`,
    viewPhoto: 'تصویر دیکھیں',
    close: 'بند کریں',
    showPassword: 'پاس ورڈ دکھائیں',
    hidePassword: 'پاس ورڈ چھپائیں',

    // Delete account
    tabAccount: 'اکاؤنٹ',
    deleteWarn: 'اکاؤنٹ ڈیلیٹ کرنے سے آپ کا پروفائل، خدمات، تصاویر اور جائزے SkillsOra سے ہمیشہ کے لیے ہٹ جائیں گے۔ اسے واپس نہیں کیا جا سکتا۔',
    deleteConfirm: 'میں سمجھتی ہوں کہ یہ ہمیشہ کے لیے ہے۔',
    deleteButton: 'میرا اکاؤنٹ ڈیلیٹ کریں',
    wrongPassword: 'پاس ورڈ غلط ہے۔',
    deleteError: 'آپ کا اکاؤنٹ ڈیلیٹ نہیں ہو سکا۔ براہِ کرم دوبارہ کوشش کریں۔',
    deleteDone: 'آپ کا اکاؤنٹ ڈیلیٹ ہو گیا ہے۔',

    // Customer accounts and reviews
    haveAccount: 'پہلے سے اکاؤنٹ ہے؟',
    contactLocked: 'رابطے کی تفصیل دیکھنے کے لیے لاگ اِن کریں یا مفت کسٹمر اکاؤنٹ بنائیں۔',
    contactError: 'رابطے کی تفصیل لوڈ نہیں ہو سکی۔ براہِ کرم دوبارہ کوشش کریں۔',
    loginToReview: 'جائزہ لکھنے کے لیے لاگ اِن کریں یا مفت کسٹمر اکاؤنٹ بنائیں۔',
    createCustomer: 'کسٹمر اکاؤنٹ بنائیں',
    newCustomer: 'صرف جائزے لکھنا چاہتے ہیں؟',
    createAccount: 'اکاؤنٹ بنائیں',
    customerJoinTitle: 'کسٹمر اکاؤنٹ بنائیں',
    customerJoinText: 'مفت۔ اکاؤنٹ صرف جائزہ لکھنے کے لیے درکار ہے۔ دیکھنے کے لیے کبھی ضرورت نہیں۔',
    editReview: 'آپ کا جائزہ',
    updateReview: 'جائزہ اپ ڈیٹ کریں',
    deleteReview: 'میرا جائزہ ڈیلیٹ کریں',
    deleteReviewAsk: 'کیا اپنا جائزہ ڈیلیٹ کریں؟',
    hideMyName: 'میرا نام ظاہر کیے بغیر بھیجیں',
    nameShownNote: 'جب تک آپ باکس پر نشان نہ لگائیں، آپ کا نام جائزے کے ساتھ دکھایا جائے گا۔ ہر ہنرمند خاتون کے لیے ایک جائزہ؛ آپ بعد میں اسے بدل سکتی ہیں۔',
    accountHello: (n) => `خوش آمدید، ${n}`,
    accountText: 'آپ ہنرمند خواتین کے پروفائلز پر جائزے لکھ سکتی ہیں۔',
    deleteWarnCustomer: 'اکاؤنٹ ڈیلیٹ کرنے سے آپ کا اکاؤنٹ اور آپ کے لکھے ہوئے جائزے ہمیشہ کے لیے ہٹ جائیں گے۔ اسے واپس نہیں کیا جا سکتا۔',

    // Sign-up choice page
    signupChoiceTitle: 'SkillsOra میں شامل ہوں',
    signupChoiceText: 'آپ SkillsOra کیسے استعمال کرنا چاہتی ہیں؟',
    chooseSellerTitle: 'میرے پاس ہنر ہے اور میں اسے بیچنا چاہتی ہوں',
    chooseSellerText: 'مفت ہنرمند پروفائل بنائیں اور گھر بیٹھے کمانا شروع کریں۔',
    chooseCustomerTitle: 'میں گاہک ہوں',
    chooseCustomerText: 'جائزے لکھنے کے لیے اکاؤنٹ بنائیں۔ دیکھنے کے لیے کبھی ضرورت نہیں۔',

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
