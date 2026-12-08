/* ==========================================================================
   Chelvies Coffee | Jhansi — Interactive Menu Catalog & Filtering
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('full-menu-catalog');
    if (!grid || !window.ChelviesData) return;

    const Data = window.ChelviesData;
    const categoryTabs = Array.from(document.querySelectorAll('[data-menu-cat]'));
    const dietTabs = Array.from(document.querySelectorAll('[data-menu-diet]'));
    const searchInput = document.getElementById('menu-search-input');
    const countLabel = document.getElementById('menu-results-count');

    const state = {
      category: 'all',
      diet: 'all',
      query: '',
    };

    const CATEGORY_ORDER = [
      { key: 'cold-coffee', title: 'Signature Cold Coffees' },
      { key: 'hot-coffee', title: 'Hot Brews & Classics' },
      { key: 'bakery', title: 'Native French Bakery' },
      { key: 'kitchen', title: 'Café Kitchen (Veg & Non-Veg)' },
    ];

    function escapeHtml(str) {
      return window.ChelviesApp ? window.ChelviesApp.escapeHtml(str) : String(str);
    }

    function render() {
      const filtered = Data.filterMenuItems(Data.MENU_ITEMS, state);
      if (countLabel) {
        countLabel.textContent = filtered.length + ' items shown';
      }

      if (filtered.length === 0) {
        grid.innerHTML =
          '<div style="grid-column:1 / -1; padding:32px 0; border-top:1px solid var(--border-hairline);">' +
          '<p class="editorial-h3">No menu items match that filter</p>' +
          '<p class="editorial-body" style="margin-top:8px;">Try clearing your search or switching back to All Categories.</p>' +
          '</div>';
        return;
      }

      let html = '';
      CATEGORY_ORDER.forEach(function (cat) {
        const items = filtered.filter(function (i) {
          return i.category === cat.key;
        });
        if (!items.length) return;

        html += '<div>';
        html += '<table class="menu-table">';
        html += '<thead><tr><th>' + escapeHtml(cat.title) + '</th><th aria-label="Price"></th></tr></thead>';
        html += '<tbody>';

        items.forEach(function (item) {
          const dietTag = item.diet === 'non-veg' ? ' · Non-Veg' : ' · Veg';
          const sigTag = item.signature ? ' · House Signature' : '';
          html +=
            '<tr class="menu-item-row">' +
            '<td>' +
            '<span class="menu-item-name">' + escapeHtml(item.name) + '</span>' +
            '<span class="menu-item-note">' + escapeHtml(item.note) + escapeHtml(dietTag + sigTag) + '</span>' +
            '</td>' +
            '<td class="menu-item-price-cell">' +
            '<span class="menu-item-price">' + Data.formatINR(item.price) + '</span>' +
            '<button type="button" class="menu-quick-add" data-add-to-bag="' + escapeHtml(item.id) + '" aria-label="Add ' + escapeHtml(item.name) + ' to Order Bag">+ Add</button>' +
            '</td>' +
            '</tr>';
        });

        html += '</tbody></table></div>';
      });

      grid.innerHTML = html;
    }

    categoryTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.category = btn.getAttribute('data-menu-cat') || 'all';
        categoryTabs.forEach(function (t) {
          const active = t === btn;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-pressed', String(active));
        });
        render();
      });
    });

    dietTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.diet = btn.getAttribute('data-menu-diet') || 'all';
        dietTabs.forEach(function (t) {
          const active = t === btn;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-pressed', String(active));
        });
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value;
        render();
      });
    }

    render();
  });
})();
