/**
 * Rohit Gaikwad - Data Analyst & Power BI Developer Portfolio
 * JavaScript Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. Fixed Dark Theme
     ========================================================================== */
  const rootHtml = document.documentElement;
  rootHtml.setAttribute('data-theme', 'dark');
  localStorage.removeItem('rg_portfolio_theme');


  /* ==========================================================================
     2. Animated Dynamic Typing Effect
     ========================================================================== */
  const typingElement = document.getElementById('typingText');
  const roles = [
    'Data Analyst',
    'Power BI Developer',
    'Python Developer',
    'SQL Analyst'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const holdAfterType = 2000;
  const holdAfterDelete = 500;

  function typeEffect() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, holdAfterType);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeEffect, holdAfterDelete);
      return;
    }

    const currentSpeed = isDeleting ? deletingSpeed : typingSpeed;
    setTimeout(typeEffect, currentSpeed);
  }

  // Start typing
  setTimeout(typeEffect, 600);


  /* ==========================================================================
     3. Mobile Navigation & Drawer Handling
     ========================================================================== */
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');

  function openMobileMenu() {
    mobileToggle.classList.add('active');
    mobileToggle.setAttribute('aria-expanded', 'true');
    navMenu.classList.add('active');
    mobileBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileToggle.classList.remove('active');
    mobileToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('active');
    mobileBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('active');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileMenu);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        closeMobileMenu();
      }
    });
  });


  /* ==========================================================================
     4. Active Nav Link on Scroll (ScrollSpy)
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNavLink() {
    const scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (matchingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          matchingLink.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });


  /* ==========================================================================
     5. Technical Skills Filtering
     ========================================================================== */
  const skillTabs = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filterValue = tab.getAttribute('data-filter');

      // Update active tab
      skillTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Filter cards
      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('is-hidden');
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease';
            card.style.opacity = '1';
          }, 20);
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });


  /* ==========================================================================
     6. Projects Filtering
     ========================================================================== */
  const projFilterBtns = document.querySelectorAll('.proj-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filterTag = btn.getAttribute('data-filter');

      // Update active button state
      projFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter project cards
      projectCards.forEach(card => {
        const cardTags = card.getAttribute('data-tags') || '';
        if (filterTag === 'all' || cardTags.includes(filterTag)) {
          card.classList.remove('is-hidden');
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease';
            card.style.opacity = '1';
          }, 20);
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });


  /* ==========================================================================
     7. Case Study Modals (Deep-dive breakdown)
     ========================================================================== */
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const modals = document.querySelectorAll('.modal');
  const modalCloseBtns = document.querySelectorAll('.modal-close, .modal-close-btn, .modal-backdrop');

  function renderFrameTechPills(stackRow, techs) {
    if (!stackRow) return;
    stackRow.innerHTML = '';
    const lbl = document.createElement('span');
    lbl.className = 'project-frame-stack-label';
    lbl.textContent = 'View Stack:';
    stackRow.appendChild(lbl);
    techs.forEach(tech => {
      const pill = document.createElement('span');
      pill.className = 'project-frame-tech-pill';
      pill.textContent = tech;
      stackRow.appendChild(pill);
    });
  }

  function updateModalImageMeta(modal, activeBtn) {
    if (!modal || !activeBtn) return;
    let metaBar = modal.querySelector('.modal-frame-meta');
    if (!metaBar) {
      metaBar = document.createElement('div');
      metaBar.className = 'modal-frame-meta';
      const titleEl = document.createElement('span');
      titleEl.className = 'modal-frame-view-title';
      const stackEl = document.createElement('div');
      stackEl.className = 'project-frame-stack-row';
      metaBar.appendChild(titleEl);
      metaBar.appendChild(stackEl);
      const strip = modal.querySelector('.modal-gallery-strip');
      if (strip && strip.parentNode) {
        strip.parentNode.insertBefore(metaBar, strip);
      }
    }
    const label = activeBtn.querySelector('span')?.textContent?.trim() || 'Dashboard View';
    const buttons = Array.from(modal.querySelectorAll('.modal-gallery-btn'));
    const idx = Math.max(0, buttons.indexOf(activeBtn));
    metaBar.querySelector('.modal-frame-view-title').textContent = `${label} (${idx + 1} / ${buttons.length})`;
    const techs = (activeBtn.getAttribute('data-techs') || '').split(',').map(t => t.trim()).filter(Boolean);
    renderFrameTechPills(metaBar.querySelector('.project-frame-stack-row'), techs);
  }

  function openModal(modalId, initialIdx = null) {
    const targetModal = document.getElementById(modalId);
    if (!targetModal) return;

    const galleryBtns = targetModal.querySelectorAll('.modal-gallery-btn');
    if (galleryBtns.length) {
      const idx = initialIdx !== null && initialIdx >= 0 && initialIdx < galleryBtns.length ? initialIdx : 0;
      galleryBtns[idx].click();
    }

    targetModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus on close button for accessibility
    const closeBtn = targetModal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  document.querySelectorAll('.modal-gallery-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (!modal) return;
      const mainImg = modal.querySelector('.modal-preview-img');
      const nextSrc = btn.getAttribute('data-src');
      const nextAlt = btn.getAttribute('data-alt');
      if (mainImg && nextSrc) {
        mainImg.src = nextSrc;
        if (nextAlt) mainImg.alt = nextAlt;
      }
      modal.querySelectorAll('.modal-gallery-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateModalImageMeta(modal, btn);
    });
  });

  function decorateAnimatedFrame(frameWrap, previewBox) {
    if (frameWrap && !frameWrap.querySelector('.project-frame-orbit')) {
      const pulseWave = document.createElement('div');
      pulseWave.className = 'project-frame-pulse-wave';
      pulseWave.setAttribute('aria-hidden', 'true');

      const orbit = document.createElement('div');
      orbit.className = 'project-frame-orbit';
      orbit.setAttribute('aria-hidden', 'true');
      orbit.innerHTML = '<span class="project-orbit-dot project-orbit-dot-1"></span><span class="project-orbit-dot project-orbit-dot-2"></span>';

      const beam = frameWrap.querySelector('.project-frame-beam');
      frameWrap.insertBefore(pulseWave, beam || null);
      frameWrap.insertBefore(orbit, beam || null);
    }

    if (previewBox && !previewBox.querySelector('.project-frame-corners')) {
      const corners = document.createElement('div');
      corners.className = 'project-frame-corners';
      corners.setAttribute('aria-hidden', 'true');
      corners.innerHTML = [
        '<span class="project-corner project-corner-tl"></span>',
        '<span class="project-corner project-corner-tr"></span>',
        '<span class="project-corner project-corner-bl"></span>',
        '<span class="project-corner project-corner-br"></span>',
      ].join('');
      previewBox.appendChild(corners);
    }
  }

  // Hydrate multi-image switcher, prev/next arrows, and per-image technology pills inside each card frame
  const cardActiveIndexMap = new Map();
  document.querySelectorAll('.project-card').forEach(card => {
    const frameWrap = card.querySelector('.project-frame-wrap');
    const previewWrap = card.querySelector('.project-preview-wrap');
    const previewImg = previewWrap?.querySelector('.project-img');
    const dock = card.querySelector('.project-frame-dock');
    decorateAnimatedFrame(frameWrap, previewWrap);
    const triggerBtn = card.querySelector('.open-modal-btn[data-modal]');
    const modalId = triggerBtn?.getAttribute('data-modal');
    const modal = modalId ? document.getElementById(modalId) : null;
    const modalSlides = modal ? Array.from(modal.querySelectorAll('.modal-gallery-btn')) : [];
    if (!previewWrap || !previewImg || !dock || !modalSlides.length) return;

    const slides = modalSlides.map((btn, idx) => ({
      src: btn.getAttribute('data-src') || '',
      alt: btn.getAttribute('data-alt') || previewImg.alt,
      label: btn.querySelector('span')?.textContent?.trim() || `View ${idx + 1}`,
      techs: (btn.getAttribute('data-techs') || '').split(',').map(t => t.trim()).filter(Boolean),
    })).filter(s => s.src);
    if (!slides.length) return;

    let currentIdx = 0;
    cardActiveIndexMap.set(modalId, 0);

    const viewLabelPill = document.createElement('span');
    viewLabelPill.className = 'project-view-label-pill';
    viewLabelPill.innerHTML = `<span class="project-view-label-dot"></span><span class="project-view-label-text"></span>`;
    previewWrap.appendChild(viewLabelPill);

    const viewsBadge = previewWrap.querySelector('.project-views-badge');
    const stackRow = dock.querySelector('.project-frame-stack-row');
    const thumbsRow = document.createElement('div');
    thumbsRow.className = 'project-card-thumbs';
    dock.appendChild(thumbsRow);

    const setSlide = (nextIdx, animate = true) => {
      currentIdx = (nextIdx + slides.length) % slides.length;
      cardActiveIndexMap.set(modalId, currentIdx);
      const slide = slides[currentIdx];

      previewImg.src = slide.src;
      previewImg.alt = slide.alt;
      if (animate) {
        previewImg.classList.remove('is-switching');
        void previewImg.offsetWidth;
        previewImg.classList.add('is-switching');
      }
      viewLabelPill.querySelector('.project-view-label-text').textContent = slide.label;
      if (viewsBadge) viewsBadge.textContent = `${currentIdx + 1} / ${slides.length} Views`;

      renderFrameTechPills(stackRow, slide.techs);
      thumbsRow.querySelectorAll('.project-thumb-btn').forEach((b, i) => {
        b.classList.toggle('active', i === currentIdx);
      });
    };

    if (slides.length > 1) {
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'project-nav-arrow project-nav-prev';
      prevBtn.setAttribute('aria-label', 'Previous dashboard image');
      prevBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg>';
      prevBtn.addEventListener('click', e => {
        e.stopPropagation();
        setSlide(currentIdx - 1);
      });

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'project-nav-arrow project-nav-next';
      nextBtn.setAttribute('aria-label', 'Next dashboard image');
      nextBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 18 6-6-6-6"/></svg>';
      nextBtn.addEventListener('click', e => {
        e.stopPropagation();
        setSlide(currentIdx + 1);
      });

      previewWrap.appendChild(prevBtn);
      previewWrap.appendChild(nextBtn);

      slides.forEach((slide, idx) => {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = 'project-thumb-btn';
        thumbBtn.title = slide.label;
        const img = document.createElement('img');
        img.src = slide.src;
        img.alt = slide.label;
        img.className = 'project-thumb-mini';
        const txt = document.createElement('span');
        txt.textContent = slide.label;
        thumbBtn.appendChild(img);
        thumbBtn.appendChild(txt);
        thumbBtn.addEventListener('click', e => {
          e.stopPropagation();
          setSlide(idx);
        });
        thumbsRow.appendChild(thumbBtn);
      });
    }

    previewWrap.addEventListener('click', () => {
      openModal(modalId, currentIdx);
    });

    setSlide(0, false);
  });

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.getAttribute('data-modal');
      const cardIdx = cardActiveIndexMap.has(modalId) ? cardActiveIndexMap.get(modalId) : null;
      openModal(modalId, cardIdx);
    });
  });

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      closeModal(modal);
    });
  });

  // Close modal on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(modal => {
        if (modal.classList.contains('active')) {
          closeModal(modal);
        }
      });
      if (navMenu.classList.contains('active')) {
        closeMobileMenu();
      }
    }
  });


  /* ==========================================================================
     8. Copy Email to Clipboard
     ========================================================================== */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailLink = document.getElementById('emailLink');

  if (copyEmailBtn && emailLink) {
    copyEmailBtn.addEventListener('click', async () => {
      const emailText = emailLink.textContent.trim();
      try {
        await navigator.clipboard.writeText(emailText);
        showToast('Email address copied to clipboard!');
        copyEmailBtn.style.color = 'var(--emerald-sql)';
        setTimeout(() => {
          copyEmailBtn.style.color = '';
        }, 2000);
      } catch (err) {
        // Fallback
        const tempInput = document.createElement('input');
        tempInput.value = emailText;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast('Email address copied to clipboard!');
      }
    });
  }


  /* ==========================================================================
     9. Interactive Contact Form Validation & Submission
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const subjectInput = document.getElementById('contactSubject');
  const messageInput = document.getElementById('contactMessage');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function clearErrors() {
    document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
    if (formStatus) {
      formStatus.textContent = '';
      formStatus.className = 'form-status';
      formStatus.style.display = 'none';
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();

      let hasError = false;

      // Name validation
      if (!nameInput.value.trim()) {
        document.getElementById('nameError').textContent = 'Please enter your name.';
        hasError = true;
      }

      // Email validation
      if (!emailInput.value.trim()) {
        document.getElementById('emailError').textContent = 'Please enter your email address.';
        hasError = true;
      } else if (!validateEmail(emailInput.value.trim())) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address.';
        hasError = true;
      }

      // Subject validation
      if (!subjectInput.value.trim()) {
        document.getElementById('subjectError').textContent = 'Please provide an inquiry subject.';
        hasError = true;
      }

      // Message validation
      if (!messageInput.value.trim()) {
        document.getElementById('messageError').textContent = 'Please write your message.';
        hasError = true;
      } else if (messageInput.value.trim().length < 10) {
        document.getElementById('messageError').textContent = 'Message should be at least 10 characters long.';
        hasError = true;
      }

      if (hasError) return;

      // Simulated form submission
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin-icon">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10"></path>
        </svg>
        <span>Sending Message...</span>
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Message Sent Successfully!</span>
        `;
        submitBtn.style.background = 'var(--emerald-sql)';

        formStatus.textContent = 'Thank you, ' + nameInput.value.trim() + '! Your message has been received. I will reply to you shortly.';
        formStatus.className = 'form-status success';
        formStatus.style.display = 'block';

        showToast('Message sent successfully!');
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
            <span>Send Message</span>
          `;
          submitBtn.style.background = '';
        }, 4000);
      }, 1000);
    });
  }


  /* ==========================================================================
     10. Back to Top Button
     ========================================================================== */
  const backToTopBtn = document.getElementById('backToTop');

  function handleBackToTopVisibility() {
    if (!backToTopBtn) return;
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  /* ==========================================================================
     11. Toast Notification Helper
     ========================================================================== */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }


  /* ==========================================================================
     12. Intersection Observer, 3D Tilt, Counters & Constellation Effects
     ========================================================================== */
  const animatedElements = document.querySelectorAll(
    '.section-header, .skills-filter-nav, .projects-filter, .stat-card, .pillar-card, .narrative-card, .info-item, .skill-category-card, .project-card, .timeline-card, .cert-card, .contact-info-card, .channel-item, .contact-resume-cta, .footer-top'
  );

  const observerOptions = {
    threshold: 0.08,
    rootMargin: '0px 0px -30px 0px'
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-on-scroll', 'is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach((el, idx) => {
    el.classList.add('reveal-on-scroll');
    el.style.transitionDelay = `${(idx % 4) * 70}ms`;
    scrollObserver.observe(el);
  });

  // 3D Tilt + Cursor Spotlight on Cards
  const interactiveCards = document.querySelectorAll(
    '.stat-card, .skill-category-card, .project-card, .cert-card'
  );
  interactiveCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      const rx = ((y - rect.height / 2) / rect.height) * -4.5;
      const ry = ((x - rect.width / 2) / rect.width) * 4.5;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Animated Hero KPI Stat Counters
  document.querySelectorAll('.stat-value').forEach(el => {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    let started = false;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started) {
        started = true;
        const start = performance.now();
        const dur = 1000;
        const step = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.disconnect();
      }
    }, { threshold: 0.4 });
    obs.observe(el);
  });

  // Full-Page Ambient Cursor Aura
  window.addEventListener('mousemove', (e) => {
    document.body.style.setProperty('--page-mx', `${e.clientX}px`);
    document.body.style.setProperty('--page-my', `${e.clientY}px`);
  }, { passive: true });

  // Full-Page Data-Constellation Particles across all sections
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const canvas = document.createElement('canvas');
    canvas.className = 'page-constellation-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    let nodes = [];
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(44, Math.max(18, Math.floor(canvas.width / 38)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.0
      }));
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = rootHtml.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(2, 132, 199, 0.35)' : 'rgba(56, 189, 248, 0.45)';
      const lineBase = isLight ? '2, 132, 199' : '56, 189, 248';
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > canvas.height) a.vy *= -1;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 140) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // Scroll Progress Bar
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  window.addEventListener('scroll', () => {
    if (!scrollProgressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min((window.scrollY / maxScroll) * 100, 100) : 0;
    scrollProgressBar.style.width = `${pct}%`;
  }, { passive: true });

});
