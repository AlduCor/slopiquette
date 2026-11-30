import '@blossom-carousel/web';
import { animate } from 'motion';
import { sceneRenderer } from './example-renderer.js';

export function mountExamples(root) {
  if (!root) return;
  const carousel = root.querySelector('blossom-carousel');
  const slides = [...carousel.querySelectorAll('[data-blossom-slide]')];
  const pickers = [...root.querySelectorAll('[data-example]')];
  const motion = root.querySelector('#example-motion');
  const previous = root.querySelector('#example-prev');
  const next = root.querySelector('#example-next');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const states = slides.map(() => ({ elapsed: 0, epoch: 0 }));
  let active = 0;
  let visible = false;
  let paused = reduced.matches;
  let playback;
  let instant = reduced.matches;
  const scenes = slides.map(slide => sceneRenderer?.(slide));
  let scrollFrame;
  let lastControls;
  let pointerAction = false;
  root.addEventListener('pointerdown', () => { pointerAction = true; });
  root.addEventListener('keydown', () => { pointerAction = false; }, { capture: true });
  root.classList.add('enhanced');

  function duration(index) {
    return slides[index].dataset.kind === 'essay' ? 12500 : 8000;
  }
  function canPlay() {
    return visible && !document.hidden && !root.closest('[hidden]') && !paused && !reduced.matches && states[active].elapsed < duration(active);
  }
  function render() {
    const slide = slides[active];
    const state = states[active];
    const time = reduced.matches ? duration(active) : state.elapsed;
    if (scenes[active]) scenes[active]({ elapsed: time, instant: instant || time >= duration(active), playing: canPlay(), epoch: state.epoch });
    const finished = time >= duration(active);
    const controls = `${active}/${finished}/${paused}/${canPlay()}/${reduced.matches}`;
    if (controls === lastControls) return;
    lastControls = controls;
    slide.dataset.complete = String(finished);
    const frame = slide.querySelector('.scene-frame');
    if (motion.parentElement !== frame) frame.append(motion);
    const readable = slide.querySelector('[data-readable]');
    readable.textContent = `${root.dataset.beforeLabel}: ${readable.dataset.before} ${root.dataset.betterLabel}: ${readable.dataset.after}`;
    const label = finished ? root.dataset.replay : paused ? root.dataset.resume : root.dataset.pause;
    const motionButton = motion.querySelector('button');
    motionButton.setAttribute('aria-label', label);
    motionButton.title = label;
    motionButton.querySelector('.sr-only').textContent = label;
    motionButton.dataset.playing = String(canPlay());
    motion.disabled = reduced.matches;
    motion.hidden = reduced.matches;
    root.querySelector('#example-position').textContent = `${active + 1} / ${slides.length}`;
    previous.disabled = active === 0;
    next.disabled = active === slides.length - 1;
    pickers.forEach((picker, index) => {
      picker.querySelector('button').setAttribute('aria-current', String(index === active));
    });
    slides.forEach((item, index) => { item.inert = index !== active; });
  }
  function stop() {
    playback?.stop();
    playback = undefined;
  }
  function schedule() {
    stop();
    render();
    if (!canPlay()) return;
    const state = states[active];
    playback = animate(state.elapsed, duration(active), {
      duration: (duration(active) - state.elapsed) / 1000,
      ease: 'linear',
      onUpdate(value) { state.elapsed = value; render(); },
      onComplete() { state.elapsed = duration(active); render(); },
    });
  }
  function select(index, announce = true) {
    if (index < 0 || index >= slides.length || index === active) return;
    stop();
    scenes[active]?.({ elapsed: states[active].elapsed, instant: reduced.matches || states[active].elapsed >= duration(active), playing: false, epoch: states[active].epoch });
    active = index;
    if (announce) root.querySelector('#example-status').textContent = slides[active].querySelector('h3').textContent;
    schedule();
  }
  function navigate(index, event) {
    if (index < 0 || index >= slides.length) return;
    const pointer = Boolean(event && pointerAction && event.detail?.source !== 'agent');
    pointerAction = false;
    instant = !pointer || reduced.matches;
    if (!pointer) {
      states[index].elapsed = duration(index);
      slides[index].toggleAttribute('data-skip-playback', true);
    }
    select(index);
    carousel.goTo(index, { behavior: pointer && !reduced.matches ? 'smooth' : 'instant' });
  }
  pickers.forEach((picker, index) => picker.addEventListener('action', event => navigate(index, event)));
  previous.addEventListener('action', event => navigate(active - 1, event));
  next.addEventListener('action', event => navigate(active + 1, event));
  motion.addEventListener('action', () => {
    instant = reduced.matches;
    if (states[active].elapsed >= duration(active)) {
      slides[active].removeAttribute('data-skip-playback');
      states[active] = { elapsed: 0, epoch: states[active].epoch + 1 };
      paused = false;
    } else paused = !paused;
    schedule();
  });
  carousel.addEventListener('scroll', () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      const bounds = carousel.getBoundingClientRect();
      const centre = bounds.left + bounds.width / 2;
      const distances = slides.map(slide => {
        const rect = slide.getBoundingClientRect();
        return Math.abs(rect.left + rect.width / 2 - centre);
      });
      select(distances.indexOf(Math.min(...distances)));
    });
  }, { passive: true });
  carousel.addEventListener('keydown', event => {
    if (event.target !== carousel) return;
    const rtl = document.documentElement.dir === 'rtl';
    let index;
    if (event.key === 'ArrowRight') index = active + (rtl ? -1 : 1);
    if (event.key === 'ArrowLeft') index = active + (rtl ? 1 : -1);
    if (event.key === 'Home') index = 0;
    if (event.key === 'End') index = slides.length - 1;
    if (index !== undefined) { event.preventDefault(); navigate(index); }
  });
  if (typeof IntersectionObserver === 'function') {
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.35;
      schedule();
    }, { threshold: 0.35 });
    observer.observe(carousel);
  }
  document.addEventListener('visibilitychange', schedule);
  document.querySelector('#pages')?.addEventListener('valuechange', schedule);
  reduced.addEventListener('change', () => { paused = reduced.matches; instant = reduced.matches; schedule(); });
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', schedule);
  scenes.forEach((scene, index) => scene?.({ elapsed: index === 0 && !reduced.matches ? 0 : duration(index), instant: true, playing: false, epoch: 0 }));
  render();
  return { select: index => navigate(index), get active() { return active; } };
}
