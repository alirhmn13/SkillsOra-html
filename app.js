// ==========================================================
// HELPERS: small pieces reused on many pages
// (text comes from i18n.js: t('key'), catName(), areaName(), rs())
// ==========================================================
const $ = (id) => document.getElementById(id)
const cat = (id) => CATS.find((c) => c.id === id)
const app = $('app')

// Escapes text before it goes into HTML. EVERYTHING a seller or customer
// typed (names, bios, services, reviews) must pass through esc().
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
const q = esc // used inside attribute values

// ==========================================================
// SUPABASE (backend). URL and public key live in config.js
// ==========================================================
// PKCE keeps the email-confirmation link compatible with #/ page routing
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { flowType: 'pkce' },
})

// Loads every active seller (with her services) into VENDORS
async function loadVendors() {
  const { data, error } = await sb
    .from('sellers')
    .select('id,name,cats,area,bio,verified,rating,reviews_count,avatar_path,services(name,price)')
    .eq('active', true) // hidden sellers (e.g. the admin profile) never show on the site
    .order('created_at', { ascending: false })
  if (error) {
    console.error(error)
    return false
  }
  VENDORS = data.map((s) => ({
    id: s.id,
    name: s.name,
    cats: s.cats,
    cat: s.cats[0],
    area: s.area,
    bio: s.bio || '',
    avatar: s.avatar_path ? avatarUrl(s.avatar_path) : '',
    verified: s.verified,
    rating: Number(s.rating),
    reviews: s.reviews_count,
    services: s.services.map((x) => [x.name, x.price]),
    price: s.services.length ? Math.min(...s.services.map((x) => x.price)) : 0,
  }))
  return true
}

// Phone numbers: stored as 923001234567 (what WhatsApp links need)
function normPhone(s) {
  let d = String(s).replace(/\D/g, '')
  if (d.startsWith('0')) d = '92' + d.slice(1)
  return /^923\d{9}$/.test(d) ? d : null
}
const showPhone = (p) => '0' + p.slice(2, 5) + ' ' + p.slice(5)

const ratingShort = (v) => (v.reviews ? `⭐ ${v.rating} (${v.reviews})` : t('newSeller'))
const topSellers = () =>
  [...VENDORS].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 4)
const photoUrl = (path) => sb.storage.from('portfolio').getPublicUrl(path).data.publicUrl
const avatarUrl = (path) => sb.storage.from('avatars').getPublicUrl(path).data.publicUrl

// Shrinks a photo in the browser before upload (keeps storage small and fast)
function shrink(file, max, quality) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * s)
      c.height = Math.round(img.height * s)
      const ctx = c.getContext('2d')
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      c.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/jpeg', quality)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('decode'))
    }
    img.src = url
  })
}

// Cuts a square from the middle of a photo (a little above centre, where faces
// usually are) and shrinks it. Used for profile photos so they always fit the circle.
function squareCrop(file, size, quality) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const side = Math.min(img.width, img.height)
      const sx = (img.width - side) / 2
      const sy = (img.height - side) * 0.35
      const out = Math.min(size, side)
      const c = document.createElement('canvas')
      c.width = out
      c.height = out
      const ctx = c.getContext('2d')
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, out, out)
      ctx.drawImage(img, sx, sy, side, side, 0, 0, out, out)
      URL.revokeObjectURL(url)
      c.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/jpeg', quality)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('decode'))
    }
    img.src = url
  })
}

// Round avatar: her photo when she has one, otherwise her first letter on her
// skill colour. v needs { name, avatar?, cat? } (customers have no skill colour).
function Av(v, size = 56) {
  const bg = (v.cat && cat(v.cat)?.bg) || 'rgb(var(--soft))'
  const ring = size >= 80 ? ';box-shadow:0 0 0 4px rgb(var(--cream))' : ''
  const box = `width:${size}px;height:${size}px${ring}`

  if (v.avatar) {
    return `<img src="${q(v.avatar)}" alt="" loading="lazy" style="${box}"
                 class="shrink-0 rounded-full object-cover" />`
  }
  return `
    <div style="background:${bg};${box};font-size:${size / 2.4}px"
         class="grid shrink-0 place-items-center rounded-full font-display font-bold">
      ${esc(Array.from(v.name)[0] || '?')}
    </div>`
}

// Full-screen photo viewer (used for portfolio photos on seller profiles)
function openPhoto(src) {
  const box = document.createElement('div')
  box.className = 'lightbox'
  box.setAttribute('role', 'dialog')
  box.setAttribute('aria-modal', 'true')
  box.setAttribute('aria-label', t('viewPhoto'))
  box.innerHTML = `
    <img src="${q(src)}" alt="" />
    <button type="button" class="lightbox__close" aria-label="${t('close')}">✕</button>`

  const close = () => {
    box.remove()
    removeEventListener('keydown', onKey)
  }
  const onKey = (e) => {
    if (e.key === 'Escape') close()
  }
  box.addEventListener('click', close)
  addEventListener('keydown', onKey)
  document.body.append(box)
  box.querySelector('button').focus()
}

// Green "CNIC verified" pill
const Badge = () =>
  `<span class="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">${t('verifiedBadge')}</span>`

// Password field with its own show/hide eye button. The same button on every
// browser, so it never depends on the built-in one (which only some browsers show).
// attrs = the extra attributes for the <input>, e.g. 'name="password" required'
const EYE_ON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
const EYE_OFF =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10.1 10.1 0 0 1 12 19c-6.4 0-10-7-10-7a18 18 0 0 1 5.1-5.9"/><path d="M9.9 5.2A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a18 18 0 0 1-2.2 3.2"/><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2"/><path d="M2 2l20 20"/></svg>'

function PwInput(attrs) {
  return `
    <div class="pw-wrap">
      <input class="inp" type="password" dir="auto" ${attrs} />
      <button type="button" class="pw-toggle" onclick="togglePw(this)"
              aria-label="${t('showPassword')}" aria-pressed="false">${EYE_ON}</button>
    </div>`
}

