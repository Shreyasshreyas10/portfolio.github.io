'use strict';

const PROJECTS = [
  {
    id: 'atlas',
    title: 'ATLAS — AI Research Navigator',
    subtitle: 'Automated Topic Topology, Gap Discovery & Citation-Verified Synthesis',
    category: 'ai',
    roleLabel: 'Flagship AI',
    badgeClass: 'badge-ai',
    liveUrl: 'https://atlas-one-inky.vercel.app',
    repoUrl: 'https://github.com/Shreyasshreyas10/atlas',
    flow: 'OpenAlex & arXiv -> all-MiniLM-L6-v2 -> 5D UMAP + HDBSCAN -> Gap Score & Verified Review',
    description:
      'Interactive research intelligence platform that collects real scholarly papers, maps semantic topic landscapes with 10-year trend trajectories, uncovers under-explored cross-topic gaps, checks hypothesis overlap, and writes citation-verified literature reviews.',
    highlights: [
      'Ingests real scientific literature from OpenAlex and arXiv with zero fabricated citations.',
      'Projects 384D embeddings into 5D/2D manifolds via UMAP and clusters topics adaptively with HDBSCAN.',
      'Enforces deterministic database citation validation and >= 80% paragraph evidence density in reviews.',
      'Includes institutional intelligence with campus affiliation resolution, department roadmaps, and blind-spot detection.'
    ],
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'React', 'TypeScript', 'Tailwind CSS', 'UMAP', 'HDBSCAN', 'Sentence Transformers', 'Plotly', 'Recharts', 'Docker', 'Vercel']
  },
  {
    id: 'nyaya',
    title: 'Nyaya Legal AI',
    subtitle: 'AI-Powered Indian Legal Advisory, OCR & Automated Procedural Drafting',
    category: 'ai',
    roleLabel: 'Flagship AI',
    badgeClass: 'badge-ai',
    liveUrl: '',
    repoUrl: 'https://github.com/Shreyasshreyas10/Nyaya-Legal-AI',
    flow: 'Query / Notice Scan -> Multilingual Translation -> Hybrid ChromaDB RAG -> Plain-Language Advice',
    description:
      'Indian legal guidance and drafting assistant built to translate statutory jargon across RERA, Consumer Protection Act 2019, and Central Acts into clear, actionable steps.',
    highlights: [
      'Built a local RAG system over 1,970 Indian legislative PDFs (146,941 indexed chunks) with 99.7% ingestion success via hybrid OCR fallback.',
      'Hybrid parent-child retrieval in ChromaDB paired with regex citation verification to curb hallucinations.',
      'Multilingual support across 10+ Indian languages including Hindi, Kannada, Tamil, Telugu, and Marathi.',
      'Integrated Tesseract OCR notice scanning and tuned CPU-only inference for 512MB RAM Docker containers.'
    ],
    tech: ['Python', 'FastAPI', 'LangGraph', 'ChromaDB', 'Sentence Transformers', 'Ollama', 'Tesseract OCR', 'Docker']
  },
  {
    id: 'medilinko',
    title: 'MediLinko',
    subtitle: 'Smart Healthcare & Geospatial Pharmacist Discovery Platform',
    category: 'contrib',
    roleLabel: 'Contribution',
    badgeClass: 'badge-contrib',
    liveUrl: '',
    repoUrl: 'https://github.com/Reeshackoli/MediLinko',
    flow: 'Patient Query -> Geospatial Map & MongoDB 2dsphere Index -> Pharmacist & User Dashboards',
    description:
      'Role-based cross-platform healthcare application connecting patients, doctors, and pharmacists with medicine reminders, appointment booking, pharmacy services, and geospatial search.',
    highlights: [
      'Built the Geospatial Pharmacist Map and location-aware search backed by MongoDB geospatial indexing.',
      'Developed REST APIs with JWT authentication, Pharmacist & User dashboards, and profile verification flows.',
      'Integrated Firebase real-time notifications for timely medicine reminders and appointment updates.'
    ],
    tech: ['Flutter', 'Dart', 'Node.js', 'MongoDB', 'Firebase']
  },
  {
    id: 'skipline',
    title: 'SkipLine',
    subtitle: 'Frictionless Virtual Queue Management & Live QR Check-In',
    category: 'contrib',
    roleLabel: 'Contribution',
    badgeClass: 'badge-contrib',
    liveUrl: 'https://skip-line.vercel.app',
    repoUrl: 'https://github.com/ankitraj8042/SkipLine',
    flow: 'Admin QR Route -> Generated Queue Pass -> Live Mobile QR Scanner -> Real-Time Turn Alerts',
    description:
      'Digital queue management web application that lets visitors join queues remotely, monitor live position updates, and check in smoothly at clinics, cafeterias, and campus labs.',
    highlights: [
      'Implemented QR code generation utilities and admin QR management routes.',
      'Built the live browser QR scanner interface for instant check-in verification.',
      'Connected frontend React flows with Node.js APIs deployed live on Vercel.'
    ],
    tech: ['React', 'Node.js', 'JavaScript', 'Vercel']
  },
  {
    id: 'traffic',
    title: 'Vehicle Optimization & Traffic Control',
    subtitle: 'Graph-Based Urban Routing, Signal Control & Emissions Simulation',
    category: 'systems',
    roleLabel: 'Systems & C++',
    badgeClass: 'badge-systems',
    liveUrl: '',
    repoUrl: 'https://github.com/Shreyasshreyas10/vehicle-optimization-and-traffic-control',
    codeUrl: 'https://github.com/Shreyasshreyas10/vehicle-optimization-and-traffic-control/blob/main/final.cpp',
    flow: 'Road Network Graph -> Dijkstra Shortest Path -> Signal Timing & CO2 Telemetry',
    description:
      'Intelligent urban traffic flow optimization and vehicle routing simulation in C++ (Algorithmic Problem Solving — 24ECSP205) featuring shortest-path navigation, violation tracking, and environmental monitoring.',
    highlights: [
      'Implemented Dijkstra shortest-path routing for emergency/hospital reachability and traffic balancing.',
      'Modeled dynamic traffic signal phases, vehicle tracking, and violation logging using STL maps and vectors.',
      'Added CO2 emission estimation and urban pollution reporting across simulated road segments.'
    ],
    tech: ['C++', 'Algorithms', 'Graphs', 'Data Structures']
  },
  {
    id: 'blog',
    title: 'Personal Tech Blog',
    subtitle: 'Engineering Notes on Frontend Architecture, JS & Workflows',
    category: 'systems',
    roleLabel: 'Web & Writing',
    badgeClass: 'badge-systems',
    liveUrl: 'https://shreyasshreyas10.github.io/PERSONAL_BLOG/',
    repoUrl: 'https://github.com/Shreyasshreyas10/PERSONAL_BLOG',
    flow: 'Technical Notes -> Responsive Multi-Page Articles -> GitHub Pages Publishing',
    description:
      'Personal technical blog publishing concise guides on CSS Grid, ES6 JavaScript features, minimalist UI design, Agile engineering workflows, debugging practices, and responsive layouts.',
    highlights: [
      'Multi-page static architecture with dedicated article templates and clean typography.',
      'Covers practical web engineering concepts including layout systems, debugging, and ES6 patterns.',
      'Published live via GitHub Pages.'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'GitHub Pages']
  }
];

