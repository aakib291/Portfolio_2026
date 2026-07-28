/* ================================================
   AAKIB KACHCHHI — PORTFOLIO JAVASCRIPT
   ================================================ */

'use strict';

let data;

function renderAbout(data) {
  const intro = document.getElementById('aboutIntro');
  const bio1 = document.getElementById('aboutBio1');
  const bio2 = document.getElementById('aboutBio2');
  const details = document.getElementById('aboutDetails');
  
  if (intro) intro.innerHTML = data.about.introHtml;
  if (bio1) bio1.innerHTML = data.about.bio1;
  if (bio2) bio2.innerHTML = data.about.bio2;
  
  if (details) {
    details.innerHTML = `
      <div class="detail-item">
        <svg class="detail-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--neon-cyan)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>${data.about.location}</span>
      </div>
      <div class="detail-item">
        <svg class="detail-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--neon-cyan)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        <a href="mailto:${data.about.email}">${data.about.email}</a>
      </div>
      <div class="detail-item">
        <svg class="detail-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--neon-cyan)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>${data.about.phone}</span>
      </div>
      <div class="detail-item">
        <svg class="detail-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--neon-cyan)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
        <span>${data.about.degree}</span>
      </div>
    `;
  }

  const statY = document.getElementById('statYears');
  const statP = document.getElementById('statProjects');
  const statT = document.getElementById('statTech');
  if (statY) statY.dataset.target = data.about.yearsExp;
  if (statP) statP.dataset.target = data.about.projectCount;
  if (statT) statT.dataset.target = data.about.techCount;
}