// Switches the field between dots and readable text
function togglePw(btn) {
  const input = btn.parentElement.querySelector('input')
  const show = input.type === 'password'
  input.type = show ? 'text' : 'password'
  btn.innerHTML = show ? EYE_OFF : EYE_ON
  btn.setAttribute('aria-pressed', show)
  btn.setAttribute('aria-label', t(show ? 'hidePassword' : 'showPassword'))
  input.focus()
}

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
          <h3 class="text-lg font-semibold">${esc(v.name)}</h3>
          <p class="text-sm opacity-70">${k.icon} ${catName(k)}</p>
        </div>
      </div>
      <p class="mt-3 text-sm">📍 ${t('placeInLahore', areaName(v.area))}</p>
      <div class="mt-2 flex items-center justify-between text-sm">
        <span>${ratingShort(v)}</span>
        <span class="font-semibold">${v.price ? t('fromPrice', rs(v.price)) : ''}</span>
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
          ${t('search')}
        </button>
      </div>
    </section>

    <!-- Category tiles -->
    <section class="mx-auto mt-16 max-w-6xl px-4">
      <h2 class="mb-6 text-center text-3xl font-semibold">${t('servicesHeading')}</h2>
      <div class="skill-grid">
        ${CATS.map((x) => {
          const n = VENDORS.filter((v) => v.cats.includes(x.id)).length
          return `
          <a href="#/skill/${x.id}" style="background:${x.bg}" class="skill-card">
            <div class="skill-card__img">
              ${x.img ? `<img src="${x.img}" alt="" loading="lazy" onerror="this.outerHTML='${x.icon}'" />` : x.icon}
            </div>
            <div class="skill-card__body">
              <h3 class="skill-card__title"><span aria-hidden="true">${x.icon}</span> ${catName(x)}</h3>
              <p class="skill-card__desc">${CAT_DESC[x.id][isUrdu() ? 1 : 0]}</p>
              <p class="skill-card__foot">
                <span>${n ? t('sellersCount', n) : ''}</span>
                <span class="skill-card__go">${t('viewSkill')} <span class="skill-card__arrow" aria-hidden="true">→</span></span>
              </p>
            </div>
          </a>`
        }).join('')}
      </div>
    </section>

    <!-- Top-rated sellers -->
    <section class="mx-auto mt-16 max-w-6xl px-4">
      <h2 class="mb-6 text-3xl font-semibold">${t('topRated')}</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        ${
          VENDORS.length
            ? topSellers().map(Card).join('')
            : `<div class="card text-center sm:col-span-2 lg:col-span-4">${t('noSellersYet')}</div>`
        }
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
      <a href="#/signup/seller" class="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand">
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
      (!F.c || v.cats.includes(F.c)) &&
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
// Photos and reviews load from Supabase after the page draws.
// ==========================================================
function Profile(id) {
  const v = VENDORS.find((x) => x.id == id)
  if (!v) return NotFound()
  const k = cat(v.cat)
  const placeholders = [1, 2, 3]
    .map(
      () => `
      <div style="background:${k.bg}" class="grid aspect-square place-items-center rounded-2xl text-4xl">
        ${k.icon}
      </div>`,
    )
    .join('')

  return `
    <div class="mx-auto max-w-5xl px-4 py-8">
      <div style="background:${k.bg}" class="h-40 rounded-3xl"></div>

      <div class="grid gap-6 md:grid-cols-[1fr_300px]">
        <div class="-mt-12 px-4">
          ${Av(v, 96)}
          <h1 class="mt-3 text-4xl font-bold">${esc(v.name)}</h1>
          <p class="mt-1">
            ${v.cats.map((c) => cat(c).icon + ' ' + catName(cat(c))).join(' · ')} ·
            📍 ${t('placeInLahore', areaName(v.area))} ·
            ${v.reviews ? `⭐ ${v.rating} (${t('reviewsCount', v.reviews)})` : t('newSeller')}
          </p>
          ${v.verified ? `<div class="mt-2">${Badge()}</div>` : ''}

          ${v.bio ? `<h2 class="mt-6 text-2xl font-semibold">${t('about')}</h2>
          <p class="mt-1 opacity-85">${esc(v.bio)}</p>` : ''}

          <h2 class="mt-6 text-2xl font-semibold">${t('services')}</h2>
          <div class="mt-2 space-y-2">
            ${v.services
              .map(
                ([name, price]) => `
                <div class="card flex justify-between gap-3 !p-4">
                  <span>${esc(name)}</span><b class="whitespace-nowrap">${rs(price)}</b>
                </div>`,
              )
              .join('')}
          </div>

          <h2 class="mt-6 text-2xl font-semibold">${t('portfolio')}</h2>
          <div id="pf" class="mt-2 grid grid-cols-3 gap-2">${placeholders}</div>

          <h2 class="mt-6 text-2xl font-semibold">${t('reviews')}</h2>
          <div id="revs" data-id="${v.id}" class="mt-2 space-y-2"></div>

          <div id="revform" class="mt-4"></div>
        </div>

        <!-- Contact box -->
        <aside class="card sticky top-24 mt-6 h-fit space-y-3 md:mt-4">
          ${v.price ? `<p class="text-sm opacity-70">${t('startingFrom')}</p>
          <p class="text-3xl font-bold">${rs(v.price)}</p>` : ''}
          <div id="contact" class="space-y-3"><p class="text-sm opacity-70">${t('loading')}</p></div>
          <button class="w-full text-sm underline opacity-60"
                  onclick="reportSeller('${v.id}')">${t('report')}</button>
        </aside>
      </div>
    </div>`
}

let viewed = null

// Loads portfolio photos and reviews, and counts the profile view
async function profileExtras() {
  const el = $('revs')
  const id = el.dataset.id
  if (viewed !== id) {
    viewed = id
    sb.rpc('track_view', { p_seller: id }).then(() => {})
  }

  const [rv, pf] = await Promise.all([
    sb
      .from('reviews')
      .select('rating,comment,reviewer_name')
      .eq('seller_id', id)
      .order('created_at', { ascending: false })
      .limit(50),
    sb.from('portfolio_images').select('path').eq('seller_id', id).order('created_at'),
  ])
  if (!$('revs') || $('revs').dataset.id !== id) return // she left the page

  $('revs').innerHTML = rv.data?.length
    ? rv.data
        .map(
          (r) => `
          <div class="card !p-4">
            <p>${'⭐'.repeat(r.rating)} ${esc(r.comment)}</p>
            <p class="mt-1 text-sm opacity-60">${esc(r.reviewer_name || t('anonymous'))}</p>
          </div>`,
        )
        .join('')
    : `<p class="text-sm opacity-70">${t('noReviews')}</p>`

  if (pf.data?.length) {
    $('pf').innerHTML = pf.data
      .map(
        (x) =>
          `<button type="button" class="pf-thumb" aria-label="${t('viewPhoto')}" onclick="openPhoto('${photoUrl(x.path)}')">
             <img src="${photoUrl(x.path)}" alt="" loading="lazy" />
           </button>`,
      )
      .join('')
  }

  reviewBox(id)
  contactBox(id)
}

// The phone number is only given to logged-in accounts
async function contactBox(id) {
  const { data } = await sb.auth.getSession()
  if (!$('contact') || $('revs')?.dataset.id !== id) return
  if (!data.session) {
    $('contact').innerHTML = `
      <p class="text-sm">${t('contactLocked')}</p>
      <a href="#/login" class="btn block text-center" onclick="rememberPage()">${t('navLogin')}</a>
      <a href="#/join" class="btn-o block text-center" onclick="rememberPage()">${t('createCustomer')}</a>`
    return
  }
  const r = await sb.rpc('get_contact', { p_seller: id })
  if (!$('contact') || $('revs')?.dataset.id !== id) return
  const phone = String(r.data || '').replace(/\D/g, '')
  if (r.error || !phone) {
    $('contact').innerHTML = `<p class="text-sm">${t('contactError')}</p>`
    return
  }
  $('contact').innerHTML = `
    <a class="btn block text-center" href="https://wa.me/${phone}" target="_blank" rel="noopener"
       onclick="trackContact('${id}')">${t('whatsapp')}</a>
    <a class="btn-o block text-center" href="tel:+${phone}"
       onclick="trackContact('${id}')">${t('callHer')}</a>`
}

// Shows the review form to logged-in people, a login prompt to everyone else
async function reviewBox(id) {
  const { data } = await sb.auth.getSession()
  if (!$('revform') || $('revs')?.dataset.id !== id) return
  const box = $('revform')

  if (!data.session) {
    box.innerHTML = `
      <div class="card space-y-3">
        <h3 class="text-lg font-semibold">${t('leaveReview')}</h3>
        <p class="text-sm">${t('loginToReview')}</p>
        <div class="flex flex-wrap gap-2">
          <a href="#/login" class="btn" onclick="rememberPage()">${t('navLogin')}</a>
          <a href="#/join" class="btn-o" onclick="rememberPage()">${t('createCustomer')}</a>
        </div>
      </div>`
    return
  }
  if (data.session.user.id === id) return // her own profile

  const r = await sb.rpc('my_review', { p_seller: id })
  if (!$('revform') || $('revs')?.dataset.id !== id) return
  const mine = r.data && r.data[0]
  box.innerHTML = `
    <form class="card space-y-3" onsubmit="submitReview(event,'${id}')">
      <h3 class="text-lg font-semibold">${mine ? t('editReview') : t('leaveReview')}</h3>
      <select name="rating" class="inp">
        ${[5, 4, 3, 2, 1]
          .map((n) => `<option value="${n}" ${mine && mine.rating === n ? 'selected' : ''}>${'⭐'.repeat(n)}</option>`)
          .join('')}
      </select>
      <textarea name="comment" rows="3" class="inp" dir="auto" maxlength="500" required
                placeholder="${t('commentPh')}">${esc(mine ? mine.comment : '')}</textarea>
      <label class="flex items-start gap-2 text-sm">
        <input type="checkbox" name="anon" class="mt-1 accent-brand" ${mine && mine.anonymous ? 'checked' : ''} />
        ${t('hideMyName')}
      </label>
      <p class="text-xs opacity-70">${t('nameShownNote')}</p>
      <div class="flex flex-wrap gap-2">
        <button class="btn">${mine ? t('updateReview') : t('submitReview')}</button>
        ${mine ? `<button type="button" class="btn-o" onclick="deleteReview('${id}')">${t('deleteReview')}</button>` : ''}
      </div>
    </form>`
}

// Remembers which profile she was on, so login brings her back to it
function rememberPage() {
  try {
    sessionStorage.setItem('skillsora-return', location.hash)
  } catch (e) {}
}
function afterLoginPath() {
  try {
    const b = sessionStorage.getItem('skillsora-return')
    if (b && /^#\/vendor\/[\w-]+$/.test(b)) {
      sessionStorage.removeItem('skillsora-return')
      return b
    }
  } catch (e) {}
  return '#/dashboard'
}

