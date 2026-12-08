/* ==========================================================================
   Chelvies Coffee | Jhansi — Core Data & Pure Business Logic
   Works in both browser (window.ChelviesData) and Node.js unit tests.
   ========================================================================== */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ChelviesData = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const MENU_ITEMS = [
    // Signature Cold Coffees
    {
      id: 'cranberry-coffee-punch',
      name: 'Cranberry Coffee Punch',
      category: 'cold-coffee',
      categoryLabel: 'Signature Cold Coffees',
      price: 310,
      diet: 'veg',
      signature: true,
      note: 'House-pulled espresso floated over chilled ruby cranberry & citrus',
    },
    {
      id: 'coffee-on-the-rocks',
      name: 'Coffee On The Rocks',
      category: 'cold-coffee',
      categoryLabel: 'Signature Cold Coffees',
      price: 250,
      diet: 'veg',
      signature: true,
      note: 'Bold double espresso poured crisp over hand-cut crystal ice',
    },
    {
      id: 'biscoff-iced-latte',
      name: 'Biscoff Iced Latte',
      category: 'cold-coffee',
      categoryLabel: 'Signature Cold Coffees',
      price: 290,
      diet: 'veg',
      signature: true,
      note: 'Velvety cold latte swirled with caramelized Lotus Biscoff crumble',
    },
    {
      id: 'tiramisu-iced-latte',
      name: 'Tiramisu Iced Latte',
      category: 'cold-coffee',
      categoryLabel: 'Signature Cold Coffees',
      price: 300,
      diet: 'veg',
      signature: false,
      note: 'Mascarpone cold foam dusted with cocoa over dark roast espresso',
    },
    {
      id: 'salted-caramel-iced-latte',
      name: 'Salted Caramel Iced Latte',
      category: 'cold-coffee',
      categoryLabel: 'Signature Cold Coffees',
      price: 340,
      diet: 'veg',
      signature: false,
      note: 'House sea-salt caramel folded into chilled specialty milk & espresso',
    },
    {
      id: 'turkish-iced-latte',
      name: 'Turkish Iced Latte',
      category: 'cold-coffee',
      categoryLabel: 'Signature Cold Coffees',
      price: 280,
      diet: 'veg',
      signature: false,
      note: 'Cardamom-kissed espresso poured slowly over chilled milk',
    },
    {
      id: 'thandai-cold-brew',
      name: 'Thandai Cold Brew',
      category: 'cold-coffee',
      categoryLabel: 'Signature Cold Coffees',
      price: 290,
      diet: 'veg',
      signature: false,
      note: '18-hour slow-steeped cold brew finished with festive saffron spice',
    },

    // Hot Brews & Classics
    {
      id: 'double-espresso',
      name: 'Double Espresso',
      category: 'hot-coffee',
      categoryLabel: 'Hot Brews & Classics',
      price: 170,
      diet: 'veg',
      signature: false,
      note: '100% Arabica single-estate medium-dark roast pull',
    },
    {
      id: 'americano',
      name: 'Americano',
      category: 'hot-coffee',
      categoryLabel: 'Hot Brews & Classics',
      price: 210,
      diet: 'veg',
      signature: false,
      note: 'Balanced double shot lengthened with hot filtered water',
    },
    {
      id: 'cortado',
      name: 'Cortado',
      category: 'hot-coffee',
      categoryLabel: 'Hot Brews & Classics',
      price: 220,
      diet: 'veg',
      signature: false,
      note: 'Equal parts rich espresso and silky warm micro-foam',
    },
    {
      id: 'cappuccino',
      name: 'Cappuccino',
      category: 'hot-coffee',
      categoryLabel: 'Hot Brews & Classics',
      price: 240,
      diet: 'veg',
      signature: true,
      note: 'Classic three-layer espresso, steamed milk, and velvety foam',
    },
    {
      id: 'cafe-latte',
      name: 'Cafe Latte',
      category: 'hot-coffee',
      categoryLabel: 'Hot Brews & Classics',
      price: 260,
      diet: 'veg',
      signature: false,
      note: 'Oat, almond, or whole milk available on request',
    },
    {
      id: 'hot-chocolate-marshmallow',
      name: 'Hot Chocolate w/ Marshmallow',
      category: 'hot-coffee',
      categoryLabel: 'Hot Brews & Classics',
      price: 280,
      diet: 'veg',
      signature: false,
      note: '55% Belgian dark chocolate topped with toasted marshmallow',
    },

    // Native French Bakery
    {
      id: 'butter-croissant',
      name: 'Classic Butter Croissant',
      category: 'bakery',
      categoryLabel: 'Native French Bakery',
      price: 230,
      diet: 'veg',
      signature: true,
      note: 'Hand-laminated flaky French pastry baked fresh every morning',
    },
    {
      id: 'pain-au-chocolat',
      name: 'Pain au Chocolat',
      category: 'bakery',
      categoryLabel: 'Native French Bakery',
      price: 250,
      diet: 'veg',
      signature: false,
      note: 'Crisp laminated pastry wrapped around twin dark chocolate batons',
    },
    {
      id: 'warm-walnut-pie',
      name: 'Warm Walnut Pie',
      category: 'bakery',
      categoryLabel: 'Native French Bakery',
      price: 350,
      diet: 'veg',
      signature: true,
      note: 'Caramelized toasted walnuts in a buttery shortcrust shell',
    },
    {
      id: 'biscoff-cheesecake',
      name: 'Biscoff Baked Cheesecake',
      category: 'bakery',
      categoryLabel: 'Native French Bakery',
      price: 360,
      diet: 'veg',
      signature: false,
      note: 'Creamy baked cheesecake crowned with spiced cookie butter',
    },

    // Café Kitchen (Veg & Non-Veg)
    {
      id: 'bombay-masala-sandwich',
      name: 'Grilled Bombay Masala Cheese',
      category: 'kitchen',
      categoryLabel: 'Café Kitchen',
      price: 400,
      diet: 'veg',
      signature: true,
      note: 'Crisp artisanal sourdough toasted with spiced potato, mint chutney & cheddar',
    },
    {
      id: 'mushroom-tacos',
      name: 'Truffle Mushroom Tacos',
      category: 'kitchen',
      categoryLabel: 'Café Kitchen',
      price: 360,
      diet: 'veg',
      signature: false,
      note: 'Soft corn tortillas with seared wild mushrooms, pickled onions & lime',
    },
    {
      id: 'burnt-garlic-pesto-pizza',
      name: 'Burnt Garlic Pesto Pizza',
      category: 'kitchen',
      categoryLabel: 'Café Kitchen',
      price: 650,
      diet: 'veg',
      signature: true,
      note: 'Hand-stretched blistered crust, basil pesto, roasted garlic & fresh mozzarella',
    },
    {
      id: 'aglio-olio-pasta',
      name: 'Spaghetti Aglio Olio',
      category: 'kitchen',
      categoryLabel: 'Café Kitchen',
      price: 580,
      diet: 'veg',
      signature: false,
      note: 'Al dente Italian pasta tossed in olive oil, toasted garlic, chili flakes & herbs',
    },
    {
      id: 'peri-peri-shashlik',
      name: 'Peri Peri Cottage Cheese Shashlik',
      category: 'kitchen',
      categoryLabel: 'Café Kitchen',
      price: 450,
      diet: 'veg',
      signature: false,
      note: 'Char-grilled paneer skewers over herbed butter rice & smoky pepper jus',
    },
    {
      id: 'japanese-ramen-bowl',
      name: 'Japanese Ramen Bowl',
      category: 'kitchen',
      categoryLabel: 'Café Kitchen',
      price: 480,
      diet: 'veg',
      signature: false,
      note: 'Rich miso-sesame broth, springy noodles, crispy tofu & chili oil',
    },
    {
      id: 'smoked-chicken-sourdough',
      name: 'Smoked Chicken Sourdough Melt',
      category: 'kitchen',
      categoryLabel: 'Café Kitchen',
      price: 490,
      diet: 'non-veg',
      signature: true,
      note: 'Herb-roasted pulled chicken, melted gruyere & caramelized onions w/ fries',
    },
    {
      id: 'grilled-chicken-bowl',
      name: 'Herb Grilled Chicken Bowl',
      category: 'kitchen',
      categoryLabel: 'Café Kitchen',
      price: 540,
      diet: 'non-veg',
      signature: false,
      note: 'Paprika-marinated chicken breast, garlic herb rice & charred seasonal greens',
    },
  ];

  const GALLERY_ITEMS = [
    {
      id: 'arched-alcove',
      title: 'The Floral Arch & Marigolds',
      category: 'interior',
      categoryLabel: 'Interior',
      image: 'assets/images/hero-interior.jpg',
      alt: 'Arched white alcove wall with black-and-white floral line art and marigold garlands inside Chelvies Coffee Jhansi',
      caption: 'Our signature hand-drawn black-and-white floral archway draped with warm marigold garlands above teak community tables.',
    },
    {
      id: 'green-terrace',
      title: 'Evening Green Terrace',
      category: 'terrace',
      categoryLabel: 'Terrace',
      image: 'assets/images/hero-terrace.jpg',
      alt: 'Lush green terrace-style café seating with Edison string lights at golden hour',
      caption: 'Golden hour to midnight under glowing string lights, potted palms, and cool evening breezes in Civil Lines.',
    },
    {
      id: 'cranberry-punch',
      title: 'Cranberry Punch & On The Rocks',
      category: 'drinks',
      categoryLabel: 'Drinks',
      image: 'assets/images/cranberry-coffee.jpg',
      alt: 'Cranberry Coffee Punch garnished with orange slice beside Coffee On The Rocks on an oak café table',
      caption: 'Two Jhansi favourites side by side — ruby Cranberry Coffee Punch with citrus glow and crisp Coffee On The Rocks.',
    },
    {
      id: 'sunlit-nook',
      title: 'The Sunlit Alcove Corner',
      category: 'interior',
      categoryLabel: 'Interior',
      image: 'assets/images/alcove-corner.jpg',
      alt: 'Cozy caramel banquette tucked inside a plastered floral alcove with cappuccino and croissant',
      caption: 'Designed like the office of your dreams — bring your notebook, your favourite book, or a friend for slow afternoon pours.',
    },
    {
      id: 'french-bakery-spread',
      title: 'Native French Bakery Counter',
      category: 'bakery',
      categoryLabel: 'Bakery & Food',
      image: 'assets/images/french-bakery.jpg',
      alt: 'Freshly baked golden butter croissants, pain au chocolat, walnut pie, and ceramic espresso cups',
      caption: 'Warm laminated butter croissants, pain au chocolat, and walnut pie pulled fresh from our ovens daily.',
    },
    {
      id: 'kitchen-spread',
      title: 'The Civil Lines Table Spread',
      category: 'bakery',
      categoryLabel: 'Bakery & Food',
      image: 'assets/images/cafe-food.jpg',
      alt: 'Grilled sourdough cheese sandwich with fries, burnt garlic pesto pizza, mushroom tacos, and iced Biscoff lattes',
      caption: 'Italian, Continental & café comfort plates — from wood-fired burnt garlic pesto pizza to grilled sourdough and Biscoff lattes.',
    },
  ];

  function formatINR(amount) {
    const num = Math.round(Number(amount) || 0);
    return '₹' + num.toLocaleString('en-IN');
  }

  function filterMenuItems(items, options) {
    const opts = options || {};
    const category = opts.category || 'all';
    const diet = opts.diet || 'all';
    const query = String(opts.query || '').trim().toLowerCase();

    return items.filter(function (item) {
      if (category !== 'all' && item.category !== category) {
        return false;
      }
      if (diet !== 'all' && item.diet !== diet) {
        return false;
      }
      if (query) {
        const haystack = (item.name + ' ' + item.note + ' ' + item.categoryLabel).toLowerCase();
        if (haystack.indexOf(query) === -1) {
          return false;
        }
      }
      return true;
    });
  }

  function calculateBagTotals(bagEntries) {
    const safeEntries = Array.isArray(bagEntries) ? bagEntries : [];
    let itemCount = 0;
    let subtotal = 0;

    for (let i = 0; i < safeEntries.length; i += 1) {
      const entry = safeEntries[i];
      const qty = Math.max(0, Math.floor(Number(entry.qty) || 0));
      const price = Math.max(0, Number(entry.price) || 0);
      itemCount += qty;
      subtotal += qty * price;
    }

    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + gst;
    return { itemCount: itemCount, subtotal: subtotal, gst: gst, total: total };
  }

  function validateReservation(payload) {
    const data = payload || {};
    const errors = {};

    const name = String(data.name || '').trim();
    const phoneDigits = String(data.phone || '').replace(/\D/g, '');
    const guests = Number(data.guests);
    const date = String(data.date || '').trim();
    const time = String(data.time || '').trim();

    if (name.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (phoneDigits.length < 10) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!Number.isFinite(guests) || guests < 1 || guests > 14) {
      errors.guests = 'Party size must be between 1 and 14 guests.';
    }
    if (!date) {
      errors.date = 'Please choose a reservation date.';
    }
    if (!time) {
      errors.time = 'Please choose a time slot (11:00 AM – 11:30 PM).';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
    };
  }

  function generateReferenceCode(prefix) {
    const tag = String(prefix || 'CHV').toUpperCase();
    const num = Math.floor(1000 + Math.random() * 9000);
    return tag + '-' + num;
  }

  return {
    MENU_ITEMS: MENU_ITEMS,
    GALLERY_ITEMS: GALLERY_ITEMS,
    formatINR: formatINR,
    filterMenuItems: filterMenuItems,
    calculateBagTotals: calculateBagTotals,
    validateReservation: validateReservation,
    generateReferenceCode: generateReferenceCode,
  };
});