function renderExperience(data) {
  const container = document.getElementById('timelineContainer');
  if (!container) return;
  container.innerHTML = data.experience.map(exp => `
    <div class="timeline-item ${exp.side === 'right' ? 'right' : ''}">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="card-header">
          <div>
            <h3 class="job-title">${exp.jobTitle}</h3>
            <p class="company-name">${exp.company}</p>
          </div>
          <span class="job-duration">${exp.duration}</span>
        </div>
        <ul class="job-points">
          ${exp.points.map(p => `<li>${p}</li>`).join('')}
        </ul>
        <div class="tech-tags">
          ${exp.techTags.map(t => `<span>${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function renderSkills(data) {
  const container = document.getElementById('skillsContainer');
  if (!container) return;
  container.innerHTML = data.skills.map((skill, idx) => `
    <div class="skill-category reveal-up" style="--delay:${idx * 0.1}s">
      <h3 class="category-title"><span class="cat-icon" aria-hidden="true">${skill.icon}</span> ${skill.category}</h3>
      <div class="skill-tags">
        ${skill.tags.map(t => `<span class="skill-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects(data) {
  const container = document.getElementById('projectsContainer');
  if (!container) return;
  container.innerHTML = data.projects.map((proj, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    let footerContent = '';
    
    if (proj.video) {
      footerContent = `
        <button class="btn-demo" id="demoBtn${idx+1}" onclick="openVideoModal('${proj.video}','${proj.title.replace(/'/g, "\\'")}')">
          <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          Watch Demo
        </button>
      `;
    } else if (proj.liveBadge) {
      footerContent = `
        <span class="badge-live">
          <span class="live-dot" aria-hidden="true"></span>
          ${proj.liveBadge}
        </span>
      `;
    }

    return `
      <article class="project-card reveal-up" style="--delay:${idx * 0.1}s">
        <div class="project-number" aria-hidden="true">${num}</div>
        <div class="project-body">
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.description}</p>
          <div class="project-tags">
            ${proj.tags.map(t => `<span>${t}</span>`).join('')}
          </div>
        </div>
        <div class="project-footer">
          ${footerContent}
          <span class="project-type">${proj.type}</span>
        </div>
      </article>
    `;
  }).join('');
}

function renderEducation(data) {
  const container = document.getElementById('educationContainer');
  if (!container) return;
  container.innerHTML = data.education.map((edu, idx) => `
    <div class="edu-card reveal-up" style="--delay:${idx * 0.15}s">
      <div class="edu-icon" aria-hidden="true">${edu.icon}</div>
      <div class="edu-content">
        <h3>${edu.degree}</h3>
        <p class="edu-institution">${edu.institution}</p>
        <p class="edu-duration">${edu.duration}</p>
        <span class="edu-grade">${edu.grade}</span>
      </div>
    </div>
  `).join('');
}

function updateSocialLinks(data) {
  const liLink = document.getElementById('linkedinLink');
  const ghLink = document.getElementById('githubLink');
  const inLink = document.getElementById('instaLink');
  const emLink = document.getElementById('emailLink');
  
  if (liLink && data.socialLinks.linkedin) liLink.href = data.socialLinks.linkedin;
  if (ghLink && data.socialLinks.github) ghLink.href = data.socialLinks.github;
  if (inLink && data.socialLinks.instagram) inLink.href = data.socialLinks.instagram;
  if (emLink && data.socialLinks.email) emLink.href = 'mailto:' + data.socialLinks.email;

  const fLi = document.getElementById('footerLinkedin');
  const fGh = document.getElementById('footerGithub');
  const fEm = document.getElementById('footerEmail');
  if (fLi && data.socialLinks.linkedin) fLi.href = data.socialLinks.linkedin;
  if (fGh && data.socialLinks.github) fGh.href = data.socialLinks.github;
  if (fEm && data.socialLinks.email) fEm.href = 'mailto:' + data.socialLinks.email;
  
  const contactLink = document.getElementById('contactLinkedIn');
  const contactGh = document.getElementById('contactGithub');
  const contactEm = document.getElementById('contactEmail');
  const contactPh = document.getElementById('contactPhone');
  
  if (contactLink && data.socialLinks.linkedin) contactLink.href = data.socialLinks.linkedin;
  if (contactGh && data.socialLinks.github) contactGh.href = data.socialLinks.github;
  if (contactEm && data.about.email) {
    contactEm.href = 'mailto:' + data.about.email;
    const val = contactEm.querySelector('.contact-value');
    if (val) val.textContent = data.about.email;
  }
  if (contactPh && data.about.phone) {
    contactPh.href = 'tel:' + data.about.phone.replace(/\\s/g, '');
    const val = contactPh.querySelector('.contact-value');
    if (val) val.textContent = data.about.phone;
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  data = await PortfolioData.load();

  renderAbout(data);
  renderExperience(data);
  renderSkills(data);
  renderProjects(data);
  renderEducation(data);
  updateSocialLinks(data);
  
  // Re-initialize dynamic bindings
  initObservers();
  initTilt();
  initCursorHover();
  initTimelineProgress();
  initBackToTop();

  // Initialize Typewriter since it needs data.roles
  const roles = data.roles && data.roles.length ? data.roles : ['Software Developer'];
  initTypeWriter(roles);
});

// ===== CUSTOM CURSOR =====
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = -100, mouseY = -100;
let followerX = -100, followerY = -100;

if (cursor && cursorFollower) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower via rAF
  const animateFollower = () => {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  };
  animateFollower();

  // Detect mouse vs touch input
  let hasMouseBeenUsed = false;
  document.addEventListener('mousemove', function detectMouse(e) {
    if (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return;
    if (!hasMouseBeenUsed) {
      hasMouseBeenUsed = true;
      document.body.classList.add('has-mouse');
    }
  }, { passive: true });

  document.addEventListener('touchstart', () => {
    hasMouseBeenUsed = false;
    document.body.classList.remove('has-mouse');
  }, { passive: true });
}

// Cursor hover state
function initCursorHover() {
  if (!cursor) return;
  document.querySelectorAll('a, button, .skill-tag, .project-card, .timeline-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
  });
}


// ===== SCROLL PROGRESS =====
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const total = document.body.scrollHeight - window.innerHeight;
  const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}, { passive: true });


// ===== NAVBAR =====
const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (navLinks && navLinks.classList.contains('open')) {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }
});