const LABS = [
  {
    id: 'wids-adhd',
    title: 'WiDS Datathon 2025 — ADHD Prediction',
    subtitle: 'Competitive Tabular ML Classification Pipeline',
    roleLabel: 'Applied ML Lab',
    badgeClass: 'badge-ai',
    flow: 'Tabular Clinical Features -> Preprocessing & Feature Engineering -> Ensemble Classification',
    description:
      'Machine learning classification workflow built for the WiDS Datathon 2025 challenge to predict ADHD indicators from multi-feature tabular datasets.',
    highlights: [
      'Performed exploratory data analysis, missing-value handling, and feature encoding on clinical survey data.',
      'Evaluated tree-based and linear classifiers using cross-validation metrics.'
    ],
    tech: ['Python', 'scikit-learn', 'Machine Learning']
  },
  {
    id: 'mars-seg',
    title: 'Mars Surface Terrain Segmentation (ICCCT 2026)',
    subtitle: 'SegFormer-MiT-B0 Transformer Vision · Published at Springer ICCCT 2026',
    roleLabel: 'Springer Paper',
    badgeClass: 'badge-ai',
    flow: 'Curiosity & Perseverance Rover Data -> SegFormer-MiT-B0 -> Weighted Class Training -> Path Planning',
    description:
      'Trained SegFormer-MiT-B0 on NASA Curiosity and Perseverance rover imagery for semantic segmentation of Martian terrain to aid autonomous rover path planning. Research published at ICCCT 2026 (Springer – Algorithms for Intelligent Systems series).',
    highlights: [
      'Trained SegFormer-MiT-B0 across multi-level Martian terrain challenges using PyTorch and Hugging Face.',
      'Addressed severe terrain class imbalance via weighted training on critical rover navigation classes.',
      'Published paper: "Enhancing Mars Surface Interpretation Using Transformer Models Trained Across Multi-Level Terrain Challenges" (ICCCT 2026, Springer).'
    ],
    tech: ['Python', 'PyTorch', 'SegFormer', 'Hugging Face', 'Deep Learning']
  },
  {
    id: 'student-reg',
    title: 'Student Registration Portal',
    subtitle: 'Academic Subject Selection & Record Management System',
    roleLabel: 'Full-Stack Lab',
    badgeClass: 'badge-systems',
    flow: 'Student Login -> Course Selection -> Credit Validation & Academic Record Store',
    description:
      'Academic portal enabling students to browse electives, manage subject registrations, and track semester records cleanly.',
    highlights: [
      'Structured course selection workflows with conflict and prerequisite checks.',
      'Built clean dashboard views for students and academic administration.'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SQL']
  }
];

const CERTIFICATIONS = [
  {
    title: 'Practical AWS for DevOps: Exploring AWS DevOps Services',
    issuer: 'Infosys Springboard',
    year: '2026',
    tags: ['Docker', 'Vercel']
  },
  {
    title: 'Deloitte Australia — Data Analytics Job Simulation',
    issuer: 'Deloitte',
    year: '2025',
    tags: ['Python', 'SQL']
  },
  {
    title: 'DevOps Mindset',
    issuer: 'Infosys Springboard',
    year: '2025',
    tags: ['Docker', 'GitHub Pages']
  },
  {
    title: 'TCS iON Career Edge — Young Professional',
    issuer: 'TCS iON',
    year: '2025',
    tags: []
  },
  {
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL',
    year: '2025',
    tags: ['Python', 'PyTorch', 'scikit-learn']
  }
];

const STACK_GROUPS = [
  {
    title: 'Languages & Core',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'Dart', 'C++', 'C', 'SQL', 'HTML5', 'CSS3']
  },
  {
    title: 'AI, RAG & Deep Learning',
    items: ['LangGraph', 'ChromaDB', 'Sentence Transformers', 'UMAP', 'HDBSCAN', 'PyTorch', 'TensorFlow', 'SegFormer', 'Hugging Face', 'scikit-learn', 'Ollama', 'Tesseract OCR']
  },
  {
    title: 'Backend & Databases',
    items: ['FastAPI', 'Node.js', 'SQLAlchemy', 'SQLite', 'MongoDB', 'Firebase']
  },
  {
    title: 'Frontend, Mobile & DevOps',
    items: ['React', 'Tailwind CSS', 'Flutter', 'Plotly', 'Recharts', 'Docker', 'Vercel', 'GitHub Pages']
  }
];

