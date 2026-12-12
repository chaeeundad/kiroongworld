// 동작 바꾸기
const mv = document.getElementById('mv');
const buttons = document.querySelectorAll('#anims button');
buttons.forEach(b => b.addEventListener('click', () => {
  buttons.forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  mv.animationName = b.dataset.a;
  mv.play({ repetitions: Infinity });
}));

// 천천히 나타나기
const targets = document.querySelectorAll('.plate, .statement p, .char-copy, .world-copy, .play-grid > div, .facts');
targets.forEach(t => t.classList.add('rv'));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
targets.forEach(t => io.observe(t));
