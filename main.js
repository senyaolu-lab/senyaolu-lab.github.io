'use strict';
(() => {
  const one = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const menu = one('.menu'), nav = one('#nav');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
    nav.toggleAttribute('data-open', open);
  }
  menu.addEventListener('click', () => toggleMenu(!nav.hasAttribute('data-open')));
  document.addEventListener('click', e => {if (!menu.contains(e.target)) toggleMenu(false)});
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.hasAttribute('data-open')) { toggleMenu(false); menu.focus(); }
  });
  matchMedia('(min-width:761px)').addEventListener('change', () => toggleMenu(false));
  const anchors = all('#nav a[href^="#"]');
  let scheduled = false;
  function highlight() {
    scheduled = false;
    let at = '#work';
    if (one('#projects').getBoundingClientRect().top < innerHeight * .38) at = '#projects';
    if (one('#about').getBoundingClientRect().top < innerHeight * .48 ||
      innerHeight + scrollY >= document.documentElement.scrollHeight - 4) at = '#about';
    for (const a of anchors) {
      if (a.hash === at) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  function checkPosition() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(highlight); }
  }
  addEventListener('scroll', checkPosition, {passive:true});
  addEventListener('resize', checkPosition);
  const slides = all('.slide'), thumbs = all('.thumbs button');
  const work = one('#work');
  let current = 0;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.inert = current !== i;
      s.setAttribute('aria-hidden', String(s.inert));
      s.toggleAttribute('data-current', !s.inert);
      thumbs[i].setAttribute('aria-pressed', String(!s.inert));
    });
    one('#current').textContent = String(current+1).padStart(2, '0');
    one('.track i').style.width = (current+1) * 100 / slides.length + '%';
    one('#announcement').textContent = slides[current].getAttribute('aria-label');
  }
  thumbs.forEach((b,i) => b.addEventListener('click', () => show(i)));
  all('[data-step]').forEach(b => b.addEventListener('click', () => show(current + Number(b.dataset.step))));
  work.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    show(current + (e.key === 'ArrowRight' ? 1 : -1));
    if (e.target.closest('.slide')) slides[current].querySelector('a').focus({preventScroll:true});
    if (e.target.closest('.thumbs')) thumbs[current].focus({preventScroll:true});
  });
  let swipe;
  work.addEventListener('touchstart', e => {
    swipe = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  work.addEventListener('touchend', e => {
    if (!swipe) return;
    const dx = e.changedTouches[0].clientX - swipe.clientX;
    const dy = e.changedTouches[0].clientY - swipe.clientY;
    if (Math.abs(dx) > 52 && Math.abs(dx) > 1.6 * Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
    swipe = null;
  }, {passive:true});

  // Shareable views work with direct links, refresh and the browser Back button.
  const filters = all('[data-filter]'), layouts = all('[data-layout]'), cards = all('.project');
  const params = new URLSearchParams(location.search);
  let filter = filters.some(b => b.dataset.filter === params.get('type')) ? params.get('type') : 'all';
  let layout = params.get('view') === 'list' ? 'list' : 'grid';
  function update(write = true) {
    let count = 0;
    for (const card of cards) {
      card.hidden = filter !== 'all' && filter !== card.dataset.kind;
      if (!card.hidden) count++;
    }
    for (const b of filters) b.setAttribute('aria-pressed', String(b.dataset.filter === filter));
    for (const b of layouts) b.setAttribute('aria-pressed', String(b.dataset.layout === layout));
    one('#catalog').className = layout;
    one('#results').textContent = '共 ' + count + ' 个项目';
    one('#reset').hidden = filter === 'all';
    if (write) {
      const url = new URL(location.href);
      if (filter === 'all') url.searchParams.delete('type'); else url.searchParams.set('type',filter);
      if (layout === 'grid') url.searchParams.delete('view'); else url.searchParams.set('view',layout);
      url.hash = 'projects';
      history.replaceState(null,'',url);
      one('#projects').scrollIntoView({block:'start',behavior:'instant'});
    }
    checkPosition();
  }
  filters.forEach(b => b.addEventListener('click', () => { filter = b.dataset.filter; update(); }));
  layouts.forEach(b => b.addEventListener('click', () => { layout = b.dataset.layout; update(); }));
  one('#reset').addEventListener('click', () => { filter = 'all'; update(); filters[0].focus({preventScroll:true}); });
  if (location.hash === '#lab') { filter = 'visual'; update(); } else update(false);
  all('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const value = b.dataset.copy;
    const status = one('.copy-status');
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = (value.includes('@') ? '邮箱地址' : '微信号') + '已复制';
    } catch {
      const selection = getSelection(), range = document.createRange();
      range.selectNodeContents(b.previousElementSibling);
      selection.removeAllRanges(); selection.addRange(range);
      status.textContent = '已选中，请手动复制';
    }
  }));
})();