const ECO_NODES = [
  { id: 'hub', label: 'Shreyas Savant', x: 50, y: 50, kind: 'hub', links: ['dom-ai', 'dom-web', 'dom-sys'] },
  { id: 'dom-ai', label: 'AI & RAG Systems', x: 25, y: 27, kind: 'domain', links: ['hub', 'atlas', 'nyaya'] },
  { id: 'dom-web', label: 'Full-Stack & Mobile', x: 75, y: 27, kind: 'domain', links: ['hub', 'medilinko', 'skipline'] },
  { id: 'dom-sys', label: 'Systems & Writing', x: 50, y: 80, kind: 'domain', links: ['hub', 'traffic', 'blog'] },
  { id: 'atlas', label: 'ATLAS', x: 14, y: 52, kind: 'project', projectId: 'atlas', links: ['dom-ai'] },
  { id: 'nyaya', label: 'Nyaya Legal AI', x: 28, y: 11, kind: 'project', projectId: 'nyaya', links: ['dom-ai'] },
  { id: 'medilinko', label: 'MediLinko', x: 74, y: 11, kind: 'project', projectId: 'medilinko', links: ['dom-web'] },
  { id: 'skipline', label: 'SkipLine', x: 87, y: 52, kind: 'project', projectId: 'skipline', links: ['dom-web'] },
  { id: 'traffic', label: 'Traffic Opt (C++)', x: 24, y: 86, kind: 'project', projectId: 'traffic', links: ['dom-sys'] },
  { id: 'blog', label: 'Tech Blog', x: 76, y: 86, kind: 'project', projectId: 'blog', links: ['dom-sys'] }
];

const ECO_EDGES = [
  ['hub', 'dom-ai'],
  ['hub', 'dom-web'],
  ['hub', 'dom-sys'],
  ['dom-ai', 'atlas'],
  ['dom-ai', 'nyaya'],
  ['dom-web', 'medilinko'],
  ['dom-web', 'skipline'],
  ['dom-sys', 'traffic'],
  ['dom-sys', 'blog'],
  ['atlas', 'nyaya'],
  ['medilinko', 'skipline']
];

