const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Hero interactive image slider
const heroSlider = document.getElementById('heroSlider');
const heroSlides = document.getElementById('heroSlides');
if (heroSlider && heroSlides) {
  const slides = Array.from(heroSlides.querySelectorAll('.hero-slide'));
  const dotsWrap = document.getElementById('heroDots');
  const captionEl = document.getElementById('heroSlideCaption');
  const subEl = document.getElementById('heroSlideSub');
  const progressBar = document.getElementById('heroProgressBar');
  const prevBtn = heroSlider.querySelector('.slider-prev');
  const nextBtn = heroSlider.querySelector('.slider-next');
  let index = 0;
  let timer = null;
  let startX = 0;
  let dragging = false;

  if (dotsWrap) {
    dotsWrap.innerHTML = slides.map((_, i) =>
      `<button type="button" class="slider-dot${i === 0 ? ' active' : ''}" aria-label="Show image ${i + 1} of ${slides.length}"></button>`
    ).join('');
  }
  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.slider-dot')) : [];

  function resetProgress() {
    if (!progressBar) return;
    progressBar.style.animation = 'none';
    void progressBar.offsetWidth;
    progressBar.style.animation = 'sliderProgress 4.5s linear forwards';
  }

  function go(nextIdx) {
    index = (nextIdx + slides.length) % slides.length;
    heroSlides.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    if (captionEl && slides[index].dataset.label) {
      captionEl.textContent = slides[index].dataset.label;
    }
    if (subEl && slides[index].dataset.sub) {
      subEl.textContent = slides[index].dataset.sub;
    }
    resetProgress();
  }

  function startAuto() {
    stopAuto();
    resetProgress();
    timer = setInterval(() => go(index + 1), 4500);
  }
  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
    if (progressBar) progressBar.style.animation = 'none';
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { go(index - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { go(index + 1); startAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { go(i); startAuto(); }));

  heroSlider.addEventListener('mouseenter', stopAuto);
  heroSlider.addEventListener('mouseleave', startAuto);

  // Touch & mouse swipe support
  heroSlider.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    stopAuto();
  }, { passive: true });
  heroSlider.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 36) go(diff < 0 ? index + 1 : index - 1);
    startAuto();
  }, { passive: true });

  heroSlider.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    dragging = true;
    startX = e.clientX;
    stopAuto();
  });
  window.addEventListener('pointerup', e => {
    if (!dragging) return;
    dragging = false;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 40) go(diff < 0 ? index + 1 : index - 1);
    startAuto();
  });

  go(0);
  startAuto();
}

// Previous work gallery filter
const grid = document.getElementById('workGrid');
if (grid) {
  fetch('assets/work-gallery.json').then(r => r.json()).then(groups => {
    const filters = document.getElementById('filters');
    let active = 'all';
    filters.innerHTML = `<button class="filter active" data-filter="all">All models <span>${groups.length}</span></button>` + groups.map(g => `<button class="filter" data-filter="${encodeURIComponent(g.model)}">${g.model}<span>${g.images.length}</span></button>`).join('');
    function render() {
      const visible = active === 'all' ? groups : groups.filter(g => g.model === decodeURIComponent(active));
      grid.innerHTML = visible.flatMap(g => g.images.map(im => `<article class="work-card"><a href="${im.src}" target="_blank" rel="noopener" aria-label="View ${g.model} previous work image"><img src="${im.src}" alt="${im.alt}" loading="lazy"></a><div class="work-model"><span>${g.model}</span><small>MSI FITMENT</small></div></article>`)).join('');
      filters.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b.dataset.filter === active));
    }
    filters.addEventListener('click', e => {
      const b = e.target.closest('.filter');
      if (!b) return;
      active = b.dataset.filter;
      render();
    });
    render();
  }).catch(() => {
    grid.innerHTML = '<p class="loading-note">Previous work gallery could not be loaded. Please refresh the page.</p>';
  });
}

// Contact form WhatsApp builder
const form = document.querySelector('[data-whatsapp-form]');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const phone = data.get('phone') || '';
    const model = data.get('model') || '';
    const need = data.get('need') || '';
    const msg = `Hello Mahavir Seat Industries, my name is ${name}. My contact number is ${phone}. Car model: ${model}. I am interested in: ${need}. Please share details.`;
    window.open('https://wa.me/919927662233?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
}

// Image zoom lightbox for outlet cover photos
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
if (lightbox && lightboxImg) {
  const closeBox = () => {
    lightbox.classList.remove('open');
    setTimeout(() => {
      lightbox.hidden = true;
      lightboxImg.src = '';
    }, 180);
  };
  document.querySelectorAll('[data-zoom-img]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const img = el.querySelector('img');
      lightboxImg.src = el.getAttribute('href') || (img ? img.src : '');
      lightboxImg.alt = img ? img.alt : '';
      if (lightboxCaption) lightboxCaption.textContent = el.dataset.caption || '';
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add('open'));
    });
  });
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target === lightboxImg || e.target.closest('.lightbox-close')) {
      closeBox();
    }
  });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !lightbox.hidden) closeBox();
  });
}
