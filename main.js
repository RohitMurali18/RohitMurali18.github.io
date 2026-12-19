// Play each video only while it is on screen. The button stops them all.
const button = document.getElementById('pause');
const videos = document.querySelectorAll('video');
const onScreen = new Set();
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

function update() {
  button.textContent = paused ? 'Play videos' : 'Pause videos';
  videos.forEach(v => {
    if (!paused && onScreen.has(v)) v.play().catch(() => {});
    else v.pause();
  });
}

const watcher = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target));
  update();
});
videos.forEach(v => watcher.observe(v));

button.addEventListener('click', () => { paused = !paused; update(); });
button.hidden = false;
update();

// Top bar: clear at the very top, white after scrolling. Underline the section being read.
const bar = document.querySelector('.bar');
const sections = [...document.querySelectorAll('section')];

function follow() {
  bar.classList.toggle('solid', scrollY > 8);
  const here = sections.findLast(s => s.getBoundingClientRect().top < innerHeight * .4);
  bar.querySelectorAll('a').forEach(a => a.setAttribute('aria-current', !!here && a.hash === '#' + here.id));
}

addEventListener('scroll', follow, { passive: true });
follow();
