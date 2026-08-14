/* =============================================================
   PORTFOLIO — script.js
   ✏️ Sections marked with ✏️ CHANGE still need your input
============================================================= */

/* ─────────────────────────────────────
   NAVBAR — frosted glass on scroll
───────────────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30);
});

/* ─────────────────────────────────────
   MOBILE MENU TOGGLE
───────────────────────────────────── */
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger');
  const isOpen = links.classList.contains('mobile-open');

  if (isOpen) {
    links.classList.remove('mobile-open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  } else {
    links.classList.add('mobile-open');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

// Close mobile menu when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    if (links.classList.contains('mobile-open')) {
      links.classList.remove('mobile-open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

// Close mobile menu on window resize past breakpoint
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    const links = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    links.classList.remove('mobile-open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  }
});

/* ─────────────────────────────────────
   TYPING ANIMATION — your real roles
───────────────────────────────────── */
const typingTexts = [
  'a Software Engineer',
  'an AI / ML Developer',
  'a Generative AI Enthusiast',
  'a Python Developer',
  'a Deep Learning Explorer',
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  if (!typedEl) return;
  const currentText = typingTexts[textIndex];

  if (isDeleting) {
    typedEl.textContent = currentText.substring(0, charIndex);
    charIndex--;
  } else {
    typedEl.textContent = currentText.substring(0, charIndex);
    charIndex++;
  }

  let typingSpeed = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex > currentText.length) {
    // Finished typing full word: pause before deleting
    typingSpeed = 2000;
    isDeleting = true;
    charIndex = currentText.length;
  } else if (isDeleting && charIndex < 0) {
    // Finished deleting: pause briefly then move to next word
    isDeleting = false;
    textIndex = (textIndex + 1) % typingTexts.length;
    charIndex = 0;
    typingSpeed = 400;
  }

  setTimeout(typeLoop, typingSpeed);
}

// Initialize typing animation
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', typeLoop);
} else {
  typeLoop();
}

/* ─────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────── */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    revealIO.unobserve(e.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach(el => revealIO.observe(el));

/* ─────────────────────────────────────
   SKILL BARS
───────────────────────────────────── */
const barIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.sbar-item').forEach(b => b.classList.add('visible'));
    barIO.unobserve(e.target);
  });
}, { threshold: 0.2 });

const barsWrap = document.getElementById('skill-bars-container');
if (barsWrap) barIO.observe(barsWrap);

