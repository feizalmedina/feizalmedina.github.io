
  /* ===== BILINGUAL (IND / ENG) ===== */
  let currentLang = localStorage.getItem('porto_lang') || 'id';
  const ORIG_UI = {
    nav: [...document.querySelectorAll('.nav-links a')].map(a => a.textContent),
    hireMe: document.querySelector('.nav-cta').textContent,
    badge1: document.querySelector('.badge.b1').lastChild.textContent,
    badge2: document.querySelector('.badge.b2').textContent,
    heroDesc: document.querySelector('.hero-desc').innerHTML,
    btnProj: document.querySelector('.hero .btn.primary').textContent,
    btnContact: document.querySelectorAll('.hero .btn')[1].textContent,
    techLabel: document.querySelector('#teknologi .sec-label').textContent,
    aboutLabel: document.querySelectorAll('#softskills .sec-label')[0].textContent,
    aboutParas: [...document.querySelectorAll('.about-text p')].map(p => p.textContent),
    softLabel: document.querySelectorAll('#softskills .sec-label')[1].textContent,
    softSkills: [...document.querySelectorAll('.soft span')].map(s => s.textContent),
    histLabel: document.querySelector('#riwayat .sec-label').textContent,
    histTitle: document.querySelector('#riwayat .sec-title').textContent,
    histSub: document.querySelector('#riwayat > .container > p.muted').textContent,
    tabs: {
      work: document.querySelector('.tab[data-tab="work"]').textContent,
      edu: document.querySelector('.tab[data-tab="edu"]').textContent,
      org: document.querySelector('.tab[data-tab="org"]').textContent,
      cert: document.querySelector('.tab[data-tab="cert"]').textContent
    },
    projLabel: document.querySelector('#proyek .sec-label').textContent,
    projTitle: document.querySelector('#proyek .sec-title').textContent,
    projSub: document.querySelector('#proyek > .container > p.muted').textContent,
    contactLabel: document.querySelector('#kontak .sec-label').textContent,
    contactDesc: document.querySelector('#kontak .contact > p').textContent,
    sendEmail: document.querySelector('#kontak .btn.primary').lastChild.textContent
  };

  function getItem(k, i) {
    const base = DATA[k][i];
    if (currentLang === 'en' && window.I18N_EN && I18N_EN.data[k] && I18N_EN.data[k][i]) {
      return Object.assign({}, base, I18N_EN.data[k][i]);
    }
    return base;
  }

  function applyLang(lang) {
    currentLang = (lang === 'en') ? 'en' : 'id';
    localStorage.setItem('porto_lang', currentLang);
    document.documentElement.lang = currentLang;
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === currentLang));

    const t = (currentLang === 'en' && window.I18N_EN) ? I18N_EN.ui : ORIG_UI;
    document.querySelectorAll('.nav-links a').forEach((a, idx) => { if (t.nav[idx]) a.textContent = t.nav[idx]; });
    document.querySelector('.nav-cta').textContent = t.hireMe;
    document.querySelector('.badge.b1').lastChild.textContent = t.badge1;
    document.querySelector('.badge.b2').textContent = t.badge2;
    document.querySelector('.hero-desc').innerHTML = t.heroDesc;
    document.querySelector('.hero .btn.primary').textContent = t.btnProj;
    document.querySelectorAll('.hero .btn')[1].textContent = t.btnContact;
    document.querySelector('#teknologi .sec-label').textContent = t.techLabel;
    document.querySelectorAll('#softskills .sec-label')[0].textContent = t.aboutLabel;
    document.querySelectorAll('.about-text p').forEach((p, idx) => { if (t.aboutParas[idx]) p.textContent = t.aboutParas[idx]; });
    document.querySelectorAll('#softskills .sec-label')[1].textContent = t.softLabel;
    document.querySelectorAll('.soft span').forEach((s, idx) => { if (t.softSkills[idx]) s.textContent = t.softSkills[idx]; });
    document.querySelector('#riwayat .sec-label').textContent = t.histLabel;
    document.querySelector('#riwayat .sec-title').textContent = t.histTitle;
    document.querySelector('#riwayat > .container > p.muted').textContent = t.histSub;
    ['work', 'edu', 'org', 'cert'].forEach(k => {
      document.querySelector('.tab[data-tab="' + k + '"]').textContent = t.tabs[k];
    });
    document.querySelector('#proyek .sec-label').textContent = t.projLabel;
    document.querySelector('#proyek .sec-title').textContent = t.projTitle;
    document.querySelector('#proyek > .container > p.muted').textContent = t.projSub;
    document.querySelector('#kontak .sec-label').textContent = t.contactLabel;
    document.querySelector('#kontak .contact > p').textContent = t.contactDesc;
    document.querySelector('#kontak .btn.primary').lastChild.textContent = t.sendEmail;

    renderAll();
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }
  
