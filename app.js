// ==========================================================
// HELPERS: small pieces reused on many pages
// (text comes from i18n.js: t('key'), catName(), areaName(), rs())
// ==========================================================
const $ = (id) => document.getElementById(id)
const cat = (id) => CATS.find((c) => c.id === id)
const q = (s) => String(s).replace(/"/g, '&quot;')
const app = $('app')

// Round avatar with the seller's first letter on her category tint
function Av(v, size = 56) {
  return `
    <div style="background:${cat(v.cat).bg};width:${size}px;height:${size}px;font-size:${size / 2.4}px"
         class="grid shrink-0 place-items-center rounded-full font-display font-bold">
      ${v.name[0]}
    </div>`
}

// Green "CNIC verified" pill
const Badge = () =>
  `<span class="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">${t('verifiedBadge')}</span>`

// <option> lists for the skill and area dropdowns.
// The value stays English (used for filtering), only the label is translated.
function catOpts(selected, allLabel) {
  return (
    `<option value="">${allLabel}</option>` +
    CATS.map(
      (x) =>
        `<option value="${x.id}" ${x.id === selected ? 'selected' : ''}>${catName(x)}</option>`,
    ).join('')
  )
}

function areaOpts(selected, allLabel) {
  return (
    `<option value="">${allLabel}</option>` +
    AREAS.map(
      (x) => `<option value="${x}" ${x === selected ? 'selected' : ''}>${areaName(x)}</option>`,
    ).join('')
  )
}

// Seller card used on the landing and browse pages
function Card(v) {
  const k = cat(v.cat)
  return `
    <a href="#/vendor/${v.id}" class="card">
      <div class="flex items-center gap-3">
        ${Av(v)}
        <div>
          <h3 class="text-lg font-semibold">${v.name}</h3>
          <p class="text-sm opacity-70">${k.icon} ${catName(k)}</p>
        </div>
      </div>
      <p class="mt-3 text-sm">📍 ${t('placeInLahore', areaName(v.area))}</p>
      <div class="mt-2 flex items-center justify-between text-sm">
        <span>⭐ ${v.rating} (${v.reviews})</span>
        <span class="font-semibold">${t('fromPrice', rs(v.price))}</span>
      </div>
      ${v.verified ? `<div class="mt-3">${Badge()}</div>` : ''}
    </a>`
}

// ==========================================================
// LANDING PAGE
// ==========================================================
function Landing() {
  // The three "how it works" boxes
  const steps = [
    ['🔍', t('step1Title'), t('step1Text')],
    ['👀', t('step2Title'), t('step2Text')],
    ['💬', t('step3Title'), t('step3Text')],
  ]

  return `
    <!-- Hero and search box -->
    <section class="mx-auto max-w-6xl px-4 pt-12 text-center">
      <h1 class="text-4xl font-bold leading-tight sm:text-6xl">${t('heroTitle')}</h1>
      <p class="mx-auto mt-4 max-w-xl opacity-80">${t('heroText')}</p>
      <div class="card mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <select id="hc" class="inp">${catOpts('', t('anySkill'))}</select>
        <select id="ha" class="inp">${areaOpts('', t('anywhereLahore'))}</select>
        <button class="btn" onclick="location.hash='#/browse?cat='+$('hc').value+'&area='+$('ha').value">
          ${t('findServices')}
        </button>
      </div>

      <!-- Invitation for sellers, right under the search box -->
      <p class="mt-5 text-sm">
        ${t('joinPrompt')}
        <a href="#/signup" class="font-semibold text-brand underline-offset-4 hover:underline">${t('joinLink')}</a>
      </p>
    </section>

    <!-- Category tiles -->
    <section class="mx-auto mt-16 max-w-6xl px-4">
      <h2 class="mb-6 text-center text-3xl font-semibold">${t('servicesHeading')}</h2>
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        ${CATS.map(
          (x) => `
          <a href="#/skill/${x.id}" style="background:${x.bg}"
             class="rounded-3xl p-6 text-center font-medium transition hover:scale-105">
            <div class="text-5xl">${x.icon}</div>
            <p class="mt-2">${catName(x)}</p>
          </a>`,
        ).join('')}
      </div>
    </section>

    <!-- Top-rated sellers -->
    <section class="mx-auto mt-16 max-w-6xl px-4">
      <h2 class="mb-6 text-3xl font-semibold">${t('topRated')}</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        ${VENDORS.filter((v) => v.rating >= 4.8)
          .map(Card)
          .join('')}
      </div>
    </section>

    <!-- How it works -->
    <section class="mx-auto mt-16 grid max-w-6xl gap-4 px-4 sm:grid-cols-3">
      ${steps
        .map(
          ([icon, title, text]) => `
          <div class="card text-center">
            <div class="text-4xl">${icon}</div>
            <h3 class="mt-2 text-xl font-semibold">${title}</h3>
            <p class="mt-1 text-sm opacity-75">${text}</p>
          </div>`,
        )
        .join('')}
    </section>

    <!-- Call to action for sellers -->
    <section class="mx-auto mt-16 max-w-4xl rounded-3xl bg-brand p-10 text-center text-white">
      <h2 class="text-3xl font-semibold">${t('ctaTitle')}</h2>
      <p class="mt-2 opacity-90">${t('ctaText')}</p>
      <a href="#/signup" class="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand">
        ${t('ctaButton')}
      </a>
    </section>`
}

// ==========================================================
// BROWSE AND SKILL PAGES (search filters + seller list)
// F holds the current filters. Passing "keep" re-draws the page
// with the same filters (used when the language changes).
// ==========================================================
let F = {}

function Browse(c = '', a = '', keep = null) {
  F = keep ? { ...keep } : { c, a, ver: false, max: 20000 }
  const k = cat(F.c)

  return `
    <div class="mx-auto max-w-6xl px-4 py-8">
      <!-- Banner -->
      <div style="background:${k ? k.bg : 'rgb(var(--soft))'}" class="rounded-3xl p-8">
        <h1 class="text-4xl font-bold">${k ? k.icon + ' ' + catName(k) : t('browseAll')}</h1>
        <p class="mt-1 opacity-80">${k ? catIntro(k) : t('browseIntro')}</p>
      </div>

      <div class="mt-6 grid gap-6 md:grid-cols-[250px_1fr]">
        <!-- Filters -->
        <aside class="card h-fit space-y-4">
          <h3 class="text-lg font-semibold">${t('filters')}</h3>
          <label class="block text-sm">${t('skill')}
            <select class="inp mt-1" onchange="F.c=this.value;list()">
              ${catOpts(F.c, t('allSkills'))}
            </select>
          </label>
          <label class="block text-sm">${t('area')}
            <select class="inp mt-1" onchange="F.a=this.value;list()">
              ${areaOpts(F.a, t('allLahore'))}
            </select>
          </label>
          <label class="block text-sm">${t('maxPrice')} <span id="mx">${fmt(F.max)}</span>
            <input type="range" min="500" max="20000" step="500" value="${F.max}"
                   oninput="F.max=+this.value;$('mx').textContent=fmt(F.max);list()"
                   class="w-full accent-brand" />
          </label>
          <label class="flex items-center gap-2 text-sm">
            <input type="checkbox" ${F.ver ? 'checked' : ''} onchange="F.ver=this.checked;list()"
                   class="accent-brand" />${t('verifiedOnly')}
          </label>
        </aside>

        <!-- Results -->
        <div>
          <p id="cnt" class="mb-3 text-sm opacity-70"></p>
          <div id="list"></div>
        </div>
      </div>
    </div>`
}

// Fills the result list using the current filters
function list() {
  const results = VENDORS.filter(
    (v) =>
      (!F.c || v.cat === F.c) &&
      (!F.a || v.area === F.a) &&
      (!F.ver || v.verified) &&
      v.price <= F.max,
  )

  $('cnt').textContent = t('sellersFound', results.length)
  $('list').innerHTML = results.length
    ? `<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${results.map(Card).join('')}</div>`
    : `<div class="card text-center">${t('noMatch')}</div>`
}

// ==========================================================
// SELLER PROFILE PAGE
// Seller-typed text (name, bio, service names) is shown as written.
// ==========================================================
function Profile(id) {
  const v = VENDORS.find((x) => x.id == id)
  if (!v) return NotFound()
  const k = cat(v.cat)

  return `
    <div class="mx-auto max-w-5xl px-4 py-8">
      <div style="background:${k.bg}" class="h-40 rounded-3xl"></div>

      <div class="grid gap-6 md:grid-cols-[1fr_300px]">
        <div class="-mt-12 px-4">
          ${Av(v, 96)}
          <h1 class="mt-3 text-4xl font-bold">${v.name}</h1>
          <p class="mt-1">
            ${k.icon} ${catName(k)} · 📍 ${t('placeInLahore', areaName(v.area))} ·
            ⭐ ${v.rating} (${t('reviewsCount', v.reviews)})
          </p>
          ${v.verified ? `<div class="mt-2">${Badge()}</div>` : ''}

          <h2 class="mt-6 text-2xl font-semibold">${t('about')}</h2>
          <p class="mt-1 opacity-85">${v.bio}</p>

          <h2 class="mt-6 text-2xl font-semibold">${t('services')}</h2>
          <div class="mt-2 space-y-2">
            ${v.services
              .map(
                ([name, price]) => `
                <div class="card flex justify-between !p-4">
                  <span>${name}</span><b>${rs(price)}</b>
                </div>`,
              )
              .join('')}
          </div>

          <h2 class="mt-6 text-2xl font-semibold">${t('portfolio')}</h2>
          <div class="mt-2 grid grid-cols-3 gap-2">
            ${[1, 2, 3]
              .map(
                () => `
                <div style="background:${k.bg}" class="grid aspect-square place-items-center rounded-2xl text-4xl">
                  ${k.icon}
                </div>`,
              )
              .join('')}
          </div>

          <h2 class="mt-6 text-2xl font-semibold">${t('reviews')}</h2>
          <div class="card mt-2">
            <p>⭐⭐⭐⭐⭐ ${t('sampleReview')}</p>
            <p class="mt-1 text-sm opacity-60">${t('customerFrom', areaName('Gulberg'))}</p>
          </div>
        </div>

        <!-- Contact box -->
        <aside class="card sticky top-24 mt-6 h-fit space-y-3 md:mt-4">
          <p class="text-sm opacity-70">${t('startingFrom')}</p>
          <p class="text-3xl font-bold">${rs(v.price)}</p>
          <a class="btn block text-center" href="https://wa.me/${v.phone}" target="_blank">${t('whatsapp')}</a>
          <a class="btn-o block text-center" href="tel:+${v.phone}">${t('callHer')}</a>
          <button class="w-full text-sm underline opacity-60"
                  onclick="alert(t('reportThanks'))">${t('report')}</button>
        </aside>
      </div>
    </div>`
}

// ==========================================================
// LOGIN PAGE
// ==========================================================
function Login() {
  return `
    <div class="mx-auto max-w-md px-4 py-12">
      <form class="card space-y-4" onsubmit="event.preventDefault();location.hash='#/dashboard'">
        <h1 class="text-3xl font-bold">${t('welcomeBack')}</h1>
        <input class="inp" type="email" dir="auto" placeholder="${t('email')}" required />
        <input class="inp" type="password" dir="auto" placeholder="${t('password')}" required />
        <button class="btn w-full">${t('navLogin')}</button>
        <p class="text-center text-sm">
          ${t('newHere')} <a href="#/signup" class="font-semibold text-brand">${t('createSeller')}</a>
        </p>
      </form>
    </div>`
}

// ==========================================================
// SIGNUP PAGE (two steps)
// S keeps the step, chosen skills and typed values.
// ==========================================================
let S

function Signup() {
  S = { step: 1, skills: [], f: {} }
  return `
    <div class="mx-auto max-w-lg px-4 py-12">
      <form id="sf" class="card space-y-4" onsubmit="signup(event)"></form>
    </div>`
}

// Draws the current step inside the form
function sf() {
  const f = S.f
  const step = S.step

  const step1 = `
    <input class="inp" name="name" dir="auto" placeholder="${t('fullName')}" value="${q(f.name || '')}" required />
    <input class="inp" name="email" type="email" dir="auto" placeholder="${t('email')}" value="${q(f.email || '')}" required />
    <input class="inp" name="phone" type="tel" dir="auto" placeholder="${t('phonePh')}" value="${q(f.phone || '')}" required />
    <input class="inp" name="password" type="password" dir="auto" minlength="6" placeholder="${t('passwordPh')}" required />
    <button class="btn w-full">${t('continue')}</button>`

  const step2 = `
    <select class="inp" name="area" required>${areaOpts(f.area, t('yourAreaPh'))}</select>
    <div>
      <p class="mb-2 text-sm font-medium">${t('yourSkills')}</p>
      <div id="chips" class="flex flex-wrap gap-2"></div>
    </div>
    <p id="err" role="alert" class="text-sm text-red-600"></p>
    <div class="flex gap-3">
      <button type="button" class="btn-o" onclick="back()">${t('back')}</button>
      <button class="btn flex-1">${t('createProfile')}</button>
    </div>`

  $('sf').innerHTML = `
    <h1 class="text-3xl font-bold">${t('signupTitle')}</h1>
    <p class="text-sm opacity-70">${t('stepOf', step)}</p>
    ${step === 1 ? step1 : step2}
    <p class="text-center text-sm">
      ${t('alreadySeller')} <a href="#/login" class="font-semibold text-brand">${t('navLogin')}</a>
    </p>`

  if (step === 2) chips()
}

// Formats a CNIC as 12345-1234567-1 (used when CNIC number entry is added)
const fmtCnic = (s) => {
  const d = s.replace(/\D/g, '').slice(0, 13)
  return [d.slice(0, 5), d.slice(5, 12), d.slice(12)].filter(Boolean).join('-')
}

// Skill chips (tap to select or unselect)
function chips() {
  $('chips').innerHTML = CATS.map((x) => {
    const on = S.skills.includes(x.id)
    const style = on ? 'background:rgb(var(--brand));color:#fff' : 'background:' + x.bg
    return `<button type="button" onclick="tog('${x.id}')" style="${style}"
                    class="rounded-full px-3 py-1.5 text-sm">${x.icon} ${catName(x)}</button>`
  }).join('')
}

function tog(id) {
  S.skills = S.skills.includes(id) ? S.skills.filter((x) => x !== id) : [...S.skills, id]
  chips()
}

// Remember what was typed, then go back to step 1
function back() {
  S.f = { ...S.f, ...Object.fromEntries(new FormData($('sf'))) }
  S.step = 1
  sf()
}

function signup(e) {
  e.preventDefault()
  S.f = { ...S.f, ...Object.fromEntries(new FormData($('sf'))) }

  if (S.step === 1) {
    S.step = 2
    return sf()
  }
  if (!S.skills.length) return ($('err').textContent = t('chooseSkill'))
  location.hash = '#/dashboard'
}

// ==========================================================
// SELLER DASHBOARD
// D keeps the open tab and the demo profile values.
// ==========================================================
let D

// Tab id and the translation key for its label
const DASH_TABS = [
  ['overview', 'tabOverview'],
  ['edit', 'tabEdit'],
  ['services', 'tabServices'],
  ['portfolio', 'tabPortfolio'],
  ['reviews', 'tabReviews'],
  ['verify', 'tabVerify'],
]

function Dashboard() {
  D = {
    tab: 'overview',
    ok: false, // "Changes saved" message
    vs: false, // CNIC submitted
    p: {
      name: 'Ayesha Khan',
      bio: '10 years of experience in ladies suits.',
      area: 'Johar Town',
      phone: '0300 1234567',
    },
    sv: [['Simple suit stitching', 1500]],
  }
  return `<div id="dash" class="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[210px_1fr]"></div>`
}

// Content of each tab
function dashBody() {
  const p = D.p

  if (D.tab === 'overview') {
    const stats = [
      [t('profileViews'), '128'],
      [t('contactClicks'), '23'],
      [t('rating'), '4.9 ⭐'],
    ]
    return `
      <div class="grid gap-4 sm:grid-cols-3">
        ${stats
          .map(
            ([label, value]) => `
            <div class="rounded-2xl bg-cream p-4">
              <p class="text-sm opacity-70">${label}</p>
              <p class="text-3xl font-bold">${value}</p>
            </div>`,
          )
          .join('')}
      </div>
      <p class="mt-6 text-sm">${t('completeness')}</p>
      <div class="mt-2 h-3 rounded-full bg-cream"><div class="h-3 w-[70%] rounded-full bg-brand"></div></div>`
  }

  if (D.tab === 'edit') {
    const fields = [
      ['name', t('fieldName')],
      ['area', t('fieldArea')],
      ['phone', t('fieldPhone')],
    ]
    return `
      <form class="space-y-3" onsubmit="event.preventDefault();D.ok=true;dash()">
        ${fields
          .map(
            ([key, label]) => `
            <label class="block text-sm">${label}
              <input class="inp mt-1" dir="auto" value="${q(p[key])}" oninput="D.p.${key}=this.value" />
            </label>`,
          )
          .join('')}
        <label class="block text-sm">${t('aboutYou')}
          <textarea rows="4" dir="auto" class="inp mt-1" oninput="D.p.bio=this.value">${p.bio}</textarea>
        </label>
        <button class="btn">${t('saveChanges')}</button>
        ${D.ok ? `<p role="status" class="text-sm text-green-700">${t('saved')}</p>` : ''}
      </form>`
  }

  if (D.tab === 'services') {
    return `
      <div class="space-y-2">
        ${D.sv
          .map(
            ([name, price], i) => `
            <div class="flex items-center justify-between rounded-2xl bg-cream p-3">
              <span>${name} · ${rs(price)}</span>
              <button class="text-sm text-red-600" onclick="D.sv.splice(${i},1);dash()">${t('remove')}</button>
            </div>`,
          )
          .join('')}
      </div>
      <form class="mt-4 flex flex-wrap gap-2"
            onsubmit="event.preventDefault();D.sv.push([$('sn').value,$('sp').value]);dash()">
        <input id="sn" class="inp flex-1" dir="auto" placeholder="${t('serviceNamePh')}" required />
        <input id="sp" class="inp" style="width:8rem" type="number" placeholder="${t('pricePh')}" required />
        <button class="btn">${t('addService')}</button>
      </form>`
  }

  if (D.tab === 'portfolio') {
    return `
      <div class="rounded-3xl border-2 border-dashed border-brand p-12 text-center">
        ${t('portfolioDrop')}
        <p class="mt-1 text-sm opacity-60">${t('portfolioNote')}</p>
      </div>`
  }

  if (D.tab === 'reviews') {
    return `<div class="rounded-2xl bg-cream p-4">⭐⭐⭐⭐⭐ ${t('sampleReview')}</div>`
  }

  // Get verified
  if (D.vs) {
    return `<div class="rounded-2xl bg-cream p-4">${t('verifySubmitted')}</div>`
  }
  return `
    <p class="mb-4 text-sm">${t('verifyInfo')}</p>
    <form class="space-y-3" onsubmit="event.preventDefault();D.vs=true;dash()">
      <label class="block text-sm">${t('cnicFront')}
        <input type="file" accept="image/*" required class="inp mt-1" />
      </label>
      <label class="block text-sm">${t('cnicBack')}
        <input type="file" accept="image/*" required class="inp mt-1" />
      </label>
      <button class="btn">${t('submitVerify')}</button>
    </form>`
}

// Side menu + the open tab
function dash() {
  const menu = DASH_TABS.map(
    ([id, key]) => `
      <button onclick="D.tab='${id}';D.ok=false;dash()"
              class="whitespace-nowrap rounded-xl px-4 py-2 text-start ${D.tab === id ? 'bg-brand text-white' : 'hover:bg-cream'}">
        ${t(key)}
      </button>`,
  ).join('')

  const title = t(DASH_TABS.find(([id]) => id === D.tab)[1])

  $('dash').innerHTML = `
    <nav class="card flex h-fit gap-2 overflow-x-auto md:flex-col">${menu}</nav>
    <main class="card min-h-96">
      <h1 class="mb-4 text-3xl font-bold">${title}</h1>
      ${dashBody()}
    </main>`
}

// ==========================================================
// NOT FOUND PAGE + ROUTER (decides which page to show)
// ==========================================================
const NotFound = () =>
  `<p class="p-20 text-center">${t('notFound')} <a href="#/" class="text-brand">${t('goHome')}</a></p>`

function route() {
  const [path, qs] = (location.hash.slice(1) || '/').split('?')
  const sp = new URLSearchParams(qs || '')
  const p = path.split('/').filter(Boolean)

  if (!p.length) app.innerHTML = Landing()
  else if (p[0] === 'browse') app.innerHTML = Browse(sp.get('cat') || '', sp.get('area') || '')
  else if (p[0] === 'skill') app.innerHTML = Browse(p[1])
  else if (p[0] === 'vendor') app.innerHTML = Profile(p[1])
  else if (p[0] === 'login') app.innerHTML = Login()
  else if (p[0] === 'signup') app.innerHTML = Signup()
  else if (p[0] === 'dashboard') app.innerHTML = Dashboard()
  else app.innerHTML = NotFound()

  if ($('list')) list()
  if ($('sf')) sf()
  if ($('dash')) dash()
  scrollTo(0, 0)
}

// Re-draws the open page in the new language WITHOUT losing what the
// person has already done (typed form values, filters, open dashboard tab).
// Called by the language switch in settings.js.
function rerender() {
  if ($('sf')) {
    S.f = { ...S.f, ...Object.fromEntries(new FormData($('sf'))) }
    return sf()
  }
  if ($('dash')) return dash()
  if ($('list')) {
    app.innerHTML = Browse(F.c, F.a, F)
    return list()
  }
  route()
}

addEventListener('hashchange', route)
route()
