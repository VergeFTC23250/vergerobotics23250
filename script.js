(() => {
  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
  const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => { const opened = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(opened)); });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle?.setAttribute('aria-expanded','false'); }));
  const photoCard = path => `<figure class="gallery-item"><img src="${path}" alt="Team photo" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><figcaption class="photo-placeholder" hidden><b>Photo placeholder</b><small>${path}</small></figcaption></figure>`;
  const gallery = (id, paths) => { const el = document.getElementById(id); if (el && Array.isArray(paths)) el.innerHTML = paths.map(photoCard).join(''); };
  gallery('home-gallery', GALLERY_HOME); gallery('team-gallery', GALLERY_TEAM); gallery('robot-gallery', GALLERY_ROBOT); gallery('competition-gallery', GALLERY_COMPETITIONS);
  const newsEl = document.getElementById('home-news'); if (newsEl && Array.isArray(TEAM_NEWS)) newsEl.innerHTML = TEAM_NEWS.map(n => `<article class="news-card"><div class="news-image"><img src="${n.image || ''}" alt="" onerror="this.hidden=true"></div><div class="news-body"><small>${n.date || ''}</small><h3>${n.title || ''}</h3><p>${n.text || ''}</p></div></article>`).join('');
  const compEl = document.getElementById('competition-list'); if (compEl && Array.isArray(COMPETITIONS)) compEl.innerHTML = COMPETITIONS.map(c => `<article class="schedule-card"><div class="schedule-date">${c.date || ''}</div><div><h3>${c.name || ''}</h3><p>${c.location || ''}</p></div><span class="schedule-result">${c.result || ''}</span></article>`).join('');
})();