async function submitReview(e, id) {
  e.preventDefault()
  const form = e.target
  const f = new FormData(form)
  const btn = form.querySelector('button:not(.pw-toggle)')
  btn.disabled = true
  const { error } = await sb.rpc('save_review', {
    p_seller: id,
    p_rating: +f.get('rating'),
    p_comment: String(f.get('comment')).trim(),
    p_anonymous: f.get('anon') === 'on',
  })
  btn.disabled = false
  if (error) return alert(t('reviewError'))
  alert(t('reviewThanks'))
  await loadVendors()
  route() // redraws the profile with the new rating and review
}

async function deleteReview(id) {
  if (!confirm(t('deleteReviewAsk'))) return
  const { error } = await sb.rpc('delete_my_review', { p_seller: id })
  if (error) return alert(t('reviewError'))
  await loadVendors()
  route()
}

const trackContact = (id) => sb.rpc('track_contact', { p_seller: id }).then(() => {})

async function reportSeller(id) {
  await sb.from('reports').insert({ seller_id: id })
  alert(t('reportThanks'))
}

// ==========================================================
// LOGIN PAGE
// ==========================================================
function Login() {
  return `
    <div class="mx-auto max-w-md px-4 py-12">
      <form id="lf" class="card space-y-4" onsubmit="login(event)">
        <h1 class="text-3xl font-bold">${t('welcomeBack')}</h1>
        <input class="inp" name="email" type="email" dir="auto" placeholder="${t('email')}" required />
        ${PwInput(`name="password" placeholder="${t('password')}" required`)}
        <a href="#/forgot" class="block text-sm text-brand">${t('forgot')}</a>
        <p id="err" role="alert" class="text-sm text-red-600"></p>
        <button class="btn w-full">${t('navLogin')}</button>
        <p class="text-center text-sm">
          ${t('newHere')} <a href="#/signup/seller" class="font-semibold text-brand">${t('createSeller')}</a>
        </p>
        <p class="text-center text-sm">
          ${t('newCustomer')} <a href="#/join" class="font-semibold text-brand">${t('createCustomer')}</a>
        </p>
      </form>
    </div>`
}

async function login(e) {
  e.preventDefault()
  const f = new FormData(e.target)
  const btn = e.target.querySelector('button:not(.pw-toggle)')
  btn.disabled = true
  const { error } = await sb.auth.signInWithPassword({
    email: String(f.get('email')).trim(),
    password: String(f.get('password')),
  })
  if (error) {
    btn.disabled = false
    $('err').textContent = /confirm/i.test(error.message) ? t('confirmFirst') : t('loginError')
    return
  }
  location.hash = afterLoginPath()
}

async function logout() {
  await sb.auth.signOut()
  location.hash = '#/'
}

// ==========================================================
// SIGNUP PAGE (two steps)
// S keeps the step, chosen skills and typed values.
// ==========================================================
let S

// The "Sign up" page: choose between selling a skill and joining as a customer
function SignupChoice() {
  return `
    <div class="mx-auto max-w-3xl px-4 py-12">
      <h1 class="text-center text-4xl font-bold">${t('signupChoiceTitle')}</h1>
      <p class="mt-2 text-center opacity-80">${t('signupChoiceText')}</p>
      <div class="mt-8 grid gap-4 sm:grid-cols-2">
        <a href="#/signup/seller" class="card text-center">
          <div class="text-5xl">🧵</div>
          <h2 class="mt-3 text-2xl font-semibold">${t('chooseSellerTitle')}</h2>
          <p class="mt-2 text-sm opacity-80">${t('chooseSellerText')}</p>
          <span class="btn mt-4">${t('createSeller')}</span>
        </a>
        <a href="#/join" class="card text-center">
          <div class="text-5xl">🛍️</div>
          <h2 class="mt-3 text-2xl font-semibold">${t('chooseCustomerTitle')}</h2>
          <p class="mt-2 text-sm opacity-80">${t('chooseCustomerText')}</p>
          <span class="btn-o mt-4">${t('createCustomer')}</span>
        </a>
      </div>
      <p class="mt-8 text-center text-sm">
        ${t('haveAccount')} <a href="#/login" class="font-semibold text-brand">${t('navLogin')}</a>
      </p>
    </div>`
}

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
    ${PwInput(`name="password" minlength="6" placeholder="${t('passwordPh')}" required`)}
    <p id="err" role="alert" class="text-sm text-red-600"></p>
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

async function signup(e) {
  e.preventDefault()
  S.f = { ...S.f, ...Object.fromEntries(new FormData($('sf'))) }

  if (S.step === 1) {
    if (!normPhone(S.f.phone)) return ($('err').textContent = t('badPhone'))
    S.step = 2
    return sf()
  }
  if (!S.skills.length) return ($('err').textContent = t('chooseSkill'))

  const btn = $('sf').querySelector('button:not([type])')
  btn.disabled = true
  const { data, error } = await sb.auth.signUp({
    email: S.f.email.trim(),
    password: S.f.password,
    options: {
      emailRedirectTo: location.origin + location.pathname,
      // A database trigger turns this into her seller row (see schema.sql)
      data: {
        name: S.f.name.trim(),
        phone: normPhone(S.f.phone),
        area: S.f.area,
        cats: S.skills,
      },
    },
  })
  // With email confirmation on, a repeat email returns no error but no identities
  if (error || data.user?.identities?.length === 0) {
    btn.disabled = false
    console.error('Signup error:', error)
    const msg = error?.message || ''
    const taken = data?.user?.identities?.length === 0 || /registered/i.test(msg)
    // The technical detail (in English) helps while setting the site up
    $('err').textContent = taken ? t('emailTaken') : t('signupError') + (msg ? ` [${msg}]` : '')
    return
  }
  loadVendors()
  if (data.session) location.hash = '#/dashboard'
  else
    $('sf').innerHTML = `
      <h1 class="text-3xl font-bold">${t('checkEmail')}</h1>
      <p>${t('checkEmailText')}</p>`
}

// ==========================================================
// SELLER DASHBOARD
// D holds the open tab and the seller's data (loaded from Supabase).
// ==========================================================
let D
const MAX_PORTFOLIO = 6 // the database also stops a 7th photo

// Tab id and the translation key for its label
const DASH_TABS = [
  ['overview', 'tabOverview'],
  ['edit', 'tabEdit'],
  ['services', 'tabServices'],
  ['portfolio', 'tabPortfolio'],
  ['reviews', 'tabReviews'],
  ['verify', 'tabVerify'],
  ['account', 'tabAccount'],
]

function Dashboard() {
  D = { tab: 'overview', loading: true, busy: false, progress: [0, 0], ok: false, msg: '', uid: null, p: null, sv: [], pf: [], rv: [] }
  return `<div id="dash" class="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[210px_1fr]"></div>`
}

// Sends her to login if needed, then loads her profile, services, photos, reviews
async function dashLoad() {
  const { data } = await sb.auth.getSession()
  if (!data.session) {
    location.hash = '#/login'
    return
  }
  const uid = data.session.user.id
  dash()
  const [s, sv, pf, rv, adm, ph] = await Promise.all([
    sb
      .from('sellers')
      .select('name,area,bio,cats,verified,verification_status,rating,reviews_count,views,contact_clicks,avatar_path')
      .eq('id', uid)
      .single(),
    sb.from('services').select('id,name,price').eq('seller_id', uid).order('created_at'),
    sb.from('portfolio_images').select('id,path').eq('seller_id', uid).order('created_at'),
    sb
      .from('reviews')
      .select('rating,comment,reviewer_name')
      .eq('seller_id', uid)
      .order('created_at', { ascending: false }),
    sb.rpc('is_admin'),
    sb.rpc('my_phone'),
  ])
  if (!$('dash')) return
  if (s.error) {
    console.error('Dashboard load error:', s.error)
    // An admin account with no seller profile goes straight to the admin screen
    if (s.error.code === 'PGRST116') {
      if (adm.data === true) {
        location.hash = '#/admin'
        return
      }
      // A customer (no seller profile) goes to the customer account page
      const c = await sb.from('customers').select('id').eq('id', uid).maybeSingle()
      if (c.data) {
        location.hash = '#/account'
        return
      }
    }
    $('dash').innerHTML = `<p class="p-8 md:col-span-2">${t('loadError')} [${esc(s.error.message)}]</p>`
    return
  }
  D.uid = uid
  D.p = { ...s.data, phone: ph.data ? showPhone(ph.data) : '', bio: s.data.bio || '' }
  D.sv = sv.data || []
  D.pf = pf.data || []
  D.rv = rv.data || []
  D.isAdmin = adm.data === true
  D.loading = false
  PH = {
    uid,
    name: s.data.name,
    cat: s.data.cats[0],
    path: s.data.avatar_path || '',
    busy: false,
    msg: '',
    redraw: dash,
  }
  dash()
}

