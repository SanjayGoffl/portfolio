document.getElementById('year').textContent = new Date().getFullYear();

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

function applyFilter(filter) {
  tabs.forEach(t => {
    const isActive = t.dataset.filter === filter;
    t.classList.toggle('is-active', isActive);
    t.setAttribute('aria-selected', String(isActive));
  });
  cards.forEach(c => {
    c.style.display = (c.dataset.cat === filter) ? '' : 'none';
  });
  if (activeFolderLabel) activeFolderLabel.textContent = filter + '/';
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
});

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
