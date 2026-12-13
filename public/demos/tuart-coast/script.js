const f = document.getElementById('qf'), ok = document.getElementById('ok'), err = document.getElementById('err');
f.addEventListener('submit', e => {
  e.preventDefault();
  const miss = ['n', 'p', 's'].map(id => document.getElementById(id)).find(i => !i.value.trim());
  if (miss) { err.textContent = 'Please fill in your name, phone and suburb.'; miss.focus(); return; }
  // same wording as template/quote-sms/quote.php, so the demo shows what the real handler sends
  const v = id => document.getElementById(id).value.trim().replace(/\s+/g, ' ');
  const desc = v('d');
  let text = 'New quote request (Tuart Coast Plumbing): ' + ['n', 'p', 's', 'j', 't'].map(v).filter(Boolean).join(', ') + '.' + (desc ? ' ' + desc : '');
  if (text.length > 300) text = text.slice(0, 297) + '...';
  document.getElementById('sms').textContent = text;
  f.hidden = true; ok.classList.add('show'); ok.focus();
});
// entrance rise: stagger siblings 70ms; content is visible without JS (.js class set in head)
const els = [...document.querySelectorAll('[data-rise]')];
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const sibs = [...en.target.parentElement.querySelectorAll(':scope > [data-rise]')];
    en.target.style.transitionDelay = Math.min(sibs.indexOf(en.target), 5) * 70 + 'ms';
    en.target.classList.add('in'); io.unobserve(en.target);
  }), { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
} else els.forEach(e => e.classList.add('in'));
