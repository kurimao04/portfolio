// === Projects data ===
// Each project object: { title, desc, img, url }
const projects = [
  {
    title: "Wisdom",
    desc: "Simple pixel-art adventure",
    img: "images/game1.png",
    url: "https://www.figma.com/proto/hxSWY54YefgqK1jWs7c8Ni/Untitled?node-id=1-2&starting-point-node-id=1%3A2"
  },
  {
    title: "The Lost Soul",
    desc: "A dark pixel-art adventure",
    img: "images/game2.png",
    url: "https://drive.google.com/file/d/1honjFuOtcW-qGhqZI3tj-kbYKzmCWYbr/view?usp=drive_link"
  },
  {
    title: "Online Library System",
    desc: "Systematic management",
    img: "images/web1.png",
    url: "https://olfai-library-system.infinityfree.me/"
  },
  {
    title: "Movie Web",
    desc: "Movie website design",
    img: "images/web2.png",
    url: "https://adv-group-project.vercel.app/"
  },
  {
    title: "3D Engaging Cube",
    desc: "3D rotating cube",
    img: "images/3d.png",
    url: "https://codepen.io/Ira-Kane-Llanto/pen/MWLWmoK"
  },
  {
    title: "Stick-Man Animation",
    desc: "3D stickman animation",
    img: "images/dimensional.png",
    url: "https://codepen.io/Ira-Kane-Llanto/pen/XWOQLaz"
  }
];

// === Background rotation ===
const backgrounds = [
  'https://assets.codepen.io/7558/orange-portrait-001.jpg',
  'https://assets.codepen.io/7558/orange-portrait-002.jpg',
  'https://assets.codepen.io/7558/orange-portrait-003.jpg',
  'https://assets.codepen.io/7558/orange-portrait-004.jpg',
  'https://assets.codepen.io/7558/orange-portrait-005.jpg',
  'https://assets.codepen.io/7558/orange-portrait-006.jpg'
];

// Optional focal points
const focalPoints = [
  'center right',
  'center right',
  'center right',
  'center right',
  'center center',
  'center left'
];

const AUTO_SLIDE_SPEED = 5000; // ms
const TRANSITION_DURATION = 1000; // ms

let bgIndex = Math.floor(Math.random() * backgrounds.length);
let bgInterval = null;
let activeLayer = 0;

// Preload image for smoother transitions
function preloadImage(url) {
  const img = new Image();
  img.src = url;
}

// Create stacked background layers
function createBgLayers() {
  const wrapper = document.querySelector('.portfolio-wrapper') || document.body;
  const container = document.createElement('div');
  container.className = 'bg-container';

  const layerA = document.createElement('div');
  const layerB = document.createElement('div');
  layerA.className = 'bg-layer';
  layerB.className = 'bg-layer';
  layerA.setAttribute('aria-hidden', 'true');
  layerB.setAttribute('aria-hidden', 'true');

  container.appendChild(layerA);
  container.appendChild(layerB);
  wrapper.insertBefore(container, wrapper.firstChild);

  setLayerImage(layerA, backgrounds[bgIndex], bgIndex);
  layerA.classList.add('show');
  preloadImage(backgrounds[(bgIndex + 1) % backgrounds.length]);

  return [layerA, layerB];
}

// Set background image with optional focal point
function setLayerImage(layer, url, index = 0) {
  layer.style.backgroundImage = `url(${url})`;
  layer.style.backgroundPosition = focalPoints[index] || 'center right';
}

// Crossfade background layers
function crossfadeTo(nextIndex, layers) {
  const nextUrl = backgrounds[nextIndex % backgrounds.length];
  const visible = layers[activeLayer];
  const hidden = layers[1 - activeLayer];

  setLayerImage(hidden, nextUrl, nextIndex % backgrounds.length);
  void hidden.offsetWidth; // trigger reflow
  hidden.classList.add('show');
  visible.classList.remove('show');

  activeLayer = 1 - activeLayer;
  preloadImage(backgrounds[(nextIndex + 1) % backgrounds.length]);
}

// Start automatic rotation
function startBackgroundRotation(layers) {
  if (bgInterval) clearInterval(bgInterval);
  bgInterval = setInterval(() => {
    bgIndex = (bgIndex + 1) % backgrounds.length;
    crossfadeTo(bgIndex, layers);
  }, AUTO_SLIDE_SPEED);
}

