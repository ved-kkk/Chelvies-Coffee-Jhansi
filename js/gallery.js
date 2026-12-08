/* ==========================================================================
   Chelvies Coffee | Jhansi — Gallery Carousel, Filters & Lightbox Modal
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const Data = window.ChelviesData;
    if (!Data) return;

    const isSubPage = window.location.pathname.indexOf('/pages/') !== -1;
    const assetPrefix = isSubPage ? '../' : '';

    /* ----------------------------------------------------------------------
       Homepage Horizontal Carousel Controls
       ---------------------------------------------------------------------- */
    const track = document.getElementById('home-gallery-track');
    const prevArrow = document.getElementById('carousel-prev');
    const nextArrow = document.getElementById('carousel-next');

    if (track && prevArrow && nextArrow) {
      const scrollStep = function () {
        const card = track.querySelector('.gallery-card');
        return card ? card.getBoundingClientRect().width + 24 : 320;
      };

      prevArrow.addEventListener('click', function () {
        track.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
      });

      nextArrow.addEventListener('click', function () {
        track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
      });
    }

    /* ----------------------------------------------------------------------
       Gallery Filter Tabs (Works on Home & pages/gallery.html)
       ---------------------------------------------------------------------- */
    const filterTabs = Array.from(document.querySelectorAll('[data-gallery-filter]'));
    const galleryCards = Array.from(document.querySelectorAll('[data-gallery-cat]'));

    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const chosen = tab.getAttribute('data-gallery-filter') || 'all';
        filterTabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-pressed', String(active));
        });

        galleryCards.forEach(function (card) {
          const cat = card.getAttribute('data-gallery-cat');
          const match = chosen === 'all' || cat === chosen;
          card.style.display = match ? '' : 'none';
        });
      });
    });

    /* ----------------------------------------------------------------------
       Accessible Lightbox Modal
       ---------------------------------------------------------------------- */
    const modal = document.getElementById('gallery-lightbox');
    const modalImg = document.getElementById('lightbox-img');
    const modalTitle = document.getElementById('lightbox-title');
    const modalCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!modal || !modalImg) return;

    let activeIndex = 0;

    function openLightbox(index) {
      activeIndex = (index + Data.GALLERY_ITEMS.length) % Data.GALLERY_ITEMS.length;
      const item = Data.GALLERY_ITEMS[activeIndex];
      modalImg.src = assetPrefix + item.image;
      modalImg.alt = item.alt;
      if (modalTitle) modalTitle.textContent = item.title;
      if (modalCaption) modalCaption.textContent = item.caption;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', function (event) {
      const trigger = event.target.closest('[data-lightbox-id]');
      if (!trigger) return;
      const id = trigger.getAttribute('data-lightbox-id');
      const idx = Data.GALLERY_ITEMS.findIndex(function (item) {
        return item.id === id;
      });
      if (idx !== -1) {
        openLightbox(idx);
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        openLightbox(activeIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        openLightbox(activeIndex + 1);
      });
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', function (event) {
      if (!modal.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') openLightbox(activeIndex - 1);
      if (event.key === 'ArrowRight') openLightbox(activeIndex + 1);
    });
  });
})();
