/* ============================================================
   NORTE VIDROS — script.js
   Vidraçaria Vidro Norte · Cianorte/PR
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────────
   1. HEADER SCROLL SHADOW
   ────────────────────────────────────────────── */
(function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ──────────────────────────────────────────────
   2. MOBILE MENU
   ────────────────────────────────────────────── */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay    = document.getElementById('overlay');

  if (!hamburger || !mobileMenu) return;

  const openMenu = () => {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('active');
    mobileMenu.setAttribute('aria-hidden', 'false');
    overlay && overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    overlay && overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    if (hamburger.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  hamburger.addEventListener('click', toggleMenu);

  // Fechar ao clicar no overlay
  overlay && overlay.addEventListener('click', closeMenu);

  // Fechar ao clicar nos links do menu
  document.querySelectorAll('[data-close-menu]').forEach((el) => {
    el.addEventListener('click', closeMenu);
  });

  // Fechar com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.classList.contains('active')) {
      closeMenu();
      hamburger.focus();
    }
  });
})();

/* ──────────────────────────────────────────────
   3. SMOOTH SCROLL (para navegadores sem suporte nativo)
   ────────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = document.getElementById('header')?.offsetHeight || 70;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth',
      });
    });
  });
})();

/* ──────────────────────────────────────────────
   4. WHATSAPP FLOAT BUTTON (aparece após 300px)
   ────────────────────────────────────────────── */
(function initWhatsappFloat() {
  const floatBtn = document.getElementById('whatsapp-float');
  if (!floatBtn) return;

  const THRESHOLD = 300;

  const toggleFloat = () => {
    if (window.scrollY > THRESHOLD) {
      floatBtn.classList.add('visible');
    } else {
      floatBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', toggleFloat, { passive: true });
  toggleFloat(); // Estado inicial
})();

/* ──────────────────────────────────────────────
   5. SCROLL REVEAL (IntersectionObserver)
   ────────────────────────────────────────────── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  // Fallback para navegadores sem suporte
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
})();

/* ──────────────────────────────────────────────
   6. LIGHTBOX DA GALERIA
   ────────────────────────────────────────────── */
(function initLightbox() {
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightbox-img');
  const closeBtn     = document.getElementById('lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery__item');

  if (!lightbox || !lightboxImg || !galleryItems.length) return;

  const openLightbox = (img) => {
    lightboxImg.src  = img.src;
    lightboxImg.alt  = img.alt;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  };

  // Abrir ao clicar no item da galeria
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && img.complete && img.naturalWidth > 0) {
        openLightbox(img);
      }
    });

    // Acessibilidade: abrir com Enter/Space
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const img = item.querySelector('img');
        if (img && img.complete && img.naturalWidth > 0) {
          openLightbox(img);
        }
      }
    });
  });

  // Fechar
  closeBtn && closeBtn.addEventListener('click', closeLightbox);

  // Fechar clicando fora da imagem
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Fechar com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
})();

/* ──────────────────────────────────────────────
   7. LAZY LOADING FALLBACK (para imagens)
      Adiciona classe de erro se imagem não carregar
   ────────────────────────────────────────────── */
(function initImageFallback() {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.addEventListener('error', () => {
      img.closest('.gallery__item, .service-card')?.classList.add('img-error');
      // Placeholder visual inline
      img.style.opacity = '0';
    });
  });
})();

/* ──────────────────────────────────────────────
   FIM — script.js
   ────────────────────────────────────────────── */
