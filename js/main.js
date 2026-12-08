/* ==========================================================================
   Chelvies Coffee | Jhansi — Global Site Interactions & Order Bag State
   Pure Vanilla JavaScript (Zero Frameworks)
   ========================================================================== */

(function () {
  'use strict';

  const BAG_STORAGE_KEY = 'chelvies_jhansi_order_bag_v1';
  const ANNOUNCEMENT_KEY = 'chelvies_jhansi_announcement_closed';
  const NEWSLETTER_KEY = 'chelvies_jhansi_newsletter_email';

  const Data = window.ChelviesData;

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      toast.className = 'site-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Order Bag State (Persisted in localStorage)
     ------------------------------------------------------------------------ */
  function readBag() {
    try {
      const raw = localStorage.getItem(BAG_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveBag(entries) {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(entries));
    } catch (_) {
      // Ignore private browsing storage restrictions
    }
  }

  function addItemToBag(itemId) {
    if (!Data) return;
    const item = Data.MENU_ITEMS.find(function (m) {
      return m.id === itemId;
    });
    if (!item) return;

    const bag = readBag();
    const existing = bag.find(function (entry) {
      return entry.id === item.id;
    });
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({
        id: item.id,
        name: item.name,
        price: item.price,
        categoryLabel: item.categoryLabel,
        qty: 1,
      });
    }
    saveBag(bag);
    renderBagUI();
    showToast('Added ' + item.name + ' to Order Bag');
  }

  function updateItemQty(itemId, delta) {
    const bag = readBag();
    const next = [];
    for (let i = 0; i < bag.length; i += 1) {
      const entry = bag[i];
      if (entry.id === itemId) {
        const newQty = entry.qty + delta;
        if (newQty > 0) {
          next.push(Object.assign({}, entry, { qty: newQty }));
        }
      } else {
        next.push(entry);
      }
    }
    saveBag(next);
    renderBagUI();
  }

  function clearBag() {
    saveBag([]);
    renderBagUI();
  }

  function renderBagUI() {
    if (!Data) return;
    const bag = readBag();
    const totals = Data.calculateBagTotals(bag);

    // Update every header count badge
    document.querySelectorAll('[data-bag-count]').forEach(function (el) {
      el.textContent = String(totals.itemCount);
    });

    const listEl = document.getElementById('order-bag-items');
    const summaryEl = document.getElementById('order-bag-summary');
    const checkoutForm = document.getElementById('bag-checkout-form');
    const emptyEl = document.getElementById('order-bag-empty');
    if (!listEl) return;

    listEl.innerHTML = '';

    if (bag.length === 0) {
      if (emptyEl) emptyEl.hidden = false;
      if (summaryEl) summaryEl.hidden = true;
      if (checkoutForm) checkoutForm.hidden = true;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    if (summaryEl) summaryEl.hidden = false;
    if (checkoutForm) checkoutForm.hidden = false;

    bag.forEach(function (entry) {
      const row = document.createElement('div');
      row.className = 'bag-item';
      row.innerHTML =
        '<div>' +
        '<div class="menu-item-name">' + escapeHtml(entry.name) + '</div>' +
        '<div class="menu-item-note">' + Data.formatINR(entry.price) + ' each</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
        '<div class="bag-qty-controls">' +
        '<button type="button" class="bag-qty-btn" data-bag-dec="' + escapeHtml(entry.id) + '" aria-label="Decrease quantity of ' + escapeHtml(entry.name) + '">−</button>' +
        '<span class="bag-qty-val tabular-nums">' + entry.qty + '</span>' +
        '<button type="button" class="bag-qty-btn" data-bag-inc="' + escapeHtml(entry.id) + '" aria-label="Increase quantity of ' + escapeHtml(entry.name) + '">+</button>' +
        '</div>' +
        '<span class="menu-item-price">' + Data.formatINR(entry.price * entry.qty) + '</span>' +
        '</div>';
      listEl.appendChild(row);
    });

    const subEl = document.getElementById('bag-subtotal');
    const gstEl = document.getElementById('bag-gst');
    const totalEl = document.getElementById('bag-total');
    if (subEl) subEl.textContent = Data.formatINR(totals.subtotal);
    if (gstEl) gstEl.textContent = Data.formatINR(totals.gst);
    if (totalEl) totalEl.textContent = Data.formatINR(totals.total);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openBagDrawer() {
    const drawer = document.getElementById('order-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !backdrop) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBagDrawer() {
    const drawer = document.getElementById('order-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Dismissible Announcement Bar
     ------------------------------------------------------------------------ */
  function initAnnouncementBar() {
    const bar = document.getElementById('announcement-bar');
    const closeBtn = document.getElementById('announcement-close');
    if (!bar) return;

    try {
      if (sessionStorage.getItem(ANNOUNCEMENT_KEY) === '1') {
        bar.classList.add('is-hidden');
      }
    } catch (_) {
      // Ignore
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        bar.classList.add('is-hidden');
        try {
          sessionStorage.setItem(ANNOUNCEMENT_KEY, '1');
        } catch (_) {
          // Ignore
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Sticky Header Scroll State & Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById('site-header');
    if (header) {
      const onScroll = function () {
        if (window.scrollY > 40) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const toggle = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        drawer.classList.toggle('is-open', !expanded);
        document.body.style.overflow = !expanded ? 'hidden' : '';
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          toggle.setAttribute('aria-expanded', 'false');
          drawer.classList.remove('is-open');
          document.body.style.overflow = '';
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Hero Editorial Crossfade Slideshow
     ------------------------------------------------------------------------ */
  function initHeroSlideshow() {
    const container = document.getElementById('hero-slideshow');
    if (!container) return;

    const slides = Array.from(container.querySelectorAll('.hero-slide'));
    const dots = Array.from(container.querySelectorAll('.hero-dot'));
    const captionEl = document.getElementById('hero-caption');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    if (slides.length < 2) return;

    let current = 0;
    let intervalId = null;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        slide.classList.toggle('is-active', idx === current);
        slide.setAttribute('aria-hidden', String(idx !== current));
      });
      dots.forEach(function (dot, idx) {
        dot.classList.toggle('is-active', idx === current);
        dot.setAttribute('aria-pressed', String(idx === current));
      });
      if (captionEl) {
        captionEl.textContent = slides[current].getAttribute('data-caption') || '';
      }
    }

    function startAuto() {
      stopAuto();
      intervalId = window.setInterval(function () {
        goTo(current + 1);
      }, 7000);
    }

    function stopAuto() {
      if (intervalId) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goTo(current - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goTo(current + 1);
        startAuto();
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        goTo(idx);
        startAuto();
      });
    });

    container.addEventListener('mouseenter', stopAuto);
    container.addEventListener('mouseleave', startAuto);

    goTo(0);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startAuto();
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Choreography (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Footer Newsletter Signup & Smooth Back-to-Top
     ------------------------------------------------------------------------ */
  function initFooter() {
    const form = document.getElementById('footer-newsletter-form');
    const input = document.getElementById('footer-newsletter-email');
    const msg = document.getElementById('footer-newsletter-msg');

    if (form && input && msg) {
      try {
        const saved = localStorage.getItem(NEWSLETTER_KEY);
        if (saved) {
          msg.textContent = 'Subscribed (' + saved + ') — see you in Civil Lines.';
        }
      } catch (_) {
        // Ignore
      }

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const email = input.value.trim();
        if (!email || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
          msg.textContent = 'Please enter a valid email address.';
          input.focus();
          return;
        }
        try {
          localStorage.setItem(NEWSLETTER_KEY, email);
        } catch (_) {
          // Ignore
        }
        msg.textContent = 'Welcome to the Chelvies Jhansi coffee letter.';
        input.value = '';
        showToast('Subscribed to Chelvies Coffee letter');
      });
    }

    document.querySelectorAll('[data-back-to-top]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Global Event Delegation (Bag Buttons, Drawer Checkout, Quick-Add)
     ------------------------------------------------------------------------ */
  function initOrderBagListeners() {
    document.addEventListener('click', function (event) {
      const addBtn = event.target.closest('[data-add-to-bag]');
      if (addBtn) {
        addItemToBag(addBtn.getAttribute('data-add-to-bag'));
        return;
      }

      const openBtn = event.target.closest('[data-open-bag]');
      if (openBtn) {
        event.preventDefault();
        renderBagUI();
        openBagDrawer();
        return;
      }

      const closeBtn = event.target.closest('[data-close-bag]');
      if (closeBtn) {
        closeBagDrawer();
        return;
      }

      const incBtn = event.target.closest('[data-bag-inc]');
      if (incBtn) {
        updateItemQty(incBtn.getAttribute('data-bag-inc'), 1);
        return;
      }

      const decBtn = event.target.closest('[data-bag-dec]');
      if (decBtn) {
        updateItemQty(decBtn.getAttribute('data-bag-dec'), -1);
      }
    });

    const backdrop = document.getElementById('drawer-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', closeBagDrawer);
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeBagDrawer();
      }
    });

    const checkoutForm = document.getElementById('bag-checkout-form');
    const receiptEl = document.getElementById('bag-order-receipt');
    if (checkoutForm && receiptEl) {
      checkoutForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const nameInput = document.getElementById('bag-customer-name');
        const phoneInput = document.getElementById('bag-customer-phone');
        const modeSelect = document.getElementById('bag-fulfillment-mode');
        const errEl = document.getElementById('bag-checkout-error');

        const custName = nameInput ? nameInput.value.trim() : '';
        const custPhone = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';

        if (custName.length < 2 || custPhone.length < 10) {
          if (errEl) {
            errEl.textContent = 'Enter your name and 10-digit mobile number to confirm pickup.';
          }
          return;
        }

        const bag = readBag();
        const totals = Data.calculateBagTotals(bag);
        const orderCode = Data.generateReferenceCode('ORD');
        const mode = modeSelect ? modeSelect.value : 'Counter Pickup';

        if (errEl) errEl.textContent = '';
        receiptEl.innerHTML =
          '<p class="booking-confirmation__title">Order ' + orderCode + ' Confirmed</p>' +
          '<p class="editorial-body">Thank you, ' + escapeHtml(custName) + '. Your ' + escapeHtml(mode) +
          ' order (' + totals.itemCount + ' items · ' + Data.formatINR(totals.total) +
          ' incl. 5% GST) is being prepared at Civil Lines, Jhansi. Pay at counter or UPI on arrival.</p>';
        receiptEl.classList.add('is-visible');

        clearBag();
        checkoutForm.reset();
        showToast('Order ' + orderCode + ' placed');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Expose helper API & Boot
     ------------------------------------------------------------------------ */
  window.ChelviesApp = {
    addItemToBag: addItemToBag,
    openBagDrawer: openBagDrawer,
    closeBagDrawer: closeBagDrawer,
    showToast: showToast,
    escapeHtml: escapeHtml,
  };

  document.addEventListener('DOMContentLoaded', function () {
    initAnnouncementBar();
    initHeader();
    initHeroSlideshow();
    initScrollReveals();
    initFooter();
    initOrderBagListeners();
    renderBagUI();
  });
})();