const msgHtml = () =>
  D.msg ? `<p role="alert" class="mt-2 text-sm text-red-600">${esc(D.msg)}</p>` : ''

const dchips = () =>
  CATS.map((x) => {
    const on = D.p.cats.includes(x.id)
    const style = on ? 'background:rgb(var(--brand));color:#fff' : 'background:' + x.bg
    return `<button type="button" onclick="dtog('${x.id}')" style="${style}"
                    class="rounded-full px-3 py-1.5 text-sm">${x.icon} ${catName(x)}</button>`
  }).join('')

function dtog(id) {
  const c = D.p.cats
  D.p.cats = c.includes(id) ? c.filter((x) => x !== id) : [...c, id]
  dash()
}

// Content of each tab
function dashBody() {
  const p = D.p

  if (D.tab === 'overview') {
    const stats = [
      [t('profileViews'), p.views],
      [t('contactClicks'), p.contact_clicks],
      [t('rating'), p.reviews_count ? `${p.rating} ⭐` : '–'],
    ]
    // Five steps, 20% each: account, photo, bio, services, portfolio
    const pct =
      20 + (PH.path ? 20 : 0) + (p.bio.trim() ? 20 : 0) + (D.sv.length ? 20 : 0) + (D.pf.length ? 20 : 0)
    return `
      ${photoPanel()}
      <div class="mt-6 grid gap-4 sm:grid-cols-3">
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
      <p class="mt-6 text-sm">${t('completeness', pct)}</p>
      <div class="mt-2 h-3 rounded-full bg-cream"><div class="h-3 rounded-full bg-brand" style="width:${pct}%"></div></div>`
  }

  if (D.tab === 'edit') {
    return `
      ${photoPanel()}
      <form class="mt-6 space-y-3" onsubmit="saveProfile(event)">
        <label class="block text-sm">${t('fieldName')}
          <input class="inp mt-1" dir="auto" maxlength="60" value="${q(p.name)}" oninput="D.p.name=this.value" required />
        </label>
        <label class="block text-sm">${t('fieldArea')}
          <select class="inp mt-1" onchange="D.p.area=this.value">${areaOpts(p.area, t('yourAreaPh'))}</select>
        </label>
        <label class="block text-sm">${t('fieldPhone')}
          <input class="inp mt-1" type="tel" dir="auto" value="${q(p.phone)}" oninput="D.p.phone=this.value" required />
        </label>
        <div>
          <p class="mb-2 text-sm">${t('yourSkills')}</p>
          <div class="flex flex-wrap gap-2">${dchips()}</div>
        </div>
        <label class="block text-sm">${t('aboutYou')}
          <textarea rows="4" maxlength="500" dir="auto" class="inp mt-1" oninput="D.p.bio=this.value">${esc(p.bio)}</textarea>
        </label>
        <button class="btn">${t('saveChanges')}</button>
        ${D.ok ? `<p role="status" class="text-sm text-green-700">${t('saved')}</p>` : ''}
        ${msgHtml()}
      </form>`
  }

  if (D.tab === 'services') {
    return `
      <div class="space-y-2">
        ${D.sv
          .map(
            (s) => `
            <div class="flex items-center justify-between gap-3 rounded-2xl bg-cream p-3">
              <span>${esc(s.name)} · ${rs(s.price)}</span>
              <button class="text-sm text-red-600" onclick="delService('${s.id}')">${t('remove')}</button>
            </div>`,
          )
          .join('')}
      </div>
      <form class="mt-4 flex flex-wrap gap-2" onsubmit="addService(event)">
        <input id="sn" class="inp flex-1" dir="auto" maxlength="80" placeholder="${t('serviceNamePh')}" required />
        <input id="sp" class="inp" style="width:8rem" type="number" min="1" max="1000000" placeholder="${t('pricePh')}" required />
        <button class="btn">${t('addService')}</button>
      </form>
      ${msgHtml()}`
  }

  if (D.tab === 'portfolio') {
    return `
      <p class="mb-3 text-sm font-medium">${t('photosCount', D.pf.length, MAX_PORTFOLIO)}</p>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        ${D.pf
          .map(
            (x) => `
            <div class="pf-item">
              <img src="${photoUrl(x.path)}" alt="" />
              <button type="button" class="pf-item__remove" aria-label="${t('remove')}"
                      onclick="delPhoto('${x.id}')">✕</button>
            </div>`,
          )
          .join('')}
      </div>
      ${
        D.pf.length >= MAX_PORTFOLIO
          ? `<p class="mt-4 text-sm">${t('portfolioFull')}</p>`
          : `<label class="dropzone ${D.busy ? 'is-busy' : ''}"
                    ondragover="event.preventDefault();this.classList.add('is-over')"
                    ondragleave="this.classList.remove('is-over')"
                    ondrop="dropPhotos(event)">
               <span class="dropzone__icon" aria-hidden="true">📸</span>
               <span class="font-semibold">${D.busy ? t('uploadingN', D.progress[0], D.progress[1]) : t('portfolioDrop')}</span>
               <span class="text-sm opacity-75">${t('portfolioDropHint')}</span>
               <input type="file" accept="image/*" multiple class="sr-only" onchange="addPhotos(this.files)" />
             </label>`
      }
      ${msgHtml()}
      <p class="mt-3 text-sm opacity-60">${t('portfolioNote')}</p>`
  }

  if (D.tab === 'account') {
    return `
      <p class="text-sm">${t('deleteWarn')}</p>
      <form class="mt-4 space-y-3" onsubmit="deleteAccount(event)">
        ${PwInput(`id="dpw" placeholder="${t('password')}" required`)}
        <label class="flex items-start gap-2 text-sm">
          <input type="checkbox" required class="mt-1 accent-brand" />${t('deleteConfirm')}
        </label>
        <button class="btn !bg-red-600" ${D.busy ? 'disabled' : ''}>${D.busy ? t('uploading') : t('deleteButton')}</button>
        ${msgHtml()}
      </form>`
  }

  if (D.tab === 'reviews') {
    return D.rv.length
      ? D.rv
          .map(
            (r) => `
            <div class="mb-2 rounded-2xl bg-cream p-4">
              <p>${'⭐'.repeat(r.rating)} ${esc(r.comment)}</p>
              <p class="mt-1 text-sm opacity-60">${esc(r.reviewer_name || t('anonymous'))}</p>
            </div>`,
          )
          .join('')
      : `<p class="text-sm opacity-70">${t('noReviews')}</p>`
  }

  // Get verified
  const st = p.verification_status
  if (p.verified || st === 'approved') {
    return `<div class="rounded-2xl bg-cream p-4">${t('verifyApproved')}</div>`
  }
  if (st === 'pending') {
    return `<div class="rounded-2xl bg-cream p-4">${t('verifySubmitted')}</div>`
  }
  return `
    ${st === 'rejected' ? `<p class="mb-3 text-sm text-red-600">${t('verifyRejected')}</p>` : ''}
    <p class="mb-4 text-sm">${t('verifyInfo')}</p>
    <form class="space-y-3" onsubmit="submitVerify(event)">
      <label class="block text-sm">${t('cnicFront')}
        <input id="cf" type="file" accept="image/*" required class="inp mt-1" />
      </label>
      <label class="block text-sm">${t('cnicBack')}
        <input id="cb" type="file" accept="image/*" required class="inp mt-1" />
      </label>
      <button class="btn" ${D.busy ? 'disabled' : ''}>${D.busy ? t('uploading') : t('submitVerify')}</button>
      ${msgHtml()}
    </form>`
}

