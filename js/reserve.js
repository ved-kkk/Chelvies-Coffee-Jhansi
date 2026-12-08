/* ==========================================================================
   Chelvies Coffee | Jhansi — Table Reservation Booking Controller
   Works on both Home quick-reserve section and dedicated pages/reserve.html
   ========================================================================== */

(function () {
  'use strict';

  const RESERVATIONS_KEY = 'chelvies_jhansi_reservations_v1';

  function readReservations() {
    try {
      const raw = localStorage.getItem(RESERVATIONS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveReservations(list) {
    try {
      localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(list));
    } catch (_) {
      // Ignore
    }
  }

  function escapeHtml(str) {
    return window.ChelviesApp ? window.ChelviesApp.escapeHtml(str) : String(str);
  }

  function renderSavedBookings() {
    const container = document.getElementById('saved-reservations-list');
    if (!container) return;

    const list = readReservations();
    if (list.length === 0) {
      container.innerHTML =
        '<p class="menu-item-note">No upcoming bookings saved on this browser yet.</p>';
      return;
    }

    container.innerHTML = list
      .slice(0, 5)
      .map(function (b) {
        return (
          '<div class="bag-item">' +
          '<div>' +
          '<div class="menu-item-name">' + escapeHtml(b.code) + ' · ' + escapeHtml(b.name) + '</div>' +
          '<div class="menu-item-note">' +
          escapeHtml(b.date) + ' at ' + escapeHtml(b.time) + ' · ' +
          escapeHtml(String(b.guests)) + ' guests · ' + escapeHtml(b.seating) +
          '</div>' +
          '</div>' +
          '<button type="button" class="menu-quick-add" data-cancel-booking="' + escapeHtml(b.code) + '" aria-label="Cancel booking ' + escapeHtml(b.code) + '">Cancel</button>' +
          '</div>'
        );
      })
      .join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const Data = window.ChelviesData;
    const forms = Array.from(document.querySelectorAll('[data-reserve-form]'));
    if (!forms.length || !Data) return;

    // Set sensible minimum date = today
    const todayStr = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"][name="date"]').forEach(function (input) {
      input.min = todayStr;
      if (!input.value) {
        input.value = todayStr;
      }
    });

    forms.forEach(function (form) {
      const confirmBox = form.parentElement.querySelector('[data-reserve-confirmation]');

      form.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const payload = {
          name: String(formData.get('name') || ''),
          phone: String(formData.get('phone') || ''),
          guests: Number(formData.get('guests') || 2),
          date: String(formData.get('date') || ''),
          time: String(formData.get('time') || ''),
          seating: String(formData.get('seating') || 'Arched Floral Alcove'),
          notes: String(formData.get('notes') || '').trim(),
        };

        const result = Data.validateReservation(payload);

        // Clear prior errors
        form.querySelectorAll('[data-error-for]').forEach(function (el) {
          el.textContent = '';
        });

        if (!result.valid) {
          Object.keys(result.errors).forEach(function (field) {
            const errEl = form.querySelector('[data-error-for="' + field + '"]');
            if (errEl) errEl.textContent = result.errors[field];
          });
          return;
        }

        const booking = {
          code: Data.generateReferenceCode('TBL'),
          name: payload.name.trim(),
          phone: payload.phone.trim(),
          guests: payload.guests,
          date: payload.date,
          time: payload.time,
          seating: payload.seating,
          notes: payload.notes,
        };

        const existing = readReservations();
        existing.unshift(booking);
        saveReservations(existing);

        if (confirmBox) {
          confirmBox.innerHTML =
            '<p class="booking-confirmation__title">Table Reserved · ' + escapeHtml(booking.code) + '</p>' +
            '<p class="editorial-body">We are holding a ' + escapeHtml(booking.seating) +
            ' table for <strong>' + escapeHtml(String(booking.guests)) + '</strong> under <strong>' +
            escapeHtml(booking.name) + '</strong> on ' + escapeHtml(booking.date) + ' at ' +
            escapeHtml(booking.time) + '. Need changes? Call 063070 35623.</p>';
          confirmBox.classList.add('is-visible');
        }

        renderSavedBookings();
        if (window.ChelviesApp) {
          window.ChelviesApp.showToast('Table reserved · ' + booking.code);
        }
      });
    });

    document.addEventListener('click', function (event) {
      const cancelBtn = event.target.closest('[data-cancel-booking]');
      if (!cancelBtn) return;
      const code = cancelBtn.getAttribute('data-cancel-booking');
      const next = readReservations().filter(function (b) {
        return b.code !== code;
      });
      saveReservations(next);
      renderSavedBookings();
      if (window.ChelviesApp) {
        window.ChelviesApp.showToast('Cancelled reservation ' + code);
      }
    });

    renderSavedBookings();
  });
})();
