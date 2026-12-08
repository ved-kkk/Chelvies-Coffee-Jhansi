const test = require('node:test');
const assert = require('node:assert/strict');
const {
  MENU_ITEMS,
  GALLERY_ITEMS,
  formatINR,
  filterMenuItems,
  calculateBagTotals,
  validateReservation,
} = require('../js/data.js');

test('menu contains signature Chelvies Coffee Jhansi drinks and bakery items', () => {
  const names = MENU_ITEMS.map((item) => item.name);
  assert.ok(names.includes('Cranberry Coffee Punch'));
  assert.ok(names.includes('Coffee On The Rocks'));
  assert.ok(names.includes('Classic Butter Croissant'));
  assert.ok(MENU_ITEMS.some((i) => i.diet === 'veg'));
  assert.ok(MENU_ITEMS.some((i) => i.diet === 'non-veg'));
});

test('filterMenuItems filters by category, dietary preference, and search text', () => {
  const cold = filterMenuItems(MENU_ITEMS, { category: 'cold-coffee' });
  assert.ok(cold.length >= 5);
  assert.ok(cold.every((i) => i.category === 'cold-coffee'));

  const nonVeg = filterMenuItems(MENU_ITEMS, { diet: 'non-veg' });
  assert.ok(nonVeg.length >= 2);
  assert.ok(nonVeg.every((i) => i.diet === 'non-veg'));

  const cranberry = filterMenuItems(MENU_ITEMS, { query: 'cranberry' });
  assert.equal(cranberry.length, 1);
  assert.equal(cranberry[0].id, 'cranberry-coffee-punch');
});

test('calculateBagTotals accurately sums items, 5% GST, and total', () => {
  const totals = calculateBagTotals([
    { id: 'cranberry-coffee-punch', price: 310, qty: 2 },
    { id: 'butter-croissant', price: 230, qty: 1 },
  ]);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotal, 850);
  assert.equal(totals.gst, 43);
  assert.equal(totals.total, 893);
});

test('validateReservation rejects incomplete input and accepts valid booking', () => {
  const bad = validateReservation({ name: 'A', phone: '123', guests: 0, date: '', time: '' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.guests);
  assert.ok(bad.errors.date);
  assert.ok(bad.errors.time);

  const ok = validateReservation({
    name: 'Aarav Sharma',
    phone: '063070 35623',
    guests: 4,
    date: '2026-12-15',
    time: '07:00 PM',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('formatINR formats rupees cleanly and gallery has items', () => {
  assert.equal(formatINR(310), '₹310');
  assert.equal(formatINR(1200), '₹1,200');
  assert.equal(GALLERY_ITEMS.length, 6);
});
