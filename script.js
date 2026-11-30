// 04 LOGO 모션 패널의 벡터 앵커 포인트 (Figma 좌표, 패널 기준 px)
const ANCHORS = [
  [313,259],[360,61],[470,97],[348,109],[366,140],[453,174],[348,259],[514,259],
  [561,61],[672,97],[549,109],[567,140],[654,174],[549,223],[677,259],[715,259],
  [762,61],[873,97],[750,109],[768,140],[855,174],[750,223],[878,259],
  [160,347],[160,544],[225,446],[280,347],[316,544],[333,544],[381,347],[491,383],
  [369,394],[387,426],[473,460],[369,544],[535,544],[582,347],[692,383],[570,394],
  [588,426],[675,460],[570,544],[736,544],[783,347],[893,383],[771,394],[789,426],
  [876,460],[771,509],[899,544],
];

const panel = document.getElementById('motion-panel');
const handle = panel.querySelector('.handle');
for (const [x, y] of ANCHORS) {
  const a = document.createElement('span');
  a.className = 'anchor';
  a.style.left = `calc(${x} * var(--u))`;
  a.style.top = `calc(${y} * var(--u))`;
  panel.insertBefore(a, handle);
}

// 01 OVERVIEW 콜라주 인터랙션
const wrap = document.getElementById('collage');
const cards = [...wrap.querySelectorAll('.card')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1) 스크롤로 들어오면 카드가 차례로 떠오름
cards.forEach((c, i) => (c.style.transitionDelay = `${0.05 + i * 0.08}s`));
if (!reduce && 'IntersectionObserver' in window) wrap.classList.add('armed'); else wrap.classList.add('in','ready');
if (wrap.classList.contains('armed')) new IntersectionObserver((entries, io) => {
  if (!entries[0].isIntersecting) return;
  wrap.classList.add('in');
  io.disconnect();
  setTimeout(() => {
    cards.forEach((c) => (c.style.transitionDelay = '0s'));
    wrap.classList.add('ready');
  }, 1200);
}, { threshold: 0.25 }).observe(wrap.querySelector('.collage'));

// 2) 마우스를 따라 카드마다 다른 깊이로 살짝 움직임 (패럴랙스)
const depth = [18, 32, 24, 40, 28, 22];
const area = wrap.querySelector('.collage');
if (!reduce) {
  window.addEventListener('mousemove', (e) => {
    const r = area.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) { cards.forEach((c) => { c.style.setProperty('--px','0px'); c.style.setProperty('--py','0px'); }); return; }
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    const u = innerWidth / 1920;
    cards.forEach((c, i) => {
      c.style.setProperty('--px', `${-nx * depth[i] * u}px`);
      c.style.setProperty('--py', `${-ny * depth[i] * u}px`);
    });
  });
}

// 3) 카드에 마우스를 올리면 그 카드만 앞으로, 나머지는 흐리게
cards.forEach((c) => {
  c.addEventListener('mouseenter', () => { wrap.classList.add('hovering'); c.classList.add('active'); });
  c.addEventListener('mouseleave', () => { wrap.classList.remove('hovering'); c.classList.remove('active'); });
});