const DOMAIN_INFO = {
  hub: {
    kicker: 'Central Hub',
    title: 'Shreyas Savant',
    summary:
      'CS Undergrad at KLE Technological University building verifiable AI pipelines, multi-agent RAG workflows, and full-stack software. Click any node on the map to inspect its architecture or launch the repo.',
    tags: ['KLE Tech', 'Agentic AI', 'RAG', 'Full-Stack'],
    repoUrl: 'https://github.com/Shreyasshreyas10'
  },
  'dom-ai': {
    kicker: 'Domain · Artificial Intelligence',
    title: 'AI, RAG & Research Intelligence',
    summary:
      'Designing deterministic citation verification, semantic topic manifolds (UMAP/HDBSCAN), hybrid parent-child vector retrieval, and multilingual legal & scientific workflows.',
    tags: ['FastAPI', 'LangGraph', 'ChromaDB', 'UMAP', 'HDBSCAN'],
    repoUrl: 'https://github.com/Shreyasshreyas10/atlas'
  },
  'dom-web': {
    kicker: 'Domain · Product Engineering',
    title: 'Full-Stack Web & Mobile Collabs',
    summary:
      'Collaborative team software spanning Flutter geospatial pharmacy search with MongoDB and React + Node.js virtual queuing with live QR scanning.',
    tags: ['Flutter', 'React', 'Node.js', 'MongoDB', 'Vercel'],
    repoUrl: 'https://github.com/ankitraj8042/SkipLine'
  },
  'dom-sys': {
    kicker: 'Domain · Algorithms & Writing',
    title: 'Systems Simulation & Tech Writing',
    summary:
      'Graph-based C++ urban traffic routing & emissions simulation paired with technical essays on frontend architecture and software engineering.',
    tags: ['C++', 'Dijkstra', 'HTML5', 'CSS3', 'JavaScript'],
    repoUrl: 'https://github.com/Shreyasshreyas10/vehicle-optimization-and-traffic-control'
  }
};

let activeFilter = 'all';
let activeTech = '';
let activeEcoId = 'hub';
let selectedCmdIndex = 0;

