// ==========================================================
// NIGHT MODE AND LANGUAGE SWITCHES
// Both choices are saved in the browser, so they stay after a refresh.
// The small script in index.html <head> applies them before the page
// paints, so there is no flash of the wrong theme or direction.
// ==========================================================

const STORE_THEME = 'skillsora-theme'
const STORE_LANG = 'skillsora-lang'
const root = document.documentElement

// Saving can fail in private browsing, so it never blocks the switch
function save(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch (e) {}
}

// ----------------------------------------------------------
// Fixed text in index.html (header, footer, page title)
// Elements marked data-i18n="key" get their text from i18n.js
// ----------------------------------------------------------
function applyStaticText() {
  document.title = t('pageTitle')

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18n)
  })

  // The language button shows the language you will switch TO
  const langBtn = $('langBtn')
  langBtn.textContent = isUrdu() ? 'English' : 'اردو'
  langBtn.setAttribute('aria-label', t('switchLang'))
  langBtn.setAttribute('title', t('switchLang'))

  updateThemeButton()
}

// ----------------------------------------------------------
// Night mode
// ----------------------------------------------------------
function updateThemeButton() {
  const dark = root.dataset.theme === 'dark'
  const btn = $('themeBtn')
  btn.textContent = dark ? '☀️' : '🌙'
  btn.setAttribute('aria-pressed', dark)
  btn.setAttribute('aria-label', t('nightMode'))
  btn.setAttribute('title', t('nightMode'))
}

function toggleTheme() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  save(STORE_THEME, next)
  updateThemeButton()
}

// ----------------------------------------------------------
// Language (English <-> Urdu, flips the page direction too)
// ----------------------------------------------------------
function toggleLang() {
  const next = isUrdu() ? 'en' : 'ur'
  root.lang = next
  root.dir = next === 'ur' ? 'rtl' : 'ltr'
  save(STORE_LANG, next)

  applyStaticText()
  rerender() // redraws the open page, keeping typed values and filters
}

// ----------------------------------------------------------
// Start up
// ----------------------------------------------------------
$('themeBtn').addEventListener('click', toggleTheme)
$('langBtn').addEventListener('click', toggleLang)
applyStaticText()