// Side menu + the open tab
function dash() {
  if (D.loading) {
    $('dash').innerHTML = `<p class="p-8 md:col-span-2">${t('loading')}</p>`
    return
  }
  const menu = DASH_TABS.map(
    ([id, key]) => `
      <button onclick="D.tab='${id}';D.ok=false;D.msg='';dash()"
              class="whitespace-nowrap rounded-xl px-4 py-2 text-start ${D.tab === id ? 'bg-brand text-white' : 'hover:bg-cream'}">
        ${t(key)}
      </button>`,
  ).join('')

  const title = t(DASH_TABS.find(([id]) => id === D.tab)[1])

  $('dash').innerHTML = `
    <nav class="card flex h-fit gap-2 overflow-x-auto md:flex-col">
      ${menu}
      ${D.isAdmin ? `<a href="#/admin" class="whitespace-nowrap rounded-xl px-4 py-2 hover:bg-cream">Admin</a>` : ''}
      <button onclick="logout()" class="whitespace-nowrap rounded-xl px-4 py-2 text-start text-red-600 hover:bg-cream">
        ${t('logout')}
      </button>
    </nav>
    <main class="card min-h-96">
      <h1 class="mb-4 text-3xl font-bold">${title}</h1>
      ${dashBody()}
    </main>`
}

// ---------- Dashboard actions (all saved to Supabase) ----------
async function saveProfile(e) {
  e.preventDefault()
  const p = D.p
  const phone = normPhone(p.phone)
  D.ok = false
  D.msg = ''
  if (!phone) D.msg = t('badPhone')
  else if (!p.cats.length) D.msg = t('chooseSkill')
  else if (!p.area) D.msg = t('yourAreaPh')
  if (D.msg) return dash()

  const { error } = await sb
    .from('sellers')
    .update({ name: p.name.trim(), phone, area: p.area, bio: p.bio.trim(), cats: p.cats })
    .eq('id', D.uid)
  if (error) D.msg = t('saveError')
  else {
    D.ok = true
    PH.name = p.name.trim()
    PH.cat = p.cats[0]
    p.phone = showPhone(phone)
    loadVendors()
    navUid = null // refresh the name and colour in the header
    sb.auth.getSession().then(({ data }) => syncAuthNav(data.session))
  }
  dash()
}

async function addService(e) {
  e.preventDefault()
  D.msg = ''
  const { data, error } = await sb
    .from('services')
    .insert({ seller_id: D.uid, name: $('sn').value.trim(), price: Math.round(+$('sp').value) })
    .select('id,name,price')
    .single()
  if (error) D.msg = t('saveError')
  else {
    D.sv.push(data)
    loadVendors()
  }
  dash()
}

async function delService(id) {
  const { error } = await sb.from('services').delete().eq('id', id)
  if (!error) {
    D.sv = D.sv.filter((s) => s.id !== id)
    loadVendors()
  }
  dash()
}

// Adds portfolio photos (from the file picker or drag and drop), one at a time
async function addPhotos(fileList) {
  const files = [...fileList]
    .filter((f) => f.type.startsWith('image/'))
    .slice(0, MAX_PORTFOLIO - D.pf.length)
  if (!files.length || D.busy) return
  D.busy = true
  D.msg = ''
  for (const [i, file] of files.entries()) {
    D.progress = [i + 1, files.length]
    dash()
    try {
      const blob = await shrink(file, 1200, 0.8)
      const path = `${D.uid}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`
      const up = await sb.storage.from('portfolio').upload(path, blob, { contentType: 'image/jpeg' })
      if (up.error) throw up.error
      const row = await sb.from('portfolio_images').insert({ seller_id: D.uid, path }).select('id,path').single()
      if (row.error) throw row.error
      D.pf.push(row.data)
    } catch (err) {
      console.error(err)
      D.msg = t('uploadError')
    }
  }
  D.busy = false
  dash()
}

// Photos dropped onto the dashed box
function dropPhotos(e) {
  e.preventDefault()
  e.currentTarget.classList.remove('is-over')
  addPhotos(e.dataTransfer.files)
}

async function delPhoto(id) {
  const x = D.pf.find((p) => p.id === id)
  if (!x || !confirm(t('removePhotoAsk'))) return
  await sb.storage.from('portfolio').remove([x.path])
  const { error } = await sb.from('portfolio_images').delete().eq('id', id)
  if (!error) D.pf = D.pf.filter((p) => p.id !== id)
  dash()
}

// ==========================================================
// PROFILE PHOTO (sellers and customers)
// PH holds who is changing her photo and where to redraw afterwards.
// The photo is cut square, shrunk to 400px and stored in the public
// "avatars" bucket; set_my_avatar() (avatars.sql) saves the path.
// ==========================================================
let PH = { uid: null, name: '', cat: null, path: '', busy: false, msg: '', redraw: () => {} }

// The "Profile photo" box shown on the dashboard and the customer account page
function photoPanel() {
  const url = PH.path ? avatarUrl(PH.path) : ''
  return `
    <div id="phbox" class="photo-panel">
      ${Av({ name: PH.name, cat: PH.cat, avatar: url }, 96)}
      <div class="min-w-0">
        <p class="font-semibold">${t('profilePhoto')}</p>
        <p class="text-sm opacity-75">${t('profilePhotoHelp')}</p>
        <div class="mt-2 flex flex-wrap gap-2">
          <label class="btn !py-1.5 text-sm ${PH.busy ? 'is-busy' : ''}">
            ${PH.busy ? t('uploading') : PH.path ? t('changePhoto') : t('addPhoto')}
            <input type="file" accept="image/*" class="sr-only" onchange="setAvatar(this)" />
          </label>
          ${
            PH.path && !PH.busy
              ? `<button type="button" class="btn-o !py-1.5 text-sm" onclick="removeAvatar()">${t('removePhoto')}</button>`
              : ''
          }
        </div>
        ${PH.msg ? `<p role="alert" class="mt-2 text-sm text-red-600">${esc(PH.msg)}</p>` : ''}
      </div>
    </div>`
}

// After a change: update the open page, seller cards and the header button
function avatarSaved(path) {
  PH.path = path
  loadVendors()
  navUid = null // makes the header button reload her photo
  sb.auth.getSession().then(({ data }) => syncAuthNav(data.session))
}

async function setAvatar(input) {
  const file = input.files[0]
  input.value = '' // so she can pick the same file again later
  if (!file || PH.busy) return
  PH.busy = true
  PH.msg = ''
  PH.redraw()

  const oldPath = PH.path
  try {
    const blob = await squareCrop(file, 400, 0.85)
    const path = `${PH.uid}/avatar-${Date.now()}.jpg` // new name every time, so no stale cached photo
    const up = await sb.storage.from('avatars').upload(path, blob, { contentType: 'image/jpeg' })
    if (up.error) throw up.error
    const r = await sb.rpc('set_my_avatar', { p_path: path })
    if (r.error) {
      await sb.storage.from('avatars').remove([path])
      throw r.error
    }
    if (oldPath) sb.storage.from('avatars').remove([oldPath]).then(() => {}) // tidy up the old file
    avatarSaved(path)
  } catch (err) {
    console.error(err)
    PH.msg = t('photoError')
  }
  PH.busy = false
  PH.redraw()
}

async function removeAvatar() {
  if (!PH.path || PH.busy || !confirm(t('removePhotoAsk'))) return
  PH.busy = true
  PH.msg = ''
  PH.redraw()

  const r = await sb.rpc('set_my_avatar', { p_path: null })
  if (r.error) {
    console.error(r.error)
    PH.msg = t('photoError')
  } else {
    await sb.storage.from('avatars').remove([PH.path])
    avatarSaved('')
  }
  PH.busy = false
  PH.redraw()
}

// CNIC photos go to a PRIVATE bucket. Customers can never see them.
async function submitVerify(e) {
  e.preventDefault()
  const files = [$('cf').files[0], $('cb').files[0]]
  D.busy = true
  D.msg = ''
  dash()
  try {
    const stamp = Date.now()
    const paths = []
    for (const [i, file] of files.entries()) {
      const blob = await shrink(file, 1600, 0.85)
      const path = `${D.uid}/${i ? 'back' : 'front'}-${stamp}.jpg`
      const up = await sb.storage.from('cnic').upload(path, blob, { contentType: 'image/jpeg' })
      if (up.error) throw up.error
      paths.push(path)
    }
    const r = await sb.rpc('submit_verification', { p_front: paths[0], p_back: paths[1] })
    if (r.error) throw r.error
    D.p.verification_status = 'pending'
  } catch (err) {
    console.error(err)
    D.msg = t('uploadError')
  }
  D.busy = false
  dash()
}