function getItemById(id) {
  return PROJECTS.find((p) => p.id === id) || LABS.find((l) => l.id === id) || null;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard`);
  } catch {
    showToast(text);
  }
}

/* Constellation Canvas */
function initConstellation() {
  const canvas = document.getElementById('constellation-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  const pointer = { x: -9999, y: -9999 };
  const count = Math.min(72, Math.max(32, Math.floor((width * height) / 24000)));
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.42,
    vy: (Math.random() - 0.5) * 0.42,
    r: Math.random() * 1.6 + 0.9
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      const dxm = p.x - pointer.x;
      const dym = p.y - pointer.y;
      const distM = Math.hypot(dxm, dym);
      if (distM < 130 && distM > 0) {
        p.x += (dxm / distM) * 0.6;
        p.y += (dym / distM) * 0.6;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 135) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 135) * 0.24})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (distM < 160) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - distM / 160) * 0.35})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
}

/* Typewriter */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const phrases = [
    'Agentic AI & Multi-Agent Systems',
    'Citation-Verified RAG Pipelines',
    'Semantic Topic & Gap Discovery',
    'Fast Full-Stack & Mobile Apps'
  ];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = phrases[0];
    return;
  }
  let phraseIdx = 0;
  let charIdx = phrases[0].length;
  let deleting = true;

  function step() {
    const word = phrases[phraseIdx];
    if (deleting) {
      charIdx--;
      el.textContent = word.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(step, 260);
        return;
      }
      setTimeout(step, 34);
    } else {
      charIdx++;
      el.textContent = word.slice(0, charIdx);
      if (charIdx >= word.length) {
        deleting = true;
        setTimeout(step, 1750);
        return;
      }
      setTimeout(step, 58);
    }
  }
  setTimeout(step, 1600);
}

/* Scroll Progress, Reveals & Nav Active */
function initScrollEffects() {
  const progress = document.getElementById('scroll-progress');
  const sections = document.querySelectorAll('main > section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && docHeight > 0) {
      progress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    let current = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollTop >= top) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const dur = 900;
        function animateCount(now) {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(animateCount);
        }
        requestAnimationFrame(animateCount);
        countObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll('.stat-num[data-count]').forEach((el) => countObserver.observe(el));
}

/* Pointer Spotlight & 3D Card Tilt */
function initSpotlightAndTilt() {
  const spotlight = document.getElementById('cursor-spotlight');
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  if (coarse) return;

  window.addEventListener('mousemove', (e) => {
    if (spotlight) {
      spotlight.style.opacity = '1';
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    }
  });

  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.spotlight-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);

    if (card.hasAttribute('data-tilt')) {
      const rx = ((y / rect.height) - 0.5) * -7;
      const ry = ((x / rect.width) - 0.5) * 7;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  });

  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest('[data-tilt]');
    if (card && !card.contains(e.relatedTarget)) {
      card.style.transform = '';
    }
  });
}

/* Ecosystem Interactive Graph */
function renderEcosystem() {
  const svg = document.getElementById('ecosystem-lines');
  const container = document.getElementById('ecosystem-nodes');
  if (!svg || !container) return;

  svg.innerHTML = '';
  container.innerHTML = '';

  const nodeMap = new Map(ECO_NODES.map((n) => [n.id, n]));

  ECO_EDGES.forEach(([aId, bId]) => {
    const a = nodeMap.get(aId);
    const b = nodeMap.get(bId);
    if (!a || !b) return;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', `${a.x}%`);
    line.setAttribute('y1', `${a.y}%`);
    line.setAttribute('x2', `${b.x}%`);
    line.setAttribute('y2', `${b.y}%`);
    line.dataset.a = aId;
    line.dataset.b = bId;
    line.classList.add('eco-edge');
    svg.appendChild(line);
  });

  ECO_NODES.forEach((node) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `eco-node eco-node-${node.kind}`;
    btn.style.left = `${node.x}%`;
    btn.style.top = `${node.y}%`;
    btn.dataset.ecoId = node.id;

    const dot = document.createElement('span');
    dot.className = 'eco-node-dot';
    btn.appendChild(dot);

    const text = document.createElement('span');
    text.textContent = node.label;
    btn.appendChild(text);

    btn.addEventListener('mouseenter', () => highlightEcosystem(node.id));
    btn.addEventListener('mouseleave', () => highlightEcosystem(activeEcoId));
    btn.addEventListener('click', () => selectEcosystemNode(node.id));
    container.appendChild(btn);
  });

  selectEcosystemNode('hub');
}

function highlightEcosystem(targetId) {
  const edges = document.querySelectorAll('.eco-edge');
  const nodes = document.querySelectorAll('.eco-node');
  const connected = new Set([targetId]);

  edges.forEach((edge) => {
    const isConnected = edge.dataset.a === targetId || edge.dataset.b === targetId;
    edge.classList.toggle('highlighted', isConnected);
    edge.classList.toggle('dimmed', !isConnected);
    if (isConnected) {
      connected.add(edge.dataset.a);
      connected.add(edge.dataset.b);
    }
  });

  nodes.forEach((nodeEl) => {
    const id = nodeEl.dataset.ecoId;
    nodeEl.classList.toggle('active', id === targetId);
    nodeEl.classList.toggle('dimmed', !connected.has(id));
  });
}

function selectEcosystemNode(id) {
  activeEcoId = id;
  highlightEcosystem(id);

  const kicker = document.querySelector('.inspector-kicker');
  const title = document.getElementById('inspector-title');
  const summary = document.getElementById('inspector-summary');
  const tagsWrap = document.getElementById('inspector-tags');
  const actionsWrap = document.getElementById('inspector-actions');

  const node = ECO_NODES.find((n) => n.id === id);
  if (!node) return;

  tagsWrap.innerHTML = '';
  actionsWrap.innerHTML = '';

  if (node.projectId) {
    const proj = getItemById(node.projectId);
    if (!proj) return;
    kicker.textContent = `${proj.roleLabel} · Connected Node`;
    title.textContent = proj.title;
    summary.textContent = proj.description;

    proj.tech.slice(0, 6).forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tech-tag';
      btn.textContent = t;
      btn.addEventListener('click', () => filterByTech(t));
      tagsWrap.appendChild(btn);
    });

    const inspectBtn = document.createElement('button');
    inspectBtn.type = 'button';
    inspectBtn.className = 'btn btn-primary btn-sm';
    inspectBtn.textContent = 'Open Case Study';
    inspectBtn.addEventListener('click', () => openProjectModal(proj.id));
    actionsWrap.appendChild(inspectBtn);

    if (proj.liveUrl) {
      const liveA = document.createElement('a');
      liveA.href = proj.liveUrl;
      liveA.target = '_blank';
      liveA.rel = 'noopener noreferrer';
      liveA.className = 'btn btn-ghost btn-sm';
      liveA.textContent = 'Live App \u2197';
      actionsWrap.appendChild(liveA);
    }

    const repoA = document.createElement('a');
    repoA.href = proj.repoUrl;
    repoA.target = '_blank';
    repoA.rel = 'noopener noreferrer';
    repoA.className = 'btn btn-secondary btn-sm';
    repoA.textContent = 'GitHub Repo \u2197';
    actionsWrap.appendChild(repoA);
  } else {
    const info = DOMAIN_INFO[id];
    kicker.textContent = info.kicker;
    title.textContent = info.title;
    summary.textContent = info.summary;

    info.tags.forEach((t) => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = t;
      tagsWrap.appendChild(span);
    });

    const repoA = document.createElement('a');
    repoA.href = info.repoUrl;
    repoA.target = '_blank';
    repoA.rel = 'noopener noreferrer';
    repoA.className = 'btn btn-primary btn-sm';
    repoA.textContent = 'Explore on GitHub \u2197';
    actionsWrap.appendChild(repoA);

    const filterBtn = document.createElement('a');
    filterBtn.href = '#projects';
    filterBtn.className = 'btn btn-secondary btn-sm';
    filterBtn.textContent = 'Jump to Projects';
    actionsWrap.appendChild(filterBtn);
  }
}

/* Projects & Labs Rendering */
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  const techPill = document.getElementById('active-tech-pill');
  const techLabel = document.getElementById('active-tech-label');
  if (!grid) return;

  if (activeTech) {
    techPill.hidden = false;
    techLabel.textContent = `Tech: ${activeTech}`;
  } else {
    techPill.hidden = true;
  }

  const filtered = PROJECTS.filter((p) => {
    const catMatch = activeFilter === 'all' || p.category === activeFilter;
    const techMatch = !activeTech || p.tech.some((t) => t.toLowerCase() === activeTech.toLowerCase());
    return catMatch && techMatch;
  });

  grid.innerHTML = '';

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'project-card';
    empty.innerHTML = '<h3>No projects match this filter combination</h3><p>Reset the active filter or tech tag to view all 6 repositories and contributions.</p>';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-primary btn-sm';
    resetBtn.textContent = 'Show All Projects';
    resetBtn.addEventListener('click', () => {
      activeFilter = 'all';
      activeTech = '';
      syncFilterButtons();
      renderProjects();
    });
    empty.appendChild(resetBtn);
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'project-card spotlight-card';

    const top = document.createElement('div');
    top.className = 'card-top';
    top.innerHTML = `<span class="role-badge ${p.badgeClass}">${p.roleLabel}</span>` +
      (p.liveUrl ? '<span class="live-indicator">&#9679; LIVE DEPLOYED</span>' : '');
    card.appendChild(top);

    const h3 = document.createElement('h3');
    h3.textContent = p.title;
    card.appendChild(h3);

    const desc = document.createElement('p');
    desc.textContent = p.description;
    card.appendChild(desc);

    const flow = document.createElement('div');
    flow.className = 'card-flow';
    flow.textContent = p.flow;
    card.appendChild(flow);

    const tagRow = document.createElement('div');
    tagRow.className = 'tag-row';
    p.tech.slice(0, 6).forEach((t) => {
      const tagBtn = document.createElement('button');
      tagBtn.type = 'button';
      tagBtn.className = 'tech-tag';
      tagBtn.textContent = t;
      tagBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        filterByTech(t);
      });
      tagRow.appendChild(tagBtn);
    });
    card.appendChild(tagRow);

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'btn btn-primary btn-sm';
    detailsBtn.textContent = 'Case Study';
    detailsBtn.addEventListener('click', () => openProjectModal(p.id));
    actions.appendChild(detailsBtn);

    if (p.liveUrl) {
      const liveA = document.createElement('a');
      liveA.href = p.liveUrl;
      liveA.target = '_blank';
      liveA.rel = 'noopener noreferrer';
      liveA.className = 'btn btn-ghost btn-sm';
      liveA.textContent = 'Live \u2197';
      actions.appendChild(liveA);
    }

    const repoA = document.createElement('a');
    repoA.href = p.codeUrl || p.repoUrl;
    repoA.target = '_blank';
    repoA.rel = 'noopener noreferrer';
    repoA.className = 'btn btn-secondary btn-sm';
    repoA.textContent = 'Code \u2197';
    actions.appendChild(repoA);

    card.appendChild(actions);
    grid.appendChild(card);
  });
}

function renderLabs() {
  const grid = document.getElementById('labs-grid');
  if (!grid) return;
  grid.innerHTML = '';
  LABS.forEach((lab) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lab-card';
    btn.innerHTML = `<strong>${lab.title}</strong><p>${lab.description}</p><span>Inspect Details &rarr;</span>`;
    btn.addEventListener('click', () => openProjectModal(lab.id));
    grid.appendChild(btn);
  });
}

function renderCerts() {
  const grid = document.getElementById('certs-grid');
  if (!grid) return;
  grid.innerHTML = '';
  CERTIFICATIONS.forEach((cert) => {
    const card = document.createElement('article');
    card.className = 'cert-card spotlight-card';

    const top = document.createElement('div');
    top.className = 'exp-card-top';
    top.innerHTML = `<span class="cert-issuer">${cert.issuer}</span><span class="exp-year">${cert.year}</span>`;
    card.appendChild(top);

    const h4 = document.createElement('h4');
    h4.textContent = cert.title;
    card.appendChild(h4);

    if (cert.tags.length) {
      const row = document.createElement('div');
      row.className = 'tag-row';
      cert.tags.forEach((tag) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tech-tag';
        btn.textContent = tag;
        btn.addEventListener('click', () => filterByTech(tag));
        row.appendChild(btn);
      });
      card.appendChild(row);
    }

    grid.appendChild(card);
  });
}

function renderStack() {
  const grid = document.getElementById('stack-grid');
  if (!grid) return;
  grid.innerHTML = '';
  STACK_GROUPS.forEach((group) => {
    const card = document.createElement('div');
    card.className = 'stack-card spotlight-card';
    const h3 = document.createElement('h3');
    h3.textContent = group.title;
    card.appendChild(h3);

    const chips = document.createElement('div');
    chips.className = 'stack-chips';
    group.items.forEach((tech) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stack-chip';
      btn.textContent = tech;
      if (activeTech && activeTech.toLowerCase() === tech.toLowerCase()) {
        btn.classList.add('selected');
      }
      btn.addEventListener('click', () => filterByTech(tech));
      chips.appendChild(btn);
    });
    card.appendChild(chips);
    grid.appendChild(card);
  });
}

function syncFilterButtons() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === activeFilter);
  });
}

function filterByTech(tech) {
  activeTech = activeTech.toLowerCase() === tech.toLowerCase() ? '' : tech;
  activeFilter = 'all';
  syncFilterButtons();
  renderProjects();
  renderStack();
  closeProjectModal();
  const projectsSec = document.getElementById('projects');
  if (projectsSec) projectsSec.scrollIntoView({ behavior: 'smooth' });
  if (activeTech) showToast(`Filtered projects using ${activeTech}`);
}

/* Case Study Modal */
function openProjectModal(id) {
  const item = getItemById(id);
  const modal = document.getElementById('project-modal');
  if (!item || !modal) return;

  const badge = document.getElementById('modal-badge');
  badge.className = `role-badge ${item.badgeClass}`;
  badge.textContent = item.roleLabel;

  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-subtitle').textContent = item.subtitle;
  document.getElementById('modal-flow').textContent = item.flow;
  document.getElementById('modal-description').textContent = item.description;

  const list = document.getElementById('modal-list');
  list.innerHTML = '';
  item.highlights.forEach((h) => {
    const li = document.createElement('li');
    li.textContent = h;
    list.appendChild(li);
  });

  const techWrap = document.getElementById('modal-tech');
  techWrap.innerHTML = '';
  item.tech.forEach((t) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tech-tag';
    btn.textContent = t;
    btn.addEventListener('click', () => filterByTech(t));
    techWrap.appendChild(btn);
  });

  const footer = document.getElementById('modal-footer');
  footer.innerHTML = '';
  if (item.liveUrl) {
    const liveA = document.createElement('a');
    liveA.href = item.liveUrl;
    liveA.target = '_blank';
    liveA.rel = 'noopener noreferrer';
    liveA.className = 'btn btn-ghost btn-sm';
    liveA.textContent = 'Open Live Site \u2197';
    footer.appendChild(liveA);
  }
  if (item.repoUrl) {
    const repoA = document.createElement('a');
    repoA.href = item.repoUrl;
    repoA.target = '_blank';
    repoA.rel = 'noopener noreferrer';
    repoA.className = 'btn btn-primary btn-sm';
    repoA.textContent = 'View Repository \u2197';
    footer.appendChild(repoA);
  }
  if (item.codeUrl) {
    const codeA = document.createElement('a');
    codeA.href = item.codeUrl;
    codeA.target = '_blank';
    codeA.rel = 'noopener noreferrer';
    codeA.className = 'btn btn-secondary btn-sm';
    codeA.textContent = 'View final.cpp \u2197';
    footer.appendChild(codeA);
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

/* Command Palette */
function getCommandEntries() {
  const entries = [
    ...PROJECTS.map((p) => ({
      title: p.title,
      sub: p.subtitle,
      type: p.liveUrl ? 'CASE STUDY / LIVE' : 'CASE STUDY',
      action: () => openProjectModal(p.id)
    })),
    ...LABS.map((l) => ({
      title: l.title,
      sub: l.subtitle,
      type: 'LAB',
      action: () => openProjectModal(l.id)
    })),
    {
      title: 'ATLAS Live Deployment',
      sub: 'https://atlas-one-inky.vercel.app',
      type: 'EXTERNAL',
      action: () => window.open('https://atlas-one-inky.vercel.app', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'SkipLine Live Deployment',
      sub: 'https://skip-line.vercel.app',
      type: 'EXTERNAL',
      action: () => window.open('https://skip-line.vercel.app', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Personal Tech Blog',
      sub: 'https://shreyasshreyas10.github.io/PERSONAL_BLOG/',
      type: 'EXTERNAL',
      action: () => window.open('https://shreyasshreyas10.github.io/PERSONAL_BLOG/', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'GitHub Profile — Shreyasshreyas10',
      sub: 'https://github.com/Shreyasshreyas10',
      type: 'EXTERNAL',
      action: () => window.open('https://github.com/Shreyasshreyas10', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'LinkedIn — Shreyas Savant',
      sub: 'https://www.linkedin.com/in/shreyas-savant-82a98531a/',
      type: 'EXTERNAL',
      action: () => window.open('https://www.linkedin.com/in/shreyas-savant-82a98531a/', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Springer Paper — Mars Surface Interpretation (ICCCT 2026)',
      sub: 'SegFormer-MiT-B0 on Curiosity & Perseverance rover data',
      type: 'PUBLICATION',
      action: () => openProjectModal('mars-seg')
    },
    {
      title: 'Experience, Leadership & Certifications',
      sub: 'HR & Literary Club Secretary, ArcStack Deputy GS, 5 Certifications',
      type: 'SECTION',
      action: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: 'Copy Email (shreyassavant1045@gmail.com)',
      sub: 'Copy primary email address to clipboard',
      type: 'ACTION',
      action: () => copyText('shreyassavant1045@gmail.com', 'Email')
    },
    {
      title: 'Copy Phone (+91 7019864016)',
      sub: 'Copy phone number to clipboard',
      type: 'ACTION',
      action: () => copyText('+91 7019864016', 'Phone')
    }
  ];

  const allTech = Array.from(new Set(STACK_GROUPS.flatMap((g) => g.items)));
  allTech.forEach((tech) => {
    entries.push({
      title: `Filter by ${tech}`,
      sub: 'Jump to matching projects',
      type: 'STACK',
      action: () => filterByTech(tech)
    });
  });

  return entries;
}

function renderCommandResults(query = '') {
  const list = document.getElementById('cmd-results');
  if (!list) return;
  const q = query.trim().toLowerCase();
  const entries = getCommandEntries().filter(
    (item) => !q || item.title.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q) || item.type.toLowerCase().includes(q)
  );
  selectedCmdIndex = 0;
  list.innerHTML = '';

  entries.slice(0, 12).forEach((item, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cmd-item${idx === 0 ? ' selected' : ''}`;
    btn.innerHTML = `<div><div class="cmd-item-title">${item.title}</div><div class="cmd-item-sub">${item.sub}</div></div><span class="cmd-item-type">${item.type}</span>`;
    btn.addEventListener('click', () => {
      closeCommandPalette();
      item.action();
    });
    li.appendChild(btn);
    list.appendChild(li);
  });

  list._entries = entries.slice(0, 12);
}

