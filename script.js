const root = document.documentElement;
const progress = document.querySelector('.scroll-progress span');
const menuButton = document.querySelector('.menu-button');
const mobileNav = document.querySelector('.mobile-nav');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelector('#year').textContent = new Date().getFullYear();

let ticking = false;
function paintScroll() {
  const max = root.scrollHeight - innerHeight;
  const ratio = max > 0 ? scrollY / max : 0;
  progress.style.width = `${ratio * 100}%`;

  ticking = false;
}

function schedulePaint() {
  if (!ticking) { requestAnimationFrame(paintScroll); ticking = true; }
}
addEventListener('scroll', schedulePaint, { passive: true });
addEventListener('resize', schedulePaint);
paintScroll();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  });
}, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

// Project imagery enters softly, then responds to the pointer without reducing clarity.
const interactiveMedia = document.querySelectorAll('.project-shot, .project-card');
interactiveMedia.forEach((media, index) => {
  media.style.setProperty('--reveal-delay', `${index * 90}ms`);
  if (motionPreference.matches) return;
  media.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const rect = media.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    media.style.setProperty('--pointer-x', `${x * 100}%`);
    media.style.setProperty('--pointer-y', `${y * 100}%`);
    media.style.setProperty('--tilt-x', `${(0.5 - y) * 2.2}deg`);
    media.style.setProperty('--tilt-y', `${(x - 0.5) * 2.8}deg`);
  });
  media.addEventListener('pointerleave', () => {
    media.style.setProperty('--tilt-x', '0deg');
    media.style.setProperty('--tilt-y', '0deg');
  });
});

// One shared full-screen viewer. It always shows a deck's front card, and its
// arrows rotate the deck itself, so closing it leaves the page on the image
// you were last looking at.
const { t } = window.i18n;

const lightbox = (() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML = `
    <img alt="">
    <button type="button" class="lightbox-close">×</button>
    <button type="button" class="lightbox-prev"><span aria-hidden="true">←</span></button>
    <button type="button" class="lightbox-next"><span aria-hidden="true">→</span></button>
    <span class="lightbox-counter"></span>`;
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const counter = dialog.querySelector('.lightbox-counter');
  let current = null; // the deck API being viewed

  // The largest candidate in the WebP srcset, else the <img> fallback.
  const fullSource = card => {
    const source = card.querySelector('source');
    const candidates = source ? source.srcset.split(',').map(entry => entry.trim().split(/\s+/)[0]) : [];
    return candidates[candidates.length - 1] || card.querySelector('img').src;
  };
  function render() {
    const card = current.front();
    const img = card.querySelector('img');
    image.src = fullSource(card);
    image.alt = img.alt;
    counter.textContent = current.position();
  }
  function step(direction) {
    current.step(direction);
    render();
  }
  function label() {
    dialog.setAttribute('aria-label', t('viewer'));
    dialog.querySelector('.lightbox-close').setAttribute('aria-label', t('close'));
    dialog.querySelector('.lightbox-prev').setAttribute('aria-label', t('previous'));
    dialog.querySelector('.lightbox-next').setAttribute('aria-label', t('next'));
  }
  label();
  addEventListener('langchange', () => {
    label();
    if (current) render(); // picks up the image's translated alt
  });

  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => step(-1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => step(1));
  // A click on the backdrop (the dialog itself, not its contents) closes it.
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') step(1);
    else if (event.key === 'ArrowLeft') step(-1);
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('lightbox-open');
    current.front().focus();
    current = null;
  });

  return {
    open(deckApi) {
      current = deckApi;
      render();
      document.documentElement.classList.add('lightbox-open');
      dialog.showModal();
    }
  };
})();

// A project's screenshots are a deck: clicking a card behind the front one
// rotates it forward, and clicking the front one opens it full screen. The
// image itself is never a link — an accidental click on a screenshot must
// never navigate away.
document.querySelectorAll('.deck').forEach(deck => {
  const cards = Array.from(deck.querySelectorAll('.deck-card'));
  if (cards.length < 2) return;

  deck.style.setProperty('--count', cards.length);
  deck.classList.add('is-deck');

  const counter = document.createElement('span');
  counter.className = 'deck-counter';
  deck.append(counter);

  // Picking a card out of the fan is fiddly with many cards, so a plain
  // "next" button steps through them in order and wraps back to the first.
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'deck-next';
  next.innerHTML = '<span aria-hidden="true">→</span>';
  deck.append(next);

  const pad = value => String(value).padStart(2, '0');
  const label = card => card.querySelector('img').alt || t('screenshot');
  let order = cards.slice(); // order[0] is whichever card is currently in front

  function paint() {
    next.setAttribute('aria-label', t('next'));
    order.forEach((card, depth) => {
      const number = cards.indexOf(card) + 1;
      card.style.setProperty('--i', depth);
      card.toggleAttribute('data-front', depth === 0);
      // Only the cards you can actually act on are focusable controls.
      if (depth === 0) {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', t('fullScreen', { label: label(card) }));
      } else {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', t('bringForward', { number, total: cards.length, label: label(card) }));
      }
    });
    counter.textContent = api.position();
  }

  function bringToFront(card) {
    const depth = order.indexOf(card);
    if (depth < 1) return;
    order = order.slice(depth).concat(order.slice(0, depth));
    paint();
  }

  // order is always a rotation of cards, so its neighbours are the next and
  // previous images, wrapping at either end.
  const api = {
    front: () => order[0],
    position: () => `${pad(cards.indexOf(order[0]) + 1)} / ${pad(cards.length)}`,
    step: direction => bringToFront(order[direction > 0 ? 1 : order.length - 1])
  };

  next.addEventListener('click', event => {
    event.stopPropagation();
    api.step(1);
  });

  deck.addEventListener('click', event => {
    const card = event.target.closest('.deck-card');
    if (!card) return;
    if (card === order[0]) lightbox.open(api);
    else bringToFront(card);
  });
  deck.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('.deck-card');
    if (!card) return;
    event.preventDefault();
    if (card === order[0]) { lightbox.open(api); return; }
    bringToFront(card);
    card.focus();
  });

  addEventListener('langchange', paint);
  paint();
});

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  mobileNav.classList.remove('open');
  document.body.classList.remove('menu-open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  mobileNav.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