// Create a project card element
function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';
  card.tabIndex = 0;

  const h3 = document.createElement('h3');
  h3.textContent = project.title;

  const p = document.createElement('p');
  p.textContent = project.desc;

  const img = document.createElement('img');
  img.src = project.img;
  img.alt = project.title;

  card.appendChild(h3);
  card.appendChild(p);
  card.appendChild(img);

  card.addEventListener('click', () => openProjectModal(project));
  card.addEventListener('keydown', (e) => { if (e.key === 'Enter') card.click(); });

  return card;
}

// Build modal overlay
function buildModal() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-hidden', 'true');

  const modal = document.createElement('div');
  modal.className = 'modal';

  const img = document.createElement('img');
  img.className = 'modal-img';
  modal.appendChild(img);

  const title = document.createElement('div');
  title.className = 'modal-title';
  modal.appendChild(title);

  const desc = document.createElement('div');
  desc.className = 'modal-desc';
  modal.appendChild(desc);

  const actions = document.createElement('div');
  actions.className = 'modal-actions';

  const viewBtn = document.createElement('a');
  viewBtn.className = 'btn';
  viewBtn.textContent = 'Open Project';
  viewBtn.target = '_blank';
  actions.appendChild(viewBtn);

  const close = document.createElement('div');
  close.className = 'btn close';
  close.textContent = 'Close';
  actions.appendChild(close);

  modal.appendChild(actions);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  function hide() {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function show(project) {
    img.src = project.img;
    title.textContent = project.title;
    desc.textContent = project.desc;
    viewBtn.href = project.url && project.url !== '#' ? project.url : 'javascript:void(0)';
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
  }

  close.addEventListener('click', hide);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) hide(); });

  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('show')) return;
    if (e.key === 'Escape') hide();
    if (e.key === 'ArrowRight') navigateModal(1);
    if (e.key === 'ArrowLeft') navigateModal(-1);
  });

  return { overlay, show, hide };
}

let projectModal = null;
let currentProjectIndex = 0;

function openProjectModal(project) {
  if (!projectModal) projectModal = buildModal();
  currentProjectIndex = projects.findIndex(p => p.title === project.title);
  projectModal.show(project);
}

function navigateModal(direction) {
  currentProjectIndex = (currentProjectIndex + direction + projects.length) % projects.length;
  projectModal.show(projects[currentProjectIndex]);
}

// Initialize certificate viewer: clicking a certificate image opens the modal
function initCertificateViewer() {
  const imgs = document.querySelectorAll('.certificates-grid img');
  if (!imgs || imgs.length === 0) return;

  imgs.forEach((img) => {
    img.tabIndex = 0;
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      if (!projectModal) projectModal = buildModal();
      projectModal.show({ img: img.src, title: img.alt || 'Certificate', desc: '' , url: img.src });
    });
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter') img.click(); });
  });
}

// Render project cards
function renderProjects() {
  const container = document.querySelector('#projects');
  if (!container) return;
  projects.forEach(p => container.appendChild(createProjectCard(p)));
}

// === Documentations carousel data + init ===
const documentationImages = [
  { src: 'images/1.jpg', title: 'Documentation 1' },
  { src: 'images/2.jpg', title: 'Documentation 2' },
  { src: 'images/3.jpg', title: 'Documentation 3' },
  { src: 'images/4.jpg', title: 'Documentation 4' },
  { src: 'images/5.jpg', title: 'Documentation 5' },
  { src: 'images/6.jpg', title: 'Documentation 6' },
  { src: 'images/7.jpg', title: 'Documentation 7' },
  { src: 'images/8.jpg', title: 'Documentation 8' },
  { src: 'images/9.jpg', title: 'Documentation 9' },
  { src: 'images/10.jpg', title: 'Documentation 10' },
  { src: 'images/11.jpg', title: 'Documentation 11' }
];

