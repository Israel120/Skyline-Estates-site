// ======= DATA =======
const properties = [
  { id:1, type:'buy', badge:'Featured', img:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', price:'₦680,000,000', per:'', name:'Waterfront Duplex Villa', loc:'Banana Island, Lagos', beds:5, baths:6, area:'850 sqm' },
  { id:2, type:'rent', badge:'Rent', img:'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', price:'₦4,500,000', per:'/month', name:'Modern 3‑Bed Penthouse', loc:'Victoria Island, Lagos', beds:3, baths:3, area:'320 sqm' },
  { id:3, type:'buy', badge:'New', img:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80', price:'₦285,000,000', per:'', name:'Contemporary Detached Home', loc:'Ikoyi, Lagos', beds:4, baths:5, area:'600 sqm' },
  { id:4, type:'shortlet', badge:'Short-let', img:'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', price:'₦180,000', per:'/night', name:'Luxury Pool‑Side Apartment', loc:'Lekki Phase 1, Lagos', beds:2, baths:2, area:'180 sqm' },
  { id:5, type:'buy', badge:'Featured', img:'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80', price:'₦450,000,000', per:'', name:'Palatial Corner Mansion', loc:'Old Ikoyi, Lagos', beds:6, baths:7, area:'1,200 sqm' },
  { id:6, type:'rent', badge:'Rent', img:'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80', price:'₦2,800,000', per:'/month', name:'Executive 2‑Bed Serviced Apt', loc:'Oniru Estate, Lagos', beds:2, baths:2, area:'150 sqm' },
];

const agents = [
  { name:'Adaeze Okonkwo', role:'Senior Property Consultant', img:'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80', sold:84, rating:'4.9', years:8 },
  { name:'Emeka Chukwudi', role:'Luxury Homes Specialist', img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', sold:62, rating:'4.8', years:6 },
  { name:'Fatima Al-Hassan', role:'Investment Property Advisor', img:'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80', sold:97, rating:'5.0', years:11 },
  { name:'Tunde Adeyemi', role:'Commercial Real Estate', img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80', sold:53, rating:'4.7', years:5 },
];

const testimonials = [
  { stars:5, text:'Luxora made the whole process of buying our first home in Lagos completely stress‑free. Adaeze walked us through every step and we got a great deal on our Lekki duplex.', name:'Chidi & Ngozi Obi', role:'First‑time buyers, Lekki', img:'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=100&q=80' },
  { stars:5, text:'As a diaspora investor, I was nervous about buying property in Nigeria remotely. The Luxora team handled everything virtually — documentation, inspection, the lot. Absolutely recommend.', name:'Seun Adeleke', role:'Investor, London', img:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80' },
  { stars:5, text:'We sold our Victoria Island apartment in just 3 weeks above asking price. The marketing was exceptional and Emeka was available whenever we needed him. Outstanding service.', name:'Mr & Mrs Badmus', role:'Property sellers, VI', img:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80' },
  { stars:5, text:'The short-let apartment we found through Luxora was exactly as advertised — immaculate, secure and perfectly located. The booking process took less than 10 minutes. Will use again.', name:'Amara Nwosu', role:'Short‑let tenant', img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
];

// ======= RENDER LISTINGS =======
function renderListings(filter = 'all') {
  const grid = document.getElementById('listingsGrid');
  const filtered = filter === 'all' ? properties : properties.filter(p => p.type === filter);
  grid.innerHTML = filtered.map(p => `
    <div class="prop-card reveal">
      <div class="prop-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="prop-badge ${p.badge === 'Featured' ? 'featured' : p.badge === 'New' ? 'new' : p.type}">${p.badge}</div>
        <button class="prop-fav" onclick="toggleFav(this)" aria-label="Save property"><i class="fas fa-heart"></i></button>
      </div>
      <div class="prop-body">
        <div class="prop-price">${p.price}<span>${p.per}</span></div>
        <div class="prop-name">${p.name}</div>
        <div class="prop-loc"><i class="fas fa-location-dot"></i>${p.loc}</div>
        <div class="prop-divider"></div>
        <div class="prop-features">
          <div class="prop-feat"><i class="fas fa-bed"></i>${p.beds} Beds</div>
          <div class="prop-feat"><i class="fas fa-shower"></i>${p.baths} Baths</div>
          <div class="prop-feat"><i class="fas fa-vector-square"></i>${p.area}</div>
        </div>
      </div>
    </div>
  `).join('');
  // Re-trigger observer for new cards
  observeReveal();
}

function toggleFav(btn) {
  btn.classList.toggle('active');
}

// ======= FILTER TABS =======
document.getElementById('filterTabs').addEventListener('click', e => {
  const tab = e.target.closest('.filter-tab');
  if (!tab) return;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  renderListings(tab.dataset.filter);
});

// ======= RENDER AGENTS =======
function renderAgents() {
  document.getElementById('agentsGrid').innerHTML = agents.map(a => `
    <div class="agent-card reveal">
      <div class="agent-img-wrap">
        <img src="${a.img}" alt="${a.name}" loading="lazy">
        <div class="agent-badge"></div>
      </div>
      <div class="agent-name">${a.name}</div>
      <div class="agent-role">${a.role}</div>
      <div class="agent-stats">
        <div class="agent-stat"><div class="agent-stat-num">${a.sold}</div><div class="agent-stat-label">Sold</div></div>
        <div class="agent-stat"><div class="agent-stat-num">${a.rating}</div><div class="agent-stat-label">Rating</div></div>
        <div class="agent-stat"><div class="agent-stat-num">${a.years}yr</div><div class="agent-stat-label">Exp.</div></div>
      </div>
      <div class="agent-divider"></div>
      <div class="agent-contact">
        <button class="agent-btn primary"><i class="fab fa-whatsapp"></i> WhatsApp</button>
        <button class="agent-btn"><i class="fas fa-envelope"></i> Email</button>
      </div>
    </div>
  `).join('');
}

// ======= TESTIMONIALS =======
let testiIdx = 0;
function renderTestimonials() {
  const track = document.getElementById('testiTrack');
  track.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="stars">${'★'.repeat(t.stars)}</div>
      <div class="testimonial-text">"${t.text}"</div>
      <div class="testimonial-author">
        <img src="${t.img}" alt="${t.name}" loading="lazy">
        <div>
          <div class="testimonial-author-name">${t.name}</div>
          <div class="testimonial-author-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
  renderDots();
}

function renderDots() {
  const dots = document.getElementById('testiDots');
  dots.innerHTML = testimonials.map((_,i) => `<div class="testi-dot${i===testiIdx?' active':''}" onclick="goTesti(${i})"></div>`).join('');
}

function goTesti(idx) {
  const track = document.getElementById('testiTrack');
  const cardW = track.children[0]?.offsetWidth || 0;
  const gap = 24;
  testiIdx = Math.max(0, Math.min(idx, testimonials.length - 1));
  const maxOffset = (testimonials.length - 1) * (cardW + gap);
  const offset = Math.min(testiIdx * (cardW + gap), maxOffset);
  track.style.transform = `translateX(-${offset}px)`;
  renderDots();
}

document.getElementById('testiPrev').addEventListener('click', () => goTesti(testiIdx - 1));
document.getElementById('testiNext').addEventListener('click', () => goTesti(testiIdx + 1));
setInterval(() => goTesti((testiIdx + 1) % testimonials.length), 5000);

// ======= CALCULATOR =======
function formatNGN(n) {
  return '₦' + Math.round(n).toLocaleString('en-NG');
}
function updateCalc() {
  const price = parseFloat(document.getElementById('calcPrice').value) || 0;
  const dp = parseFloat(document.getElementById('calcDP').value) / 100;
  const rate = parseFloat(document.getElementById('calcRate').value) / 100 / 12;
  const months = parseInt(document.getElementById('calcTerm').value) * 12;

  document.getElementById('dpPct').textContent = Math.round(dp * 100);

  const downPay = price * dp;
  const loan = price - downPay;
  let monthly = 0;
  if (rate > 0 && months > 0) {
    monthly = loan * (rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
  }
  const totalInterest = (monthly * months) - loan;

  document.getElementById('calcMonthly').textContent = formatNGN(monthly);
  document.getElementById('calcInterest').textContent = formatNGN(totalInterest);
  document.getElementById('calcLoan').textContent = formatNGN(loan);
  document.getElementById('calcDPVal').textContent = formatNGN(downPay);
}
['calcPrice','calcRate','calcTerm'].forEach(id => document.getElementById(id).addEventListener('input', updateCalc));
updateCalc();

// ======= NAV =======
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

// Search tabs
document.querySelectorAll('.search-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ======= SCROLL REVEAL =======
function observeReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
}

// ======= COUNTER ANIMATION =======
function animateCounters() {
  document.querySelectorAll('.count').forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}
const heroObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateCounters(); heroObserver.disconnect(); }
}, { threshold: 0.3 });
heroObserver.observe(document.querySelector('.hero-stats'));

// ======= HERO BG TRANSITION =======
const heroBg = document.getElementById('heroBg');
const heroImg = new Image();
heroImg.onload = () => heroBg.classList.add('loaded');
heroImg.src = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80';

// ======= INIT =======
renderListings();
renderAgents();
renderTestimonials();
observeReveal();


