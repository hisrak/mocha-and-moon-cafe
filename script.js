/*
  MOCHA & MOON - script.js
  Sections:  1 Data (menu + reviews)   2 Helpers           3 Intro animation
             4 Header + progress bar   5 Featured + Menu   6 Reviews slider
             7 Booking form            8 Nav highlight + scroll reveal
             9 Image editor
  To change the menu or reviews, only edit section 1.
*/

/* ===== 1. DATA | START: menu items and reviews. Each menu item uses the photo images/menu-<id>.jpg. feat:1 = shown in "Featured today". Each review uses images/<img>.jpg ===== */
const MENU = [
  { id: 'latte',      cat: 'coffee',    name: 'Cocoa Latte',            price: 650, feat: 1, desc: 'Espresso and steamed milk, dusted with cocoa.' },
  { id: 'cappuccino', cat: 'coffee',    name: 'Cappuccino',             price: 600, desc: 'Equal parts espresso, milk and thick foam.' },
  { id: 'flatwhite',  cat: 'coffee',    name: 'Flat White',             price: 550, desc: 'A double shot with silky microfoam.' },
  { id: 'icedlatte',  cat: 'beverages', name: 'Iced Latte',             price: 650, feat: 1, desc: 'Cold espresso poured over milk and ice.' },
  { id: 'croissant',  cat: 'food',      name: 'Almond Croissant',       price: 450, feat: 1, desc: 'Baked each morning with almond cream.' },
  { id: 'toast',      cat: 'food',      name: 'Cheesy Baked Toast',     price: 750, desc: 'Thick toast baked golden with melted cheese.' },
  { id: 'buns',       cat: 'food',      name: 'Fresh Baked Buns',       price: 250, desc: 'Soft, warm and straight from the oven.' },
  { id: 'brownie',    cat: 'desserts',  name: 'Chocolate Brownie',      price: 380, desc: 'Dense, fudgy and made with dark chocolate.' },
  { id: 'cookies',    cat: 'desserts',  name: 'Chocolate Chip Cookies', price: 300, desc: 'Crisp edges, soft middle, big chocolate chunks.' }
  // To add a menu item: add a line like above, then put its photo in images/ as menu-<id>.jpg
  // (for a Tea tab, add items with cat: 'tea' and a <button data-filter="tea"> in index.html)
];
const REVIEWS = [
  { img: 'areeba-review', name: 'Areeba Khan', role: 'Student',  text: 'The karak is the best in the city and the ambience is perfect for studying. I am here every week.' },
  { img: 'hamza-review',  name: 'Hamza Ali',   role: 'Designer', text: 'Their almond croissants are gone by noon for a reason. Warm staff and a calm room. Go early.' },
  { img: 'sara-review',   name: 'Sara Ahmed',  role: 'Nurse',    text: 'Good coffee, kind people, and still open when I finish my late shift. It feels like a second home.' }
];
/* ===== 1. DATA | END ===== */

/* ===== 2. HELPERS | START: small functions used everywhere below ===== */
const $ = id => document.getElementById(id);                          // shortcut for getElementById
const root = document.documentElement;                                // the <html> element
const ic = name => `<svg class="ic"><use href="#i-${name}"/></svg>`;  // makes an icon
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Makes an <img> tag for a photo in the images folder. If the file is missing, the img is removed so the placeholder shows.
const photo = (file, alt, w = 640, h = 480) => `<img src="images/${file}.jpg" alt="${alt}" width="${w}" height="${h}" loading="lazy" onerror="this.remove()">`;
// Remember each slot's alt text, and remove images that already failed to load
document.querySelectorAll('.ph').forEach(ph => { const i = ph.querySelector('img'); if (i) ph.dataset.alt = i.alt; });
document.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth === 0) i.remove(); });
// Small message at the bottom of the screen
function toast(message) {
  const t = $('toast');
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2800);
}
/* ===== 2. HELPERS | END ===== */

/* ===== 3. INTRO ANIMATION | START: (the logo pops in via CSS) puts the name on screen letter by letter, then slides the dark screen up and starts the page ===== */
const NAME = 'Mocha & Moon';
[...NAME].forEach((ch, i) => {
  const span = document.createElement('span');
  span.textContent = ch === ' ' ? '\u00A0' : ch;      // keep spaces visible
  if (ch === '&') span.className = 'amp';             // the & gets the mocha colour
  span.style.animationDelay = (0.7 + i * 0.08) + 's'; // letters start after the logo has popped in, each a little later
  $('introName').appendChild(span);
});
const introTime = reduceMotion ? 300 : 700 + NAME.length * 80 + 1500;   // how long the intro lasts (ms)
setTimeout(() => {
  $('intro').classList.add('done');   // slide the dark screen up
  root.classList.add('ready');        // start the hero animations + allow scrolling
  setTimeout(() => $('intro').remove(), 1000);
}, introTime);
/* ===== 3. INTRO ANIMATION | END ===== */