/* ─────────────────────────────────────
   PROJECT COMPLETION BARS
───────────────────────────────────── */
const projIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    projIO.unobserve(e.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.proj-card').forEach(el => projIO.observe(el));

/* ─────────────────────────────────────
   ACTIVE NAV LINK ON SCROLL
───────────────────────────────────── */
const navSections = ['hero', 'about', 'skills', 'projects', 'experience', 'playground', 'contact'];

window.addEventListener('scroll', () => {
  let current = '';
  navSections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
});

/* ─────────────────────────────────────
   PLAYGROUND — Pipeline Stage Demo
───────────────────────────────────── */
function activateStage(el, msg) {
  document.querySelectorAll('.pipe-stage').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('pipe-status').textContent = '✓ ' + msg;
}

/* ─────────────────────────────────────
   PLAYGROUND — Role Fit Scorer
───────────────────────────────────── */
function scoreRole(el, score, msg) {
  document.querySelectorAll('.matcher-role').forEach(r => r.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('match-fill').style.width  = score + '%';
  document.getElementById('match-txt').textContent   = 'Match Score: ' + score + '% — ' + msg;
}

/* ─────────────────────────────────────
   PLAYGROUND — Portfolio Chatbot
   Answers reflect resume data
───────────────────────────────────── */
const qa = [
  {
    keywords: ['skill', 'tech', 'stack', 'expertise', 'know'],
    answer: 'I work primarily with Python, PyTorch, HuggingFace Transformers, Stable Diffusion, and Google Generative AI. I\'m also comfortable with Java, C++ basics, NumPy, Pandas, Scikit-learn, and tools like Git, VS Code, Jupyter, and MySQL.'
  },
  {
    keywords: ['experience', 'years', 'work', 'career', 'internship'],
    answer: 'I completed a Generative AI Internship at IBM Developer Skills Network in 2026, where I worked on AI/ML models, NLP pipelines, diffusion models, and API-based AI services using Google Colab.'
  },
  {
    keywords: ['available', 'hire', 'job', 'opportunity', 'open', 'looking'],
    answer: 'Yes! I am actively looking for software engineering and AI/ML roles. I am based in Bangalore, India and open to exciting opportunities. Feel free to reach out via the contact form!'
  },
  {
    keywords: ['project', 'built', 'shipped', 'portfolio', 'made'],
    answer: 'I\'ve built three flagship projects: a BERT-based Fake News Detection System, a Text-to-Image Generator using Stable Diffusion, and an AI Chatbot powered by Google Gemini. Check out the Projects section for full details!'
  },
  {
    keywords: ['contact', 'reach', 'email', 'message', 'connect'],
    answer: 'You can reach me through the contact form below, or find me on LinkedIn and GitHub. ✏️ Add your email/LinkedIn link in the contact section of index.html.'
  },
  {
    keywords: ['location', 'where', 'based', 'city', 'country'],
    answer: 'I\'m based in Bangalore, India. Originally from Patna, Bihar. Open to relocation for the right opportunity!'
  },
  {
    keywords: ['education', 'degree', 'university', 'study', 'college', 'cgpa', 'gpa'],
    answer: 'I\'m pursuing a B.Tech in Computer Science Engineering at Integral University, Lucknow (2024–2028) with a CGPA of 9.54. I scored 75% in Class XII and 78% in Class X from DAV Public School, Patna.'
  },
  {
    keywords: ['ai', 'machine learning', 'deep learning', 'ml', 'generative'],
    answer: 'AI/ML is my core passion! I have hands-on experience with CNNs, RNNs, Transformers, NLP preprocessing, diffusion models, and LLMs including Google Gemini and GPT-2. I also completed the IBM Generative AI Internship.'
  },
  {
    keywords: ['python', 'language', 'programming', 'code'],
    answer: 'Python is my primary language. I also know Java (OOP) and C++ basics. On the Python side I regularly use PyTorch, HuggingFace, NumPy, Pandas, Matplotlib, Gradio, and the Google Generative AI SDK.'
  },
  {
    keywords: ['certification', 'cert', 'achievement', 'award'],
    answer: 'I completed the IBM Developer Skills Network Generative AI Virtual Internship certification with hands-on AI/ML project experience. I also actively solve DSA problems on competitive coding platforms.'
  },
];

function sendChat() {
  const input = document.getElementById('chat-in');
  const box   = document.getElementById('chat-box');
  const text  = input.value.trim();
  if (!text) return;

  box.innerHTML += `<div class="chat-msg user">${escapeHtml(text)}</div>`;
  input.value = '';

  const lower = text.toLowerCase();
  const match = qa.find(item => item.keywords.some(k => lower.includes(k)));
  const reply = match
    ? match.answer
    : "Great question! I might not have an answer for that yet — feel free to use the contact form to reach out directly!";

  setTimeout(() => {
    box.innerHTML += `<div class="chat-msg bot"><strong>Bot:</strong> ${reply}</div>`;
    box.scrollTop  = box.scrollHeight;
  }, 600);

  box.scrollTop = box.scrollHeight;
}

document.addEventListener('DOMContentLoaded', () => {
  const chatInput = document.getElementById('chat-in');
  if (chatInput) {
    chatInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') sendChat();
    });
  }
});

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ─────────────────────────────────────
   CONTACT FORM
───────────────────────────────────── */
function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('contact-submit');
  btn.textContent = 'Sending…';
  btn.style.opacity = '.6';
  btn.disabled = true;

  // Replace with a real service like EmailJS or Formspree for actual sending
  setTimeout(() => {
    btn.textContent       = '✓ Message Sent!';
    btn.style.opacity     = '1';
    btn.style.background  = 'var(--green)';
    btn.disabled          = false;
    e.target.reset();
    setTimeout(() => {
      btn.textContent      = 'Send Message →';
      btn.style.background = '';
    }, 3500);
  }, 1200);
}
