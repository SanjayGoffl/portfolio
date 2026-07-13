document.getElementById('year').textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Mobile sidebar toggle ---------- */
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const scrim = document.getElementById('scrim');

function closeSidebar() {
  sidebar.classList.remove('is-open');
  scrim.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
function openSidebar() {
  sidebar.classList.add('is-open');
  scrim.classList.add('is-open');
  menuToggle.setAttribute('aria-expanded', 'true');
}
menuToggle.addEventListener('click', () => {
  sidebar.classList.contains('is-open') ? closeSidebar() : openSidebar();
});
scrim.addEventListener('click', closeSidebar);

/* ---------- Projects folder collapse ---------- */
const projectsToggle = document.getElementById('projectsToggle');
const projectsChildren = document.getElementById('projectsChildren');
projectsToggle.addEventListener('click', () => {
  const expanded = projectsToggle.getAttribute('aria-expanded') === 'true';
  projectsToggle.setAttribute('aria-expanded', String(!expanded));
  projectsChildren.style.display = expanded ? 'none' : 'block';
  projectsToggle.querySelector('.tree__chevron').textContent = expanded ? '▸' : '▾';
});

/* ---------- Tab / filter logic (shared by tabs + sidebar) ---------- */
const tabs = Array.from(document.querySelectorAll('.tab'));
const cards = Array.from(document.querySelectorAll('.card'));
const activeFolderLabel = document.getElementById('activeFolder');
const tabIndicator = document.getElementById('tabIndicator');
const tabsWrap = document.getElementById('tabs');

function moveIndicator(tabEl) {
  if (!tabIndicator || !tabEl) return;
  const wrapRect = tabsWrap.getBoundingClientRect();
  const tabRect = tabEl.getBoundingClientRect();
  tabIndicator.style.left = (tabRect.left - wrapRect.left) + 'px';
  tabIndicator.style.width = tabRect.width + 'px';
}

function applyFilter(filter) {
  tabs.forEach(t => {
    const isActive = t.dataset.filter === filter;
    t.classList.toggle('is-active', isActive);
    t.setAttribute('aria-selected', String(isActive));
    if (isActive) moveIndicator(t);
  });

  const matching = cards.filter(c => c.dataset.cat === filter);
  cards.forEach(c => {
    c.style.display = (c.dataset.cat === filter) ? '' : 'none';
  });

  // Re-stagger a fade/slide-up entrance every time the "folder" changes
  matching.forEach((card, i) => {
    card.classList.remove('is-visible');
    if (prefersReducedMotion) {
      card.classList.add('is-visible');
    } else {
      card.style.transitionDelay = (i * 45) + 'ms';
      requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('is-visible')));
    }
  });

  if (activeFolderLabel) activeFolderLabel.textContent = filter + '/';
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
});
window.addEventListener('resize', () => {
  const current = tabs.find(t => t.classList.contains('is-active'));
  if (current) moveIndicator(current);
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    const current = tabs.find(t => t.classList.contains('is-active'));
    if (current) moveIndicator(current);
  });
}

document.querySelectorAll('[data-filter]').forEach(link => {
  if (link.tagName === 'A') {
    link.addEventListener('click', () => {
      if (link.dataset.filter) applyFilter(link.dataset.filter);
      closeSidebar();
    });
  }
});

// initial state
applyFilter('ai-dev-tools');

/* ---------- Close mobile sidebar on any nav click ---------- */
document.querySelectorAll('.tree__file').forEach(link => {
  link.addEventListener('click', closeSidebar);
});

/* ---------- Scrollspy: highlight active file in sidebar ---------- */
const sections = Array.from(document.querySelectorAll('main .section[id]'));
const navLinks = Array.from(document.querySelectorAll('.tree__file[data-target]'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('is-active', link.dataset.target === id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(sec => observer.observe(sec));

/* ---------- Generic scroll-reveal for content blocks ---------- */
const revealTargets = document.querySelectorAll(
  '.card, .timeline__item, .achieve-col, .json-block, .terminal-block, h2, .breadcrumb'
);
revealTargets.forEach(el => el.classList.add('reveal'));

if (prefersReducedMotion) {
  revealTargets.forEach(el => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        // small stagger for elements that enter together (e.g. timeline items, achieve columns)
        const delay = Array.from(el.parentElement.children).indexOf(el) * 60;
        el.style.transitionDelay = Math.min(delay, 240) + 'ms';
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));
}

// hero content is above the fold — reveal immediately on load either way
document.querySelectorAll('.hero .reveal').forEach(el => {
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-visible')));
});

/* ---------- Animated stat counters ---------- */
const counters = document.querySelectorAll('[data-count]');
function animateCounter(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = el.dataset.decimal ? Number(el.dataset.decimal) : 0;
  const suffix = el.dataset.suffix || '';
  if (prefersReducedMotion) {
    el.textContent = target.toFixed(decimals) + suffix;
    return;
  }
  const duration = 1100;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (target * eased).toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
if (counters.length) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObserver.observe(c));
}

/* ---------- Headline text-scramble ---------- */
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ01#/_';
function scramble(el) {
  const finalText = el.dataset.scramble;
  if (prefersReducedMotion) { el.textContent = finalText; return; }
  const frames = 14;
  let frame = 0;
  const interval = setInterval(() => {
    frame++;
    const revealCount = Math.floor((frame / frames) * finalText.length);
    let out = '';
    for (let i = 0; i < finalText.length; i++) {
      if (finalText[i] === ' ') { out += ' '; continue; }
      out += i < revealCount ? finalText[i] : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
    }
    el.textContent = out;
    if (frame >= frames) { clearInterval(interval); el.textContent = finalText; }
  }, 45);
}
document.querySelectorAll('[data-scramble]').forEach(el => setTimeout(() => scramble(el), 350));

/* ---------- Copy-to-clipboard in the contact terminal ---------- */
const toast = document.createElement('div');
toast.className = 'toast';
toast.setAttribute('role', 'status');
toast.setAttribute('aria-live', 'polite');
document.body.appendChild(toast);

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 1800);
}

document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
    } catch (e) {
      // clipboard API unavailable — still give feedback
    }
    btn.textContent = 'copied';
    btn.classList.add('is-copied');
    showToast(value + ' copied to clipboard');
    setTimeout(() => {
      btn.textContent = 'copy';
      btn.classList.remove('is-copied');
    }, 1600);
  });
});