// ==========================================================
// DELETE MY ACCOUNT
// Re-checks her password, removes her photos, then deletes her login.
// The database removes her profile, services, portfolio list and reviews with it.
// ==========================================================
async function deleteAccount(e) {
  e.preventDefault()
  const password = $('dpw').value
  const fail = (m) => {
    D.msg = m
    D.busy = false
    dash()
  }
  D.busy = true
  D.msg = ''
  dash()

  const me = await sb.auth.getUser()
  if (me.error || !me.data.user) return fail(t('deleteError'))
  const check = await sb.auth.signInWithPassword({ email: me.data.user.email, password })
  if (check.error) return fail(t('wrongPassword'))

  // Photos first (they cannot be removed once the login is gone)
  for (const bucket of ['portfolio', 'cnic', 'avatars']) {
    const l = await sb.storage.from(bucket).list(D.uid, { limit: 100 })
    if (l.error) return fail(t('deleteError'))
    const names = (l.data || []).map((f) => `${D.uid}/${f.name}`)
    if (names.length) {
      const r = await sb.storage.from(bucket).remove(names)
      if (r.error) return fail(t('deleteError'))
    }
  }

  const r = await sb.rpc('delete_my_account')
  if (r.error) return fail(t('deleteError'))

  await sb.auth.signOut({ scope: 'local' })
  alert(t('deleteDone'))
  await loadVendors()
  location.hash = '#/'
}

// ==========================================================
// CUSTOMER ACCOUNTS (#/join and #/account)
// Customers only need an account to leave reviews.
// ==========================================================
function Join() {
  return `
    <div class="mx-auto max-w-md px-4 py-12">
      <form id="jf" class="card space-y-4" onsubmit="joinCustomer(event)">
        <h1 class="text-3xl font-bold">${t('customerJoinTitle')}</h1>
        <p class="text-sm opacity-80">${t('customerJoinText')}</p>
        <input class="inp" name="name" dir="auto" maxlength="60" minlength="2" placeholder="${t('fullName')}" required />
        <input class="inp" name="email" type="email" dir="auto" placeholder="${t('email')}" required />
        ${PwInput(`name="password" minlength="6" placeholder="${t('passwordPh')}" required`)}
        <p id="err" role="alert" class="text-sm text-red-600"></p>
        <button class="btn w-full">${t('createAccount')}</button>
        <p class="text-center text-sm">
          ${t('haveAccount')} <a href="#/login" class="font-semibold text-brand">${t('navLogin')}</a>
        </p>
      </form>
    </div>`
}

async function joinCustomer(e) {
  e.preventDefault()
  const form = e.target
  const f = new FormData(form)
  const btn = form.querySelector('button:not(.pw-toggle)')
  btn.disabled = true
  const { data, error } = await sb.auth.signUp({
    email: String(f.get('email')).trim(),
    password: String(f.get('password')),
    options: {
      emailRedirectTo: location.origin + location.pathname,
      data: { name: String(f.get('name')).trim(), role: 'customer' },
    },
  })
  if (error || data.user?.identities?.length === 0) {
    btn.disabled = false
    console.error('Customer signup error:', error)
    const msg = error?.message || ''
    const taken = data?.user?.identities?.length === 0 || /registered/i.test(msg)
    $('err').textContent = taken ? t('emailTaken') : t('signupError') + (msg ? ` [${msg}]` : '')
    return
  }
  if (data.session) location.hash = afterLoginPath()
  else
    form.innerHTML = `
      <h1 class="text-3xl font-bold">${t('checkEmail')}</h1>
      <p>${t('checkEmailText')}</p>`
}

function Account() {
  return `<div id="acc" class="mx-auto max-w-xl px-4 py-12"></div>`
}

async function accountLoad() {
  const { data } = await sb.auth.getSession()
  if (!data.session) {
    location.hash = '#/login'
    return
  }
  const uid = data.session.user.id
  const c = await sb.from('customers').select('name,avatar_path').eq('id', uid).maybeSingle()
  if (!$('acc')) return
  if (!c.data) {
    location.hash = '#/dashboard' // sellers have their own dashboard
    return
  }
  PH = {
    uid,
    name: c.data.name,
    cat: null,
    path: c.data.avatar_path || '',
    busy: false,
    msg: '',
    redraw: () => {
      if ($('phbox')) $('phbox').outerHTML = photoPanel() // redraw only the photo box, not the delete form
    },
  }
  $('acc').innerHTML = `
    <div class="card space-y-4">
      <h1 class="text-3xl font-bold">${t('accountHello', esc(c.data.name))}</h1>
      ${photoPanel()}
      <p class="text-sm">${esc(data.session.user.email)}</p>
      <p class="text-sm opacity-80">${t('accountText')}</p>
      <div class="flex flex-wrap gap-2">
        <a href="#/browse" class="btn">${t('navBrowse')}</a>
        <button class="btn-o" onclick="logout()">${t('logout')}</button>
      </div>
    </div>
    <form class="card mt-6 space-y-3" onsubmit="deleteCustomerAccount(event)">
      <h2 class="text-xl font-semibold">${t('deleteButton')}</h2>
      <p class="text-sm">${t('deleteWarnCustomer')}</p>
      ${PwInput(`id="dpw" placeholder="${t('password')}" required`)}
      <label class="flex items-start gap-2 text-sm">
        <input type="checkbox" required class="mt-1 accent-brand" />${t('deleteConfirm')}
      </label>
      <button class="btn !bg-red-600">${t('deleteButton')}</button>
      <p id="err" role="alert" class="text-sm text-red-600"></p>
    </form>`
}

async function deleteCustomerAccount(e) {
  e.preventDefault()
  const password = $('dpw').value
  const btn = e.target.querySelector('button:not(.pw-toggle)')
  btn.disabled = true
  const fail = (m) => {
    btn.disabled = false
    $('err').textContent = m
  }
  const me = await sb.auth.getUser()
  if (me.error || !me.data.user) return fail(t('deleteError'))
  const check = await sb.auth.signInWithPassword({ email: me.data.user.email, password })
  if (check.error) return fail(t('wrongPassword'))
  // Her profile photo first (it cannot be removed once the login is gone)
  const uid = me.data.user.id
  const l = await sb.storage.from('avatars').list(uid, { limit: 100 })
  if (l.error) return fail(t('deleteError'))
  const names = (l.data || []).map((f) => `${uid}/${f.name}`)
  if (names.length) await sb.storage.from('avatars').remove(names)

  const r = await sb.rpc('delete_my_account')
  if (r.error) return fail(t('deleteError'))
  await sb.auth.signOut({ scope: 'local' })
  alert(t('deleteDone'))
  await loadVendors()
  location.hash = '#/'
}

// ==========================================================
// FORGOT / RESET PASSWORD
// 1. #/forgot  she enters her email and gets a link
// 2. the link opens the site, Supabase signs her in for password reset only,
//    and we show #/reset where she chooses a new password
// ==========================================================
function Forgot() {
  return `
    <div class="mx-auto max-w-md px-4 py-12">
      <form id="ff" class="card space-y-4" onsubmit="sendReset(event)">
        <h1 class="text-3xl font-bold">${t('forgotTitle')}</h1>
        <p class="text-sm opacity-80">${t('forgotText')}</p>
        <input class="inp" name="email" type="email" dir="auto" placeholder="${t('email')}" required />
        <p id="err" role="alert" class="text-sm text-red-600"></p>
        <p id="ok" role="status" class="text-sm text-green-700"></p>
        <button class="btn w-full">${t('sendLink')}</button>
        <p class="text-center text-sm">
          <a href="#/login" class="font-semibold text-brand">${t('navLogin')}</a>
        </p>
      </form>
    </div>`
}

async function sendReset(e) {
  e.preventDefault()
  const btn = e.target.querySelector('button:not(.pw-toggle)')
  btn.disabled = true
  $('err').textContent = ''
  const email = String(new FormData(e.target).get('email')).trim()
  const { error } = await sb.auth.resetPasswordForEmail(email, {
    redirectTo: location.origin + location.pathname,
  })
  btn.disabled = false
  // Same message whether or not the email exists, so nobody can probe for accounts
  if (error) $('err').textContent = t('resetError')
  else $('ok').textContent = t('resetSent')
}