/* ===== 4. HEADER + PROGRESS BAR | START: shadow and progress line while scrolling, phone menu open/close ===== */
const header = $('header'), menuBtn = $('menuBtn'), progress = $('progress');
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 20);
  const max = root.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
menuBtn.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
$('nav').addEventListener('click', e => {            // close the phone menu after choosing a link
  if (e.target.tagName === 'A') { header.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }
});
/* ===== 4. HEADER + PROGRESS BAR | END ===== */

/* ===== 5. FEATURED + MENU | START: builds the featured tiles and menu cards from the MENU list ===== */
// 5a. Featured tiles (items with feat:1)
function renderFeatured() {
  $('featured').innerHTML = MENU.filter(m => m.feat).map(m => `
    <article class="tile reveal">
      <figure class="ph" data-label="images/menu-${m.id}.jpg">${photo('menu-' + m.id, m.name)}</figure>
      <div class="tile-body"><div><h3>${m.name}</h3><span>Rs ${m.price}</span></div><a class="go" href="#menu" aria-label="See ${m.name} on the menu">${ic('arrow')}</a></div>
    </article>`).join('');
  watchReveals($('featured'));
}
// 5b. Menu cards for one category ('all' shows everything)
function renderMenu(filter) {
  const list = filter === 'all' ? MENU : MENU.filter(m => m.cat === filter);
  $('items').innerHTML = list.map((m, i) => `
    <article class="card" style="animation-delay:${i * 70}ms"><div class="card-in">
      <figure class="ph" data-label="images/menu-${m.id}.jpg">${photo('menu-' + m.id, m.name)}
        <span class="price">Rs ${m.price}</span>
        <button class="heart" aria-pressed="false" aria-label="Save ${m.name} to favourites">${ic('heart')}</button>
      </figure>
      <div class="card-body"><h3>${m.name}</h3><p>${m.desc}</p></div>
    </div></article>`).join('');
  applySavedImages($('items'));
}
// 5c. Category buttons
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed', false); });
  tab.classList.add('active');
  tab.setAttribute('aria-pressed', true);
  renderMenu(tab.dataset.filter);
}));
// 5d. Heart buttons (favourites) - one listener for all cards
document.addEventListener('click', e => {
  const heart = e.target.closest('.heart');
  if (heart) heart.setAttribute('aria-pressed', heart.getAttribute('aria-pressed') !== 'true');
});
/* ===== 5. FEATURED + MENU | END ===== */

/* ===== 6. REVIEWS SLIDER | START: shows one review picture at a time, changes with arrows, dots or every 7 seconds ===== */
const quote = $('quote'), dots = $('dots');
let current = 0, timer;
dots.innerHTML = REVIEWS.map((_, i) => `<button aria-label="Review ${i + 1}" data-i="${i}"></button>`).join('');
function showReview(i) {
  current = (i + REVIEWS.length) % REVIEWS.length;       // loop around at the ends
  const r = REVIEWS[current];
  // The review text is inside the picture, so it is also put in the alt text for screen readers
  quote.innerHTML = `<figure class="ph swap" data-label="images/${r.img}.jpg">${photo(r.img, `Review by ${r.name}, ${r.role}: ${r.text}`, 1100, 733)}</figure>`;
  dots.querySelectorAll('button').forEach((d, k) => d.setAttribute('aria-current', k === current));
  applySavedImages(quote);
}
function startAutoPlay() {
  clearInterval(timer);
  if (!reduceMotion) timer = setInterval(() => showReview(current + 1), 7000);
}
$('prev').addEventListener('click', () => { showReview(current - 1); startAutoPlay(); });
$('next').addEventListener('click', () => { showReview(current + 1); startAutoPlay(); });
dots.addEventListener('click', e => { if (e.target.dataset.i) { showReview(+e.target.dataset.i); startAutoPlay(); } });
/* ===== 6. REVIEWS SLIDER | END ===== */

