/* ============================================================
   PILAFORM™ — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── NAV SCROLL ─────────────────────────────────────────────
  const nav = document.getElementById('main-nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  // ─── MOBILE MENU ────────────────────────────────────────────
  const menuBtn  = document.getElementById('menu-btn');
  const mobileNav    = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');

  function closeMobileMenu() {
    mobileNav?.classList.remove('open');
    mobileOverlay?.classList.remove('show');
    document.body.style.overflow = '';
  }
  menuBtn?.addEventListener('click', () => {
    const isOpen = mobileNav?.classList.toggle('open');
    mobileOverlay?.classList.toggle('show', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  mobileOverlay?.addEventListener('click', closeMobileMenu);
  document.querySelectorAll('.mobile-nav a').forEach(a => a.addEventListener('click', closeMobileMenu));

  // ─── SCROLL REVEAL (Intersection Observer) ──────────────────
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  // ─── SMOOTH SCROLL ──────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── COUNTER ANIMATION ──────────────────────────────────────
  function animateCounter(el, target, suffix = '', duration = 2000) {
    const start = 0;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      el.textContent = current.toLocaleString('de-DE') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounter(document.getElementById('stat-1'), 50000, '', 2200);
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsBar);
  }

  // ─── STICKY ADD TO CART (Product Page) ──────────────────────
  const stickyAtc = document.querySelector('.sticky-atc');
  const atcSection = document.querySelector('.product-atc-block');
  if (stickyAtc && atcSection) {
    const atcObserver = new IntersectionObserver((entries) => {
      stickyAtc.classList.toggle('visible', !entries[0].isIntersecting);
    }, { threshold: 0 });
    atcObserver.observe(atcSection);
  }

  // ─── GALLERY THUMBNAILS ─────────────────────────────────────
  const thumbs = document.querySelectorAll('.gallery-thumb');
  const galleryMain = document.querySelector('.gallery-main');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      // Swap emoji/image content
      if (galleryMain) {
        const content = thumb.getAttribute('data-content') || thumb.textContent;
        const mainInner = galleryMain.querySelector('.gallery-main-inner');
        if (mainInner) {
          mainInner.style.opacity = '0';
          setTimeout(() => {
            mainInner.textContent = content;
            mainInner.style.opacity = '1';
          }, 200);
        }
      }
    });
  });

  // ─── QUANTITY PICKER ────────────────────────────────────────
  document.querySelectorAll('.qty-picker').forEach(picker => {
    const numEl = picker.querySelector('.qty-picker-num');
    picker.querySelector('.qty-minus')?.addEventListener('click', () => {
      const val = parseInt(numEl?.textContent || '1');
      if (val > 1 && numEl) numEl.textContent = val - 1;
    });
    picker.querySelector('.qty-plus')?.addEventListener('click', () => {
      const val = parseInt(numEl?.textContent || '1');
      if (numEl) numEl.textContent = val + 1;
    });
  });

  // Sticky qty buttons
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.qty-input');
      const numEl = container?.querySelector('.qty-num');
      if (!numEl) return;
      const val = parseInt(numEl.textContent);
      const isPlus = btn.classList.contains('plus');
      if (isPlus) numEl.textContent = val + 1;
      else if (val > 1) numEl.textContent = val - 1;
    });
  });

  // ─── PRODUCT TABS ────────────────────────────────────────────
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      const tabContainer = btn.closest('.product-tabs-section');
      tabContainer?.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      tabContainer?.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      tabContainer?.querySelector(`#tab-${tabId}`)?.classList.add('active');
    });
  });

  // ─── UPSELL TOGGLE ──────────────────────────────────────────
  document.querySelectorAll('.upsell-item').forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('selected');
      updateTotalPrice();
    });
  });

  function updateTotalPrice() {
    const basePrice  = parseFloat(document.getElementById('base-price')?.textContent?.replace('€', '') || '149');
    const selected   = document.querySelectorAll('.upsell-item.selected');
    let total = basePrice;
    selected.forEach(item => {
      total += parseFloat(item.getAttribute('data-price') || '0');
    });
    const totalEl = document.getElementById('total-price');
    if (totalEl) totalEl.textContent = `€${total.toFixed(0)}`;
  }

  // ─── VARIANT SELECTION ──────────────────────────────────────
  document.querySelectorAll('.variant-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.variant-options');
      group?.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ─── ADD TO CART BUTTON ─────────────────────────────────────
  let cartCount = 0;
  const cartCountEl = document.querySelector('.cart-count');

  document.querySelectorAll('.atc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      cartCount++;
      if (cartCountEl) cartCountEl.textContent = cartCount;

      // Button feedback
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '✓ Zum Warenkorb hinzugefügt!';
      btn.style.background = '#00FF88';
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
      }, 2000);

      // Cart shake animation
      const cartBtn = document.getElementById('cart-btn');
      cartBtn?.classList.add('cart-shake');
      setTimeout(() => cartBtn?.classList.remove('cart-shake'), 600);
    });
  });

  // ─── EXIT INTENT ─────────────────────────────────────────────
  let exitShown = false;
  let exitTimer = null;
  const popup = document.getElementById('exit-popup');

  if (popup) {
    document.addEventListener('mouseleave', (e) => {
      if (e.clientY <= 0 && !exitShown && !sessionStorage.getItem('pilaform_exit_seen')) {
        exitShown = true;
        sessionStorage.setItem('pilaform_exit_seen', '1');
        popup.classList.add('show');
        startExitTimer();
      }
    });
  }

  function startExitTimer() {
    let seconds = 600;
    const timerEl = document.getElementById('exit-timer');
    exitTimer = setInterval(() => {
      seconds--;
      if (timerEl) {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        timerEl.textContent = `${m}:${s.toString().padStart(2, '0')}`;
      }
      if (seconds <= 0) {
        clearInterval(exitTimer);
        closeExitPopup();
      }
    }, 1000);
  }

  // ─── EMAIL FORM ──────────────────────────────────────────────
  const emailForm = document.getElementById('email-form');
  if (emailForm) {
    emailForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = emailForm.querySelector('input');
      const btn   = emailForm.querySelector('button');
      if (btn) {
        btn.textContent = '✓ Code gesendet!';
        btn.style.background = '#00FF88';
        btn.style.color = '#080808';
      }
      if (input) input.value = '';
      setTimeout(() => {
        if (btn) { btn.textContent = 'Rabatt sichern →'; btn.style.background = ''; btn.style.color = ''; }
      }, 3000);
    });
  }

  // ─── PARALLAX HERO ──────────────────────────────────────────
  const heroGlow = document.querySelector('.hero-glow');
  if (heroGlow) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 60;
      const y = (e.clientY / window.innerHeight - 0.5) * 60;
      heroGlow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    }, { passive: true });
  }

  // ─── CART SHAKE ANIMATION ────────────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    @keyframes cart-shake {
      0%, 100% { transform: rotate(0deg); }
      20% { transform: rotate(-10deg); }
      40% { transform: rotate(10deg); }
      60% { transform: rotate(-8deg); }
      80% { transform: rotate(8deg); }
    }
    .cart-shake { animation: cart-shake 0.5s ease; }
    .gallery-main-inner { transition: opacity 0.2s ease; }
  `;
  document.head.appendChild(style);

  // ─── IMAGE ZOOM (Gallery) ────────────────────────────────────
  const galleryMainEl = document.querySelector('.gallery-main');
  if (galleryMainEl) {
    galleryMainEl.addEventListener('mousemove', (e) => {
      const rect = galleryMainEl.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      galleryMainEl.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
    });
    galleryMainEl.addEventListener('mouseleave', () => {
      galleryMainEl.style.transform = '';
    });
  }

});

// ─── GLOBAL FUNCTIONS ───────────────────────────────────────────
function toggleFaq(question) {
  const item = question.closest('.faq-item');
  const wasActive = item.classList.contains('active');
  // Close all
  document.querySelectorAll('.faq-item.active').forEach(i => i.classList.remove('active'));
  if (!wasActive) item.classList.add('active');
}

function closeExitPopup() {
  const popup = document.getElementById('exit-popup');
  if (popup) {
    popup.classList.remove('show');
    popup.style.opacity = '0';
    setTimeout(() => { popup.style.display = 'none'; }, 300);
  }
}

function copyCode() {
  navigator.clipboard?.writeText('PILAFORM15').catch(() => {});
  const btn = document.querySelector('.exit-code-copy');
  if (btn) {
    btn.textContent = '✓ Kopiert!';
    setTimeout(() => { btn.textContent = 'KOPIEREN'; }, 2000);
  }
}

function handleEmailSubmit(e) {
  e.preventDefault();
}
