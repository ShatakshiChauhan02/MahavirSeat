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