function Reset() {
  return `
    <div class="mx-auto max-w-md px-4 py-12">
      <form id="rf" class="card space-y-4" onsubmit="doReset(event)">
        <h1 class="text-3xl font-bold">${t('resetTitle')}</h1>
        ${PwInput(`name="p1" minlength="6" placeholder="${t('newPasswordPh')}" required`)}
        ${PwInput(`name="p2" minlength="6" placeholder="${t('confirmPasswordPh')}" required`)}
        <p id="err" role="alert" class="text-sm text-red-600"></p>
        <button class="btn w-full">${t('savePassword')}</button>
      </form>
    </div>`
}

async function doReset(e) {
  e.preventDefault()
  const f = new FormData(e.target)
  const p1 = String(f.get('p1'))
  if (p1 !== String(f.get('p2'))) return ($('err').textContent = t('passwordMismatch'))
  const { data } = await sb.auth.getSession()
  if (!data.session) return ($('err').textContent = t('resetExpired'))
  const btn = e.target.querySelector('button:not(.pw-toggle)')
  btn.disabled = true
  const { error } = await sb.auth.updateUser({ password: p1 })
  if (error) {
    btn.disabled = false
    $('err').textContent = t('resetError')
    return
  }
  alert(t('resetDone'))
  location.hash = '#/dashboard'
}

// ==========================================================
// ADMIN SCREEN  (#/admin)
// Only works for accounts listed in the "admins" table (see supabase/admin.sql).
// All data comes through admin_* database functions that re-check admin rights,
// so opening this page without being an admin shows nothing.
// ==========================================================
let A

const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB')
const adminEmpty = (text) => `<p class="text-sm opacity-70">${text}</p>`

function Admin() {
  A = { tab: 'verify', loading: true, msg: '', q: '', urls: {}, pending: [], sellers: [], reviews: [], reports: [] }
  return `<div id="adm" class="mx-auto max-w-5xl px-4 py-8"></div>`
}

// Loads everything (called on open and again after every action)
async function adminLoad() {
  const { data } = await sb.auth.getSession()
  if (!data.session) {
    location.hash = '#/login'
    return
  }
  const who = await sb.rpc('is_admin')
  if (!$('adm')) return
  if (who.error || who.data !== true) {
    $('adm').innerHTML = `<p class="p-8 text-center">You do not have access to this page.</p>`
    return
  }
  const [pe, se, rv, rp] = await Promise.all([
    sb.rpc('admin_pending'),
    sb.rpc('admin_sellers'),
    sb.rpc('admin_reviews'),
    sb.rpc('admin_reports'),
  ])
  if (!$('adm')) return
  const bad = [pe, se, rv, rp].find((r) => r.error)
  if (bad) A.msg = 'Could not load: ' + bad.error.message

  A.pending = pe.data || []
  A.sellers = se.data || []
  A.reviews = rv.data || []
  A.reports = rp.data || []

  // Temporary (10 minute) links to the private CNIC photos
  A.urls = {}
  const paths = A.pending.flatMap((x) => [x.cnic_front_path, x.cnic_back_path]).filter(Boolean)
  if (paths.length) {
    const su = await sb.storage.from('cnic').createSignedUrls(paths, 600)
    ;(su.data || []).forEach((x) => {
      if (x.signedUrl) A.urls[x.path] = x.signedUrl
    })
  }
  A.loading = false
  admin()
}

function cnicImg(path) {
  const url = A.urls[path]
  return url
    ? `<a href="${esc(url)}" target="_blank" rel="noopener"><img src="${esc(url)}" alt="CNIC" class="h-40 rounded-xl border object-cover" /></a>`
    : `<span class="text-sm opacity-70">photo missing</span>`
}

function adminBody() {
  if (A.tab === 'verify') {
    return A.pending.length
      ? A.pending
          .map(
            (x) => `
            <div class="card">
              <p class="font-semibold">${esc(x.name)}</p>
              <p class="text-sm opacity-70">${esc(x.phone)} · ${esc(x.area)} · joined ${fmtDate(x.created_at)}</p>
              <div class="mt-3 flex flex-wrap gap-3">${cnicImg(x.cnic_front_path)}${cnicImg(x.cnic_back_path)}</div>
              <p class="mt-3 text-xs opacity-70">Check that the name on the CNIC matches, then decide. The photos are deleted after your decision.</p>
              <div class="mt-3 flex gap-2">
                <button class="btn !py-1.5 text-sm" onclick="adminVerify('${x.id}','approved')">Approve</button>
                <button class="btn-o !py-1 text-sm" onclick="adminVerify('${x.id}','rejected')">Reject</button>
              </div>
            </div>`,
          )
          .join('')
      : adminEmpty('Nobody is waiting for verification.')
  }

  if (A.tab === 'sellers') {
    return `
      <input class="inp" placeholder="Search name, email or phone" value="${q(A.q)}"
             oninput="A.q=this.value;$('slist').innerHTML=sellerRows()" />
      <div id="slist" class="space-y-3">${sellerRows()}</div>`
  }

  if (A.tab === 'reviews') {
    return A.reviews.length
      ? A.reviews
          .map(
            (r) => `
            <div class="card !p-4 ${r.hidden ? 'opacity-60' : ''}">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p>${'⭐'.repeat(r.rating)} ${esc(r.comment)}</p>
                  <p class="mt-1 text-sm opacity-70">
                    ${esc(r.reviewer_name || 'Anonymous')} on
                    <a href="#/vendor/${r.seller_id}" class="text-brand">${esc(r.seller_name)}</a>
                    · ${fmtDate(r.created_at)}${r.hidden ? ' · HIDDEN' : ''}
                  </p>
                </div>
                <button class="btn-o !py-1 text-sm"
                  onclick="adminDo('admin_set_review_hidden',{p_review:'${r.id}',p_hidden:${!r.hidden}})">
                  ${r.hidden ? 'Show' : 'Hide'}
                </button>
              </div>
            </div>`,
          )
          .join('')
      : adminEmpty('No reviews yet.')
  }

  // reports
  return A.reports.length
    ? A.reports
        .map(
          (r) => `
          <div class="card !p-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <a href="#/vendor/${r.seller_id}" class="font-semibold text-brand">${esc(r.seller_name)}</a>
                <p class="text-sm opacity-70">Reported ${fmtDate(r.created_at)}${r.reason ? ': ' + esc(r.reason) : ''}${r.seller_active ? '' : ' · already hidden'}</p>
              </div>
              <div class="flex gap-2">
                <button class="btn-o !py-1 text-sm"
                  onclick="adminDo('admin_dismiss_report',{p_report:'${r.id}'})">Dismiss</button>
                ${r.seller_active ? `<button class="btn !py-1.5 text-sm"
                  onclick="adminDo('admin_set_active',{p_seller:'${r.seller_id}',p_active:false},'Hide this seller from the website?')">Hide seller</button>` : ''}
              </div>
            </div>
          </div>`,
        )
        .join('')
    : adminEmpty('No reports.')
}

function sellerRows() {
  const s = A.q.trim().toLowerCase()
  const rows = A.sellers
    .filter((x) => !s || [x.name, x.email, x.phone].join(' ').toLowerCase().includes(s))
    .slice(0, 100)
  if (!rows.length) return adminEmpty('No sellers found.')
  return rows
    .map(
      (x) => `
      <div class="card !p-4 ${x.active ? '' : 'opacity-60'}">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <a href="#/vendor/${x.id}" class="font-semibold text-brand">${esc(x.name)}</a>
            <p class="text-sm opacity-70">${esc(x.email)} · ${esc(x.phone)} · ${esc(x.area)}</p>
            <p class="mt-1 text-xs">
              ${x.verified ? '✓ verified · ' : ''}${x.verification_status === 'pending' ? '⏳ pending · ' : ''}${x.active ? '' : '🚫 hidden · '}
              ⭐ ${x.reviews_count ? x.rating : '–'} (${x.reviews_count}) · 👁 ${x.views} · 💬 ${x.contact_clicks} · joined ${fmtDate(x.created_at)}
            </p>
          </div>
          <div class="flex gap-2">
            ${x.verified ? `<button class="btn-o !py-1 text-sm"
              onclick="adminVerify('${x.id}','none','Remove the verified badge?')">Remove badge</button>` : ''}
            <button class="btn-o !py-1 text-sm"
              onclick="adminDo('admin_set_active',{p_seller:'${x.id}',p_active:${!x.active}},'${x.active ? 'Hide this seller from the website?' : ''}')">
              ${x.active ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
      </div>`,
    )
    .join('')
}