function initDocumentationCarousel() {
  const section = document.querySelector('#documentations');
  if (!section) return;
  const container = section.querySelector('.doc-images');
  container.innerHTML = '';

  documentationImages.forEach((it) => {
    const s = document.createElement('div');
    s.className = 'doc-slide';
    s.setAttribute('role', 'group');
    s.setAttribute('aria-label', it.title || 'Documentation image');
    const el = document.createElement('img');
    el.src = it.src;
    el.alt = it.title || '';
    s.appendChild(el);
    container.appendChild(s);
    const im = new Image(); im.src = it.src; // preload
  });

  let idx = 0;
  const slides = container.children;
  const prev = section.querySelector('.doc-btn.prev');
  const next = section.querySelector('.doc-btn.next');

  function update() {
    container.style.transform = `translateX(${-idx * 100}%)`;
  }

  prev.addEventListener('click', () => { idx = (idx - 1 + slides.length) % slides.length; update(); });
  next.addEventListener('click', () => { idx = (idx + 1) % slides.length; update(); });

  // touch support (horizontal)
  let startX = 0, deltaX = 0;
  container.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, {passive:true});
  container.addEventListener('touchmove', (e) => { deltaX = e.touches[0].clientX - startX; }, {passive:true});
  container.addEventListener('touchend', () => {
    if (deltaX > 40) idx = Math.max(0, idx - 1);
    else if (deltaX < -40) idx = Math.min(slides.length - 1, idx + 1);
    deltaX = 0; startX = 0; update();
  }, {passive:true});

  // keyboard navigation when focused (left/right)
  section.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { idx = Math.max(0, idx - 1); update(); }
    if (e.key === 'ArrowRight') { idx = Math.min(slides.length - 1, idx + 1); update(); }
  });

  // simple autoplay, pause on hover
  let auto = setInterval(() => { idx = (idx + 1) % slides.length; update(); }, 4000);
  section.addEventListener('mouseenter', () => clearInterval(auto));
  section.addEventListener('mouseleave', () => { clearInterval(auto); auto = setInterval(() => { idx = (idx + 1) % slides.length; update(); }, 4000); });
}

// === Journal entries ===
const journalEntries = [
  {
    date: '2025-12-10',
    title: 'Started a new game prototype',
    excerpt: 'Began working on a dark pixel-art prototype focused on atmosphere and minimal mechanics. Built first level and player controller.'
  },
  {
    date: '2025-11-24',
    title: 'Deployed portfolio refresh',
    excerpt: 'Refactored layout, added documentation carousel and improved background shader transitions.'
  },
  {
    date: '2025-10-02',
    title: 'Experimented with lightning cursor',
    excerpt: 'Implemented a neon cursor trail and tuned visuals for desktop interactions.'
  }
];

function renderJournal() {
  const container = document.querySelector('.journal-entries');
  if (!container) return;
  container.innerHTML = '';
  journalEntries.forEach((entry) => {
    const card = document.createElement('article');
    card.className = 'journal-card';
    const h3 = document.createElement('h3');
    h3.textContent = entry.title;
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = new Date(entry.date).toLocaleDateString();
    const p = document.createElement('p');
    p.textContent = entry.excerpt;
    card.appendChild(h3);
    card.appendChild(meta);
    card.appendChild(p);
    container.appendChild(card);
  });
}

// Initialize portfolio
function initPortfolio() {
  renderProjects();
  // enable certificate click-to-view
  initCertificateViewer();
  // initialize documentation carousel
  initDocumentationCarousel();
  // render journal entries
  renderJournal();
  const wrapper = document.querySelector('.slider-wrapper');
  if (wrapper) wrapper.classList.add('loaded');

  const layers = createBgLayers();
  startBackgroundRotation(layers);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
  initPortfolio();
}

/* ===== Gradient Cursor + Trail (initialized with portfolio) ===== */
(function () {
  function initGradientCursor() {
    // Disable on touch devices and small screens
    if ("ontouchstart" in window || window.innerWidth <= 900) return;

    document.body.classList.add('use-custom-cursor');

    const cursor = document.createElement('div');
    cursor.className = 'cursor neon';
    document.body.appendChild(cursor);
    const trailCount = 30; // longer neon streak
    const followSpeed = 0.22; // smooth and visible
    const trails = [];

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    for (let i = 0; i < trailCount; i++) {
      const dot = document.createElement('div');
      dot.className = 'trail neon';
      dot.style.opacity = '0';
      document.body.appendChild(dot);
      trails.push({ el: dot, x: mouseX, y: mouseY });
    }

    function onMouseMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }
    document.addEventListener('mousemove', onMouseMove);

    function handleTouchStart() {
      document.body.classList.remove('use-custom-cursor');
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('touchstart', handleTouchStart);
      trails.forEach((t) => t.el.remove());
      cursor.remove();
    }
    document.addEventListener('touchstart', handleTouchStart, { passive: true });

    try { console.log('[cursor] neon cursor initialized'); } catch (e) {}

    function animate() {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';

      let prevX = cursorX;
      let prevY = cursorY;
      trails.forEach((trail, i) => {
        trail.x += (prevX - trail.x) * followSpeed;
        trail.y += (prevY - trail.y) * followSpeed;
        trail.el.style.left = trail.x + 'px';
        trail.el.style.top = trail.y + 'px';
          // Neon fade: brighter, longer-lasting
          trail.el.style.opacity = String(Math.max(0, 0.95 - i / (trailCount * 0.7)));
        prevX = trail.x;
        prevY = trail.y;
      });
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGradientCursor);
  } else {
    initGradientCursor();
  }
})();