function openCommandPalette() {
  const palette = document.getElementById('cmd-palette');
  const input = document.getElementById('cmd-input');
  if (!palette || !input) return;
  palette.hidden = false;
  input.value = '';
  renderCommandResults('');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => input.focus());
}

function closeCommandPalette() {
  const palette = document.getElementById('cmd-palette');
  if (!palette || palette.hidden) return;
  palette.hidden = true;
  document.body.style.overflow = '';
}

function initEvents() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      syncFilterButtons();
      renderProjects();
    });
  });

  const activeTechPill = document.getElementById('active-tech-pill');
  if (activeTechPill) {
    activeTechPill.addEventListener('click', () => {
      activeTech = '';
      renderProjects();
      renderStack();
    });
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
  });

  document.getElementById('modal-close')?.addEventListener('click', closeProjectModal);
  document.getElementById('project-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'project-modal') closeProjectModal();
  });

  document.getElementById('cmd-trigger')?.addEventListener('click', openCommandPalette);
  document.getElementById('cmd-palette')?.addEventListener('click', (e) => {
    if (e.target.id === 'cmd-palette') closeCommandPalette();
  });

  const cmdInput = document.getElementById('cmd-input');
  cmdInput?.addEventListener('input', (e) => renderCommandResults(e.target.value));
  cmdInput?.addEventListener('keydown', (e) => {
    const list = document.getElementById('cmd-results');
    const items = list?.querySelectorAll('.cmd-item') || [];
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex - 1 + items.length) % items.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const entry = list._entries?.[selectedCmdIndex];
      if (entry) {
        closeCommandPalette();
        entry.action();
      }
      return;
    }
    items.forEach((el, idx) => el.classList.toggle('selected', idx === selectedCmdIndex));
    items[selectedCmdIndex]?.scrollIntoView({ block: 'nearest' });
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const palette = document.getElementById('cmd-palette');
      if (palette?.hidden) openCommandPalette();
      else closeCommandPalette();
    } else if (e.key === 'Escape') {
      closeProjectModal();
      closeCommandPalette();
    }
  });

  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  menuToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('copy-email-hero')?.addEventListener('click', () => {
    copyText('shreyassavant1045@gmail.com', 'Email');
  });
  document.getElementById('copy-email-btn')?.addEventListener('click', () => {
    copyText('shreyassavant1045@gmail.com', 'Email');
  });
  document.getElementById('copy-phone-btn')?.addEventListener('click', () => {
    copyText('+91 7019864016', 'Phone');
  });

  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const from = document.getElementById('contact-from').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${from}\n\n${message}`);
    copyText(`From: ${name} (${from})\n\n${message}`, 'Message');
    window.location.href = `mailto:shreyassavant1045@gmail.com?subject=${subject}&body=${body}`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initConstellation();
  initTypewriter();
  renderEcosystem();
  renderProjects();
  renderLabs();
  renderCerts();
  renderStack();
  initEvents();
  initScrollEffects();
  initSpotlightAndTilt();
});