/* ===== 7. BOOKING FORM | START: checks name, email and date, then shows a thank-you message (nothing is sent anywhere yet) ===== */
const form = $('form'), formMsg = $('formMsg'), dateInput = $('date');
dateInput.min = new Date().toISOString().split('T')[0];   // no dates in the past
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = form.elements;
  const problems = [
    f.name.value.trim() === '',
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value),
    !f.date.value || f.date.value < dateInput.min
  ];
  [f.name, f.email, f.date].forEach((field, i) => field.classList.toggle('invalid', problems[i]));
  if (problems.some(Boolean)) {
    formMsg.className = 'full err';
    formMsg.textContent = 'Please enter your name, a valid email and a date from today onwards.';
    return;
  }
  formMsg.className = 'full';
  formMsg.textContent = `Thanks, ${f.name.value.trim()}! We have your request for ${f.guests.value} on ${f.date.value}. We will confirm by email.`;
  form.reset();
  f.guests.value = '2';
});
/* ===== 7. BOOKING FORM | END ===== */

/* ===== 8. NAV HIGHLIGHT + SCROLL REVEAL | START ===== */
// 8a. Highlights the nav link of the section you are looking at
const navLinks = [...document.querySelectorAll('#nav a:not(.btn)')];
const sectionWatcher = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) sectionWatcher.observe(s); });
// 8b. Elements with class "reveal" fade in when they scroll into view
const revealWatcher = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); revealWatcher.unobserve(en.target); }
}), { threshold: 0.15 });
function watchReveals(scope = document) { scope.querySelectorAll('.reveal').forEach(el => revealWatcher.observe(el)); }
/* ===== 8. NAV HIGHLIGHT + SCROLL REVEAL | END ===== */

/* ===== 9. IMAGE EDITOR | START: "Edit images" button -> click any picture -> choose a file from your computer -> it replaces that picture.
   Pictures are resized and saved in this browser (localStorage), so they stay after refresh on THIS computer only.
   For a permanent change for everyone, put the file in the images folder instead. To remove this feature, delete this section and the .editor block in index.html. ===== */
const SAVE_PREFIX = 'mm-img:';                       // every saved picture is stored as "mm-img:images/hero-1.jpg"
const fileInput = document.createElement('input');   // hidden file chooser
fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.hidden = true;
document.body.appendChild(fileInput);
let chosenSlot = null;                               // the picture box that was clicked

// 9a. Puts a picture (data URL) into a slot, creating the <img> if it was removed
function setSlotImage(slot, src) {
  let img = slot.querySelector('img');
  if (!img) { img = document.createElement('img'); img.alt = slot.dataset.alt || 'Photo'; slot.prepend(img); }
  img.src = src;
}
// 9b. Loads saved pictures into every slot inside "scope" (called again after cards are re-drawn)
function applySavedImages(scope = document) {
  scope.querySelectorAll('.ph[data-label]').forEach(slot => {
    try { const saved = localStorage.getItem(SAVE_PREFIX + slot.dataset.label); if (saved) setSlotImage(slot, saved); } catch (e) { /* storage blocked: ignore */ }
  });
}
// 9c. Shrinks a big photo to max 1200px so it fits in browser storage
function shrinkImage(file, max = 1200) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = reject;
    img.src = url;
  });
}
// 9d. Edit mode on/off
$('editBtn').addEventListener('click', () => {
  const on = document.body.classList.toggle('editing');
  $('editBtn').setAttribute('aria-pressed', on);
  $('editBtn').textContent = on ? 'Done' : 'Edit images';
  toast(on ? 'Edit mode on: click any picture' : 'Edit mode off');
});
// 9e. In edit mode, clicking a picture opens the file chooser
document.addEventListener('click', e => {
  if (!document.body.classList.contains('editing')) return;
  const slot = e.target.closest('.ph');
  if (!slot) return;
  e.preventDefault();
  chosenSlot = slot;
  fileInput.click();
}, true);
// 9f. When a file is chosen: shrink it, show it, save it
fileInput.addEventListener('change', async () => {
  const file = fileInput.files[0];
  fileInput.value = '';
  if (!file || !chosenSlot) return;
  const key = chosenSlot.dataset.label;
  try {
    const data = await shrinkImage(file);
    document.querySelectorAll('.ph').forEach(slot => { if (slot.dataset.label === key) setSlotImage(slot, data); });  // same photo used twice? update both
    try { localStorage.setItem(SAVE_PREFIX + key, data); toast('Photo changed and saved in this browser'); }
    catch (e) { toast('Photo changed, but it is too big to remember after refresh'); }
  } catch (e) { toast('That file could not be read as a picture'); }
});
// 9g. Reset button: forget all saved pictures
$('resetBtn').addEventListener('click', () => {
  try { Object.keys(localStorage).filter(k => k.startsWith(SAVE_PREFIX)).forEach(k => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
  location.reload();
});
/* ===== 9. IMAGE EDITOR | END ===== */

/* ===== START PAGE | everything above is defined, now draw the first content ===== */
renderFeatured();
renderMenu('coffee');
showReview(0);
startAutoPlay();
applySavedImages();
watchReveals();