// Active nav link on scroll
const sections = Array.from(document.querySelectorAll('section[id]'));
window.addEventListener('scroll', () => {
  const offset = window.scrollY + 120;
  let current = '';
  sections.forEach(sec => {
    if (offset >= sec.offsetTop) current = sec.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    const active = link.getAttribute('href') === '#' + current;
    link.classList.toggle('active', active);
  });
}, { passive: true });


// ===== TYPEWRITER =====
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedText');
let currentRoles = ['Software Developer'];

function typeWriter() {
  if (!typedEl) return;
  const word = currentRoles[roleIdx];
  if (!deleting) {
    charIdx++;
    typedEl.textContent = word.slice(0, charIdx);
    if (charIdx === word.length) {
      deleting = true;
      setTimeout(typeWriter, 2200);
      return;
    }
  } else {
    charIdx--;
    typedEl.textContent = word.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % currentRoles.length;
    }
  }
  setTimeout(typeWriter, deleting ? 55 : 100);
}

function initTypeWriter(rolesArray) {
  if (!typedEl) return;
  currentRoles = rolesArray;
  setTimeout(typeWriter, 1200);
}


// ===== PARTICLE CANVAS =====
const canvas = document.getElementById('heroCanvas');
if (canvas) {
  const ctx    = canvas.getContext('2d');

  let W, H;
  const resizeCanvas = () => {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const mouse = { x: W / 2, y: H / 2 };
  const heroEl = document.querySelector('.hero');
  if (heroEl) {
    heroEl.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
  }

  class Dot {
    constructor() { this.init(); }
    init() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r  = Math.random() * 1.8 + 0.4;
      this.a  = Math.random() * 0.4 + 0.15;
      this.baseVx = this.vx;
      this.baseVy = this.vy;
    }
    update() {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        const force = (130 - dist) / 130;
        this.vx += (dx / dist) * force * 0.6;
        this.vy += (dy / dist) * force * 0.6;
      }
      this.vx += (this.baseVx - this.vx) * 0.04;
      this.vy += (this.baseVy - this.vy) * 0.04;

      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = W;
      if (this.x > W) this.x = 0;
      if (this.y < 0) this.y = H;
      if (this.y > H) this.y = 0;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,212,255,${this.a})`;
      ctx.fill();
    }
  }

  const DOT_COUNT = window.innerWidth < 768 ? 50 : 110;
  const dots = Array.from({ length: DOT_COUNT }, () => new Dot());

  const MAX_DIST = 130;
  const MAX_DIST_SQ = MAX_DIST * MAX_DIST;

  let canvasVisible = true;
  let canvasRAF = null;

  const renderCanvas = () => {
    if (!canvasVisible) { canvasRAF = null; return; }
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dSq = dx * dx + dy * dy;
        if (dSq < MAX_DIST_SQ) {
          const alpha = (1 - Math.sqrt(dSq) / MAX_DIST) * 0.18;
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
      dots[i].update();
      dots[i].draw();
    }

    canvasRAF = requestAnimationFrame(renderCanvas);
  };

  const heroSection = document.getElementById('home');
  if (heroSection) {
    const canvasObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        canvasVisible = entry.isIntersecting;
        if (canvasVisible && !canvasRAF) {
          canvasRAF = requestAnimationFrame(renderCanvas);
        }
      });
    }, { threshold: 0.05 });
    canvasObserver.observe(heroSection);
  }

  canvasRAF = requestAnimationFrame(renderCanvas);
}


// ===== INTERSECTION OBSERVER — REVEAL =====
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

// ===== COUNT-UP STATS =====
const countObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = +el.dataset.target || 0;
    let count    = 0;
    const step   = Math.ceil(target / 35) || 1;
    const timer  = setInterval(() => {
      count += step;
      if (count >= target) {
        count = target;
        clearInterval(timer);
      }
      el.textContent = count;
    }, 45);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });

function initObservers() {
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .timeline-item, .skill-category, .project-card, .edu-card'
  );
  revealEls.forEach(el => revealObs.observe(el));

  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => countObs.observe(el));
}


// ===== TIMELINE SCROLL PROGRESS =====
function initTimelineProgress() {
  const timeline = document.getElementById('timelineContainer');
  const progress = document.getElementById('timelineProgress');
  if (!timeline || !progress) return;

  function updateProgress() {
    const rect = timeline.getBoundingClientRect();
    const windowH = window.innerHeight;
    const timelineTop = rect.top;
    const timelineHeight = rect.height;

    if (timelineTop > windowH) {
      progress.style.height = '0px';
      return;
    }

    const scrolled = windowH - timelineTop;
    const totalScrollable = timelineHeight + windowH;
    const pct = Math.min(Math.max(scrolled / totalScrollable, 0), 1);
    progress.style.height = (pct * timelineHeight) + 'px';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}


// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// ===== VIDEO MODAL =====
const videoModal  = document.getElementById('videoModal');
const modalVideo  = document.getElementById('modalVideo');
const modalTitle  = document.getElementById('modalTitle');
const modalClose  = document.getElementById('modalClose');
const modalBG     = document.getElementById('modalBackdrop');

function openVideoModal(src, title) {
  modalTitle.textContent = title + ' — Project Demo';
  modalVideo.src = src;
  videoModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  modalVideo.focus();
}

function closeVideoModal() {
  videoModal.classList.remove('active');
  modalVideo.pause();
  // Short delay then clear src to allow fade-out animation
  setTimeout(() => { modalVideo.src = ''; }, 350);
  document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeVideoModal);
if (modalBG) modalBG.addEventListener('click', closeVideoModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) closeVideoModal();
});

// Expose to inline onclick attributes
window.openVideoModal  = openVideoModal;
window.closeVideoModal = closeVideoModal;


// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');

if (contactForm && submitBtn) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('formName').value.trim();
    const email   = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) {
      showFormFeedback('Please fill in all required fields.', false);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending…</span>';

    try {
      const subject = document.getElementById('formSubject').value.trim();
      const payload = { name, email, subject, message };

      const response = await fetch('https://radiant-sprinkles-9f2b07.netlify.app/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        submitBtn.innerHTML = '<span>Message Sent ✓</span>';
        submitBtn.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
        contactForm.reset();
        showFormFeedback('Thanks! I\'ll get back to you soon.', true);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (err) {
      showFormFeedback('Something went wrong. Please try again or email me directly.', false);
    } finally {
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        submitBtn.innerHTML = `
          <span>Send Message</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>`;
      }, 3500);
    }
  });

  function showFormFeedback(msg, success) {
    const existing = contactForm.querySelector('.form-feedback');
    if (existing) existing.remove();
    const el = document.createElement('p');
    el.className = 'form-feedback';
    el.textContent = msg;
    el.style.cssText = `
      color: ${success ? 'var(--neon-green)' : 'var(--neon-pink)'};
      font-size: 0.82rem; margin-top: -0.5rem;`;
    contactForm.insertBefore(el, submitBtn);
    setTimeout(() => el.remove(), 4000);
  }
}


// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (href === '#') return; // allow Instagram placeholder
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ===== SKILL TAG tilt 3D on hover =====
function initTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width  / 2;
      const cy = rect.height / 2;
      const rotX =  ((y - cy) / cy) * 6;
      const rotY = -((x - cx) / cx) * 6;
      card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      card.style.transition = 'transform 0.1s, border-color 0.3s, box-shadow 0.3s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'all 0.4s var(--ease-out)';
    });
  });
}