function admin() {
  if (A.loading) {
    $('adm').innerHTML = `<p class="p-8 text-center">${t('loading')}</p>`
    return
  }
  const tabs = [
    ['verify', `Verifications (${A.pending.length})`],
    ['sellers', `Sellers (${A.sellers.length})`],
    ['reviews', 'Reviews'],
    ['reports', `Reports (${A.reports.length})`],
  ]
  $('adm').innerHTML = `
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold">Admin</h1>
      <a href="#/dashboard" class="text-sm text-brand">My dashboard</a>
    </div>
    <div class="mt-4 flex gap-2 overflow-x-auto">
      ${tabs
        .map(
          ([id, label]) => `
          <button onclick="A.tab='${id}';A.msg='';admin()"
                  class="whitespace-nowrap rounded-xl px-4 py-2 ${A.tab === id ? 'bg-brand text-white' : 'card !p-2 !px-4'}">${label}</button>`,
        )
        .join('')}
    </div>
    ${A.msg ? `<p role="alert" class="mt-3 text-sm text-red-600">${esc(A.msg)}</p>` : ''}
    <div class="mt-4 space-y-3">${adminBody()}</div>`
}

// Approve / reject / remove badge. CNIC photos are deleted after the decision.
async function adminVerify(id, status, ask) {
  if (ask && !confirm(ask)) return
  if (status === 'rejected' && !confirm('Reject this verification?')) return
  const item = A.pending.find((x) => x.id === id)
  const r = await sb.rpc('admin_set_verification', { p_seller: id, p_status: status })
  if (r.error) {
    A.msg = 'Action failed: ' + r.error.message
    return admin()
  }
  const files = item ? [item.cnic_front_path, item.cnic_back_path].filter(Boolean) : []
  if (files.length) await sb.storage.from('cnic').remove(files)
  A.msg = ''
  loadVendors()
  adminLoad()
}

// Any other admin action (hide seller, hide review, dismiss report)
async function adminDo(fn, args, ask) {
  if (ask && !confirm(ask)) return
  const r = await sb.rpc(fn, args)
  A.msg = r.error ? 'Action failed: ' + r.error.message : ''
  loadVendors()
  adminLoad()
}

// ==========================================================
// NOT FOUND PAGE + ROUTER (decides which page to show)
// ==========================================================
const NotFound = () =>
  `<p class="p-20 text-center">${t('notFound')} <a href="#/" class="text-brand">${t('goHome')}</a></p>`

let ready = false // becomes true once sellers have loaded

function route() {
  if (!ready) return
  const [path, qs] = (location.hash.slice(1) || '/').split('?')
  const sp = new URLSearchParams(qs || '')
  const p = path.split('/').filter(Boolean)

  if (!p.length) app.innerHTML = Landing()
  else if (p[0] === 'browse') app.innerHTML = Browse(sp.get('cat') || '', sp.get('area') || '')
  else if (p[0] === 'skill') app.innerHTML = Browse(p[1])
  else if (p[0] === 'vendor') app.innerHTML = Profile(p[1])
  else if (p[0] === 'login') app.innerHTML = Login()
  else if (p[0] === 'signup' && p[1] === 'seller') app.innerHTML = Signup()
  else if (p[0] === 'signup') app.innerHTML = SignupChoice()
  else if (p[0] === 'dashboard') app.innerHTML = Dashboard()
  else if (p[0] === 'join') app.innerHTML = Join()
  else if (p[0] === 'account') app.innerHTML = Account()
  else if (p[0] === 'forgot') app.innerHTML = Forgot()
  else if (p[0] === 'reset') app.innerHTML = Reset()
  else if (p[0] === 'admin') app.innerHTML = Admin()
  else app.innerHTML = NotFound()

  if ($('list')) list()
  if ($('sf')) sf()
  if ($('dash')) dashLoad()
  if ($('adm')) adminLoad()
  if ($('acc')) accountLoad()
  if ($('rf')) {
    sb.auth.getSession().then(({ data }) => {
      if (!data.session) $('err').textContent = t('resetExpired')
    })
  }
  if ($('revs')) profileExtras()
  else viewed = null
  if ($('lf')) {
    // Already signed in? Skip the login page.
    sb.auth.getSession().then(({ data }) => {
      if (data.session) location.hash = '#/dashboard'
    })
  }
  scrollTo(0, 0)
}

// Re-draws the open page in the new language WITHOUT losing what the
// person has already done (typed form values, filters, open dashboard tab).
// Called by the language switch in settings.js.
function rerender() {
  renderNav()
  if ($('sf')) {
    S.f = { ...S.f, ...Object.fromEntries(new FormData($('sf'))) }
    return sf()
  }
  if ($('dash')) return dash()
  if ($('adm')) return admin()
  if ($('list')) {
    app.innerHTML = Browse(F.c, F.a, F)
    return list()
  }
  route()
}

// Coming back from the email-confirmation link (?code=...): clean the URL
// and open the dashboard.
// ---------- Header account button: avatar + name (like the seller cards) ----------
// Logged-in people see only this button; Log in / Sign up are hidden (see the <style> in index.html).
let navInfo = null // { name, tint }
let navUid = null
try {
  navInfo = JSON.parse(localStorage.getItem('skillsora-nav') || 'null') // remembered, so it shows instantly
} catch (e) {}

function renderNav() {
  const a = $('navDash')
  if (!a) return
  const name = navInfo?.name || ''
  const av = $('navAv')
  if (navInfo?.avatar) {
    av.innerHTML = `<img src="${q(navInfo.avatar)}" alt="" class="h-full w-full object-cover" />`
    av.style.background = 'transparent'
  } else {
    av.textContent = name ? Array.from(name)[0].toUpperCase() : ''
    av.style.background = navInfo?.tint || 'rgb(var(--brand))'
    av.style.color = navInfo?.tint ? 'rgb(var(--plum))' : '#fff'
  }
  $('navName').textContent = name
  a.title = t('navDashboard')
  a.setAttribute('aria-label', name ? `${name}, ${t('navDashboard')}` : t('navDashboard'))
}

// Finds the name (seller or customer) and, for sellers, her skill colour
async function loadNavUser(session) {
  const uid = session.user.id
  let info = null
  const s = await sb.from('sellers').select('name,cats,avatar_path').eq('id', uid).maybeSingle()
  if (s.data) {
    const c = cat(s.data.cats[0])
    info = {
      name: s.data.name,
      tint: c ? c.bg : null,
      avatar: s.data.avatar_path ? avatarUrl(s.data.avatar_path) : '',
    }
  } else {
    const c = await sb.from('customers').select('name,avatar_path').eq('id', uid).maybeSingle()
    if (c.data) info = { name: c.data.name, avatar: c.data.avatar_path ? avatarUrl(c.data.avatar_path) : '' }
  }
  if (!info) info = { name: (session.user.email || '').split('@')[0] } // e.g. an admin-only account
  navInfo = info
  try {
    localStorage.setItem('skillsora-nav', JSON.stringify(info))
  } catch (e) {}
  renderNav()
}

function syncAuthNav(session) {
  document.documentElement.setAttribute('data-auth', session ? 'in' : 'out')
  if (!session) {
    navUid = null
    navInfo = null
    try {
      localStorage.removeItem('skillsora-nav')
    } catch (e) {}
    return
  }
  if (navUid !== session.user.id) {
    navUid = session.user.id
    setTimeout(() => loadNavUser(session), 0) // never call the database inside the auth callback itself
  }
}
sb.auth.getSession().then(({ data }) => syncAuthNav(data.session))
renderNav()

sb.auth.onAuthStateChange((event, session) => {
  syncAuthNav(session)
  // Coming back from the "reset password" email
  if (event === 'PASSWORD_RECOVERY') {
    history.replaceState(null, '', location.pathname)
    location.hash = '#/reset'
    return
  }
  if (event === 'SIGNED_IN' && new URLSearchParams(location.search).has('code')) {
    history.replaceState(null, '', location.pathname)
    location.hash = afterLoginPath()
  }
})

addEventListener('hashchange', route)

// Start: load sellers first, then show the page
app.innerHTML = `<p class="p-20 text-center">${t('loading')}</p>`
loadVendors().then((ok) => {
  if (!ok) console.error('Could not load sellers. Check config.js and the Supabase setup.')
  ready = true
  route()
})