/* ===== RENDER ===== */
  const esc = s => String(s ?? '');
   function imgBox(it) {
    return `<div class="img${it.small ? ' small' : ''}">${it.img ? `<img src="${it.img}" alt="${esc(it.title)}">` : esc(it.label || 'Gambar')}</div>`;
  }
  function linkHtml(it) {
    const links = [];
    if (it.url) links.push(`<a class="link" href="${it.url}" target="_blank" rel="noopener">${esc(it.urlLabel) || it.url.replace(/^https?:\/\//, '')} ↗</a>`);
    if (it.codeUrl) {
      const codeLbl = currentLang === 'en' ? 'View Code' : 'Lihat Kode';
      links.push(`<a class="link" href="${it.codeUrl}" target="_blank" rel="noopener">${codeLbl} ↗</a>`);
    }
    if (it.link) {
      const lbl = (currentLang === 'en' && it.linkLabel === 'Lihat Sertifikat') ? 'View Certificate' : (it.linkLabel || (currentLang === 'en' ? 'View' : 'Lihat'));
      links.push(`<a class="link" href="${it.link}" target="_blank" rel="noopener">${lbl} ↗</a>`);
    }
    if (links.length) return `<div style="display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;">${links.join('')}</div>`;
    if (it.url === '') return `<div class="link none">${currentLang === 'en' ? 'URL not provided' : 'URL belum diisi'}</div>`;
    return '';
  }
  function cardHtml(it, k, i) {
    const hasMore = !['edu', 'cert'].includes(k);
    const more = `${it.date ? `<div class="date">${it.date}</div>` : ''}${it.details.length ? `<ul class="det">${it.details.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}`;
    return `<article class="card reveal r-up" data-k="${k}" data-i="${i}">
      ${imgBox(it)}
      <span class="tag">${esc(it.tag)}</span>
      <h3>${esc(it.title)}</h3>
      <div class="meta">${esc(it.org)}</div>
      <p class="short">${esc(it.short)}</p>
      ${linkHtml(it) ? `<div>${linkHtml(it)}</div>` : ''}
      ${hasMore ? `<div class="more">${more}</div>
      <button class="more-btn">${currentLang === 'en' ? 'Show more' : 'Show more'}</button>` : ''}
      
    </article>`;
  }
  function renderAll() {
    ['work', 'edu', 'org', 'cert'].forEach(k => {
      document.getElementById(k).innerHTML = DATA[k].map((_, i) => cardHtml(getItem(k, i), k, i)).join('');
    });
    document.getElementById('proj').innerHTML = DATA.proj.map((_, i) => cardHtml(getItem('proj', i), 'proj', i)).join('');
  }
  renderAll();
  document.getElementById('track').innerHTML += document.getElementById('track').innerHTML;

  /* Gulir halus saat klik menu/tombol anchor; biarkan scroll mouse/trackpad memakai compositor native */
  let raf = null;
  const clampY = y => Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, y));
  function smoothTo(y) {
    if (raf) cancelAnimationFrame(raf);
    const startY = scrollY;
    const destY = clampY(y);
    const dist = destY - startY;
    if (Math.abs(dist) < 1) return;
    const dur = Math.min(700, Math.max(320, Math.abs(dist) * 0.45));
    const t0 = performance.now();
    const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    function step(now) {
      const p = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, startY + dist * ease(p));
      raf = p < 1 ? requestAnimationFrame(step) : null;
    }
    raf = requestAnimationFrame(step);
  }
  addEventListener('wheel', () => { if (raf) { cancelAnimationFrame(raf); raf = null; } }, { passive: true });
  addEventListener('touchstart', () => { if (raf) { cancelAnimationFrame(raf); raf = null; } }, { passive: true });

  /* ===== INTERAKSI ===== */
  const modal = document.getElementById('modal');
  // Lightbox: foto diperbesar utuh (tidak terpotong)
  document.body.insertAdjacentHTML('beforeend', `
    <div id="lightbox">
      <div class="lb-inner">
        <button class="lb-close" aria-label="Tutup">&#10005;</button>
        <button class="lb-btn lb-prev" aria-label="Sebelumnya">&#8249;</button>
        <img src="" alt="">
        <button class="lb-btn lb-next" aria-label="Berikutnya">&#8250;</button>
        <div class="lb-title"></div>
        <div class="lb-count"></div>
      </div>
    </div>`);
  const lightbox = document.getElementById('lightbox');
  let lbList = [], lbIndex = 0;
  function lbShow(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    lightbox.querySelector('img').src = lbList[lbIndex];
    lightbox.querySelector('.lb-count').textContent = (lbIndex + 1) + ' / ' + lbList.length;
  }
  function openLightbox(list, i, title) {
    lbList = list;
    lightbox.querySelector('.lb-title').textContent = title;
    lbShow(i);
    lightbox.classList.toggle('single', list.length < 2);
    lightbox.classList.add('on');
  }
  // Slider foto di popup (jika item punya lebih dari satu foto di kolom imgs)
  function mediaHtml(it, k) {
    const list = it.imgs && it.imgs.length ? it.imgs : (it.img ? [it.img] : []);
    if (list.length <= 1) return imgBox(it);
    const canZoom = !['work', 'org', 'proj'].includes(k);
    return `<div class="slider" data-i="0" data-list="${encodeURIComponent(JSON.stringify(list))}" data-title="${esc(it.title)}">
      <div class="slides">${list.map(src => `<div class="slide"><img${canZoom ? ' class="zoomable" title="Klik untuk memperbesar"' : ''} src="${src}" alt=""></div>`).join('')}</div>
      <button class="sl-btn sl-prev" aria-label="Sebelumnya">&#8249;</button>
      <button class="sl-btn sl-next" aria-label="Berikutnya">&#8250;</button>
      <div class="dots-row">${list.map((_, k) => `<button class="dot-btn${k === 0 ? ' on' : ''}" data-k="${k}" aria-label="Foto ${k + 1}"></button>`).join('')}</div>
    </div>`;
  }
  function slideTo(sl, i) {
    const n = sl.querySelectorAll('.slide').length;
    i = (i + n) % n;
    sl.dataset.i = i;
    sl.querySelector('.slides').style.transform = `translateX(-${i * 100}%)`;
    sl.querySelectorAll('.dot-btn').forEach((d, k) => d.classList.toggle('on', k === i));
  }

  function openModal(it, k) {
    modal.dataset.k = k || '';
    document.getElementById('modal-body').innerHTML = `${mediaHtml(it, k)}
      <span class="tag">${esc(it.tag)}</span><h3>${esc(it.title)}</h3>
      <div class="meta">${esc(it.org)}</div>
      ${it.date ? `<div class="date" style="margin-top:.6rem">${it.date}</div>` : ''}
      ${it.details.length ? `<ul class="det">${it.details.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}
      ${linkHtml(it)}`;
    modal.classList.add('on');
  }
  function closeModal() { modal.classList.remove('on'); }

  document.addEventListener('click', e => {
    const langBtn = e.target.closest('.lang-btn');
    if (langBtn) { applyLang(langBtn.dataset.lang); return; }
    // Slider foto di popup
    const sl = e.target.closest('.slider');
    if (sl) {
      if (e.target.closest('img.zoomable')) {
        openLightbox(JSON.parse(decodeURIComponent(sl.dataset.list)), +sl.dataset.i, sl.dataset.title);
        return;
      }
      if (e.target.closest('.sl-prev')) slideTo(sl, +sl.dataset.i - 1);
      else if (e.target.closest('.sl-next')) slideTo(sl, +sl.dataset.i + 1);
      else { const dot = e.target.closest('.dot-btn'); if (dot) slideTo(sl, +dot.dataset.k); }
      return;
    }
    // Lightbox terbuka: hanya kontrolnya yang aktif
    if (lightbox.classList.contains('on')) {
      if (e.target.closest('.lb-prev')) lbShow(lbIndex - 1);
      else if (e.target.closest('.lb-next')) lbShow(lbIndex + 1);
      else if (e.target.closest('.lb-close') || e.target === lightbox) lightbox.classList.remove('on');
      return;
    }
    // Tombol tab
    const tab = e.target.closest('.tab');
    if (tab) {
      document.querySelectorAll('.tab').forEach(b => b.classList.remove('on'));
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('on'));
      tab.classList.add('on');
      document.getElementById(tab.dataset.tab).classList.add('on');
      return;
    }
    // Show more / show less
    const more = e.target.closest('.more-btn');
    if (more) {
      const card = more.closest('.card');
      card.classList.toggle('open');
      more.textContent = card.classList.contains('open') ? 'Show less' : 'Show more';
      return;
    }
    // Menu: scroll ke bagian dengan benar (dikurangi tinggi navbar)
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
      const id = anchor.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (target) {
        e.preventDefault();
        smoothTo(target.getBoundingClientRect().top + scrollY - 70);
      }
      return;
    }
    // Link eksternal di dalam kartu: biarkan terbuka
    if (e.target.closest('a')) return;
    // Foto pada tab Pengalaman, Organisasi, dan Proyek tidak bisa diklik
    if (e.target.closest('#work .img, #org .img, #proj .img')) return;
    // Klik foto di kartu: buka tampilan penuh (lightbox)
    const cardImg = e.target.closest('.card[data-k] .img img');
    if (cardImg) {
      const it = getItem(cardImg.closest('.card').dataset.k, cardImg.closest('.card').dataset.i);
      const list = it.imgs && it.imgs.length ? it.imgs : [it.img];
      openLightbox(list, Math.max(0, list.indexOf(it.img)), it.title);
      return;
    }
    // Klik kartu: tampilkan popup detail
    const card = e.target.closest('.card[data-k]');
    if (card) { openModal(getItem(card.dataset.k, card.dataset.i), card.dataset.k); return; }
    // Tutup popup
    if (e.target === modal || e.target.closest('.close')) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (lightbox.classList.contains('on')) {
      if (e.key === 'Escape') lightbox.classList.remove('on');
      if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
      if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
      return;
    }
    if (e.key === 'Escape') closeModal();
  });

  // Loading
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('hide'), 800));
  setTimeout(() => loader.classList.add('hide'), 3000);

  // Menu aktif saat scroll (dihitung dari posisi bagian, termasuk bagian paling bawah)
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const secIds = ['tentang', 'teknologi', 'riwayat', 'proyek', 'kontak'];
  const secs = secIds.map(id => document.getElementById(id));
  let ticking = false;
  function setActive() {
    ticking = false;
    let cur = secs[0];
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) cur = secs[secs.length - 1];
    else secs.forEach(s => { if (s.getBoundingClientRect().top <= 120) cur = s; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur.id));
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(setActive); } }, { passive: true });
  addEventListener('resize', setActive);
  setActive();

  // Animasi muncul saat scroll
  const obs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  }), { threshold: 0.05, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = ((i % 4) * 0.08) + 's';
    obs.observe(el);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  // Navbar hilang saat scroll, muncul lagi saat berhenti
  const navEl = document.querySelector('nav');
  let hideT = null;
  addEventListener('scroll', () => {
    if (scrollY < 80) { navEl.classList.remove('nav-hide'); return; }
    navEl.classList.add('nav-hide');
    clearTimeout(hideT);
    hideT = setTimeout(() => navEl.classList.remove('nav-hide'), 250);
  }, { passive: true });

  if (currentLang === 'en') applyLang('en');


  /* ===== SMOOTH SCROLL (LENIS) ===== */
  if (typeof Lenis !== "undefined") {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true
    });

    const modalEl = document.getElementById("modal");
    if (modalEl) modalEl.setAttribute("data-lenis-prevent", "");

    document.querySelectorAll("a[href^=\"#\"]").forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href");
        if (targetId && targetId.length > 1) {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenis.scrollTo(targetEl, { offset: -72 });
          }
        }
      });
    });
  }
