/* =========================================================
   Café Blue, Bahawalpur — shared JavaScript
   1. Settings & menu data (edit prices here only)
   2. Helpers (money, Pakistan time, storage)
   3. Cart, option popup, drawer, checkout → WhatsApp
   4. Page renderers (home, menu, deals) & booking form
   5. Animations & interactions (GSAP / Lenis optional)
   ========================================================= */
(function () {
  'use strict';

  /* =====================================================
     1. SETTINGS & DATA
     ===================================================== */
  var CONFIG = {
    whatsapp: '923000789683',
    phone: '+923700789683',
    serviceChargeRate: 0.05,
    openMin: 12 * 60,          // 12:00 PM
    closeMin: 2 * 60,          // 2:00 AM (next day)
    storageKey: 'cafeblue_cart_v1'
  };

  function img(id, w) {
    return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 600) + '&q=70';
  }
  var P = {
    pizza: '1513104890138-7c749659a591',
    pizza2: '1565299624946-b28f40a0ae38',
    pizza3: '1574071318508-1cdbab80d002',
    pizza4: '1594007654729-407eedc4be65',
    zinger: '1615297928064-24977384d0da',
    chickenBurger: '1606755962773-d324e0a13086',
    wrap: '1626700051175-6818013e1d4f',
    chicken: '1626082927389-6cd097cdc6ec',
    wings: '1567620832903-9fc6debc209f',
    fries: '1630384060421-cb20d0e0649d',
    fries2: '1541592106381-b31e9677c0e5',
    sandwich: '1528735602780-2552fd46c7af',
    pasta: '1621996346565-e3dbc646d9a9',
    alfredo: '1645112411341-6c4fd023714a',
    chinese: '1525755662778-989d0524087e',
    rice: '1603133872878-684f208fb84b',
    steak: '1600891964092-4316c288032e',
    shake: '1572490122747-3968b75cc699',
    slush: '1497534446932-c925b458314e',
    mocktail: '1513558161293-cdaf765ed2fd',
    lime: '1546171753-97d7676e4602',
    coldCoffee: '1461023058943-07fcbe16d735',
    latte: '1509042239860-f550ce710b93',
    cake: '1578985545062-69928b1d9587',
    brownie: '1606313564200-e75d5e30476c'
  };

  var SIZES = ['Small', 'Medium', 'Large', 'Family'];
  var EXTRA_TOPPING = [100, 180, 250, 400]; // per size: S / M / L / Family

  /* Item shapes:
     { name, price }                         simple item
     { name, sizes:[S,M,L,F] }               pizza (null = size not available)
     { name, variants:[{label, price}] }     soup / cake sizes
     { name, price, flavours:[], fmt }       flavour selector ("{f}" = chosen flavour)
     optional: badge ('Signature' | 'Bestseller'), desc, img */
  var MENU = [
    { id: 'pizza', name: 'Pizza', img: P.pizza, blurb: 'Small, Medium, Large & Family sizes', desc: 'Baked fresh and served piping hot.',
      groups: [{ items: [
        { name: 'Café Cheese Crust Pizza', sizes: [null, 1449, 1899, 2949], desc: 'Cheese-filled crust.', img: P.pizza3 },
        { name: 'Café Stuffed Crust Pizza', sizes: [null, 1449, 1899, 2949], desc: 'A stuffed crust in every slice.' },
        { name: 'Café Blue Nawabi Pizza', sizes: [650, 1199, 1749, 2799], badge: 'Signature', desc: 'Our signature pizza.', img: P.pizza },
        { name: 'Special Mughlai Pizza', sizes: [650, 1199, 1749, 2799], desc: 'A special Mughlai-style pizza.' },
        { name: 'Peri Peri Pizza', sizes: [650, 1199, 1749, 2799], badge: 'Bestseller', desc: 'Spicy peri peri flavour.', img: P.pizza2 },
        { name: 'Seekh Kabab Pizza', sizes: [650, 1199, 1749, 2749], desc: 'Seekh kabab meets pizza.' },
        { name: 'Chicken Tikka Pizza', sizes: [629, 1150, 1699, 2650], desc: 'Chicken tikka on a hot, fresh pizza.' },
        { name: 'Chicken Fajita Pizza', sizes: [629, 1150, 1699, 2650], desc: 'Chicken fajita on a hot, fresh pizza.' },
        { name: 'Perfect Grilled Pizza', sizes: [650, 1199, 1749, 2799], desc: 'Grilled goodness, baked to perfection.' },
        { name: 'Nawabi Premium Pizza', sizes: [null, 1549, 2299, 2980], desc: 'The premium take on our Nawabi.' }
      ] }] },
    { id: 'burgers', name: 'Burgers', img: P.chickenBurger, blurb: 'Zingers, towers & specials', desc: 'Made fresh to order and served hot.',
      groups: [{ items: [
        { name: 'Zinger Burger', price: 430, badge: 'Bestseller', desc: 'The crispy classic everyone loves.', img: P.zinger },
        { name: 'Jumbo Zinger Burger', price: 520, desc: 'A bigger zinger for bigger cravings.' },
        { name: 'Chicken Burger', price: 380 },
        { name: 'Fajita Burger', price: 350 },
        { name: 'Tropical Grilled Burger', price: 510 },
        { name: 'Zinger Tower', price: 520, desc: 'Stacked high, zinger style.' },
        { name: 'Mighty Zinger Burger', price: 540, badge: 'Signature', desc: 'Double crispy chicken, extra cheese, massive bite.', img: P.zinger },
        { name: 'Mini Zinger', price: 399, desc: 'All the zinger crunch, mini size.' },
        { name: 'Café Blue Special Burger', price: 630, desc: 'Our house special burger.' },
        { name: 'Fish Burger', price: 699 }
      ] }] },
    { id: 'wraps', name: 'Wraps & Rolls', img: P.wrap, blurb: 'Rolls, wraps & shawarma', desc: 'Rolled fresh and packed with flavour.',
      groups: [{ items: [
        { name: 'Crispy Roll', price: 399 },
        { name: 'Spicy Kabab Roll', price: 399 },
        { name: 'Café Blue Special Shawarma', price: 360, desc: 'Our house special shawarma.' },
        { name: 'Paratha Shawarma', price: 380 },
        { name: 'Zinger Roll', price: 430 },
        { name: 'Crispy Loaded Wrap', price: 449 },
        { name: 'Chicken Behari Roll', price: 599 }
      ] }] },
    { id: 'fried-chicken', name: 'Fried Chicken', img: P.chicken, blurb: 'Wings, chicken, nuggets & more', desc: 'Golden, crispy and made to order.',
      groups: [{ items: [
        { name: 'Wings (5 pcs)', price: 340, img: P.wings },
        { name: 'Wings (10 pcs)', price: 599, img: P.wings },
        { name: 'Jumbo Wings (5 pcs)', price: 569, img: P.wings },
        { name: 'Jumbo Wings (10 pcs)', price: 1120, img: P.wings },
        { name: 'Chicken (1 pc)', price: 299 },
        { name: 'Chicken (2 pcs)', price: 549 },
        { name: 'Fried Fish', price: 1099 },
        { name: 'Nuggets (5 pcs)', price: 279 },
        { name: 'Nuggets (10 pcs)', price: 520 },
        { name: 'Pop Shots (15 pcs)', price: 420 }
      ] }] },
    { id: 'fries', name: 'Fries', img: P.fries, blurb: 'Regular to loaded pizza fries', desc: 'Golden fries, perfect for sharing.',
      groups: [{ items: [
        { name: 'Fries Regular', price: 240 },
        { name: 'Fries Large', price: 280 },
        { name: 'Family Fries', price: 420, desc: 'A big serving for the whole table.' },
        { name: 'Pizza Fries', price: 570, desc: 'Where fries meet pizza.' },
        { name: 'Premium Pizza Fries', price: 630, desc: 'The premium pizza fries upgrade.' }
      ] }] },
    { id: 'sandwiches-pasta', name: 'Sandwiches & Pasta', img: P.pasta, blurb: 'Paninis, lasagna & Alfredo', desc: 'Freshly prepared comfort food.',
      groups: [{ items: [
        { name: 'Panini Sandwich', price: 420, img: P.sandwich },
        { name: 'Mexican Cheese Sandwich', price: 540, img: P.sandwich },
        { name: 'Pizza Bread', price: 699 },
        { name: 'Macaroni Pasta', price: 590 },
        { name: 'Oven Flame Pasta', price: 610 },
        { name: 'Lasagna', price: 750 },
        { name: 'Alfredo Pasta', price: 1099, desc: 'Creamy Alfredo.', img: P.alfredo }
      ] }] },
    { id: 'chinese', name: 'Chinese & Continental', img: P.chinese, blurb: 'Starters, soups, gravy, steaks & rice', desc: 'Cooked fresh and full of flavour.',
      groups: [
        { title: 'Starters', items: [
          { name: 'Sweet Chilli Meat Balls', price: 1099 },
          { name: 'Savory Fried Fish', price: 1299 },
          { name: 'Honey Wings (10 pcs)', price: 1199, img: P.wings },
          { name: 'Finger Fish (6 pcs)', price: 1280 }
        ] },
        { title: 'Soups', items: [
          { name: 'Chicken Corn Soup', variants: [{ label: 'Small', price: 299 }, { label: 'Large', price: 999 }], desc: 'Served hot and comforting.' },
          { name: 'Chicken Hot & Sour Soup', variants: [{ label: 'Small', price: 299 }, { label: 'Large', price: 999 }], desc: 'Hot, sour and warming.' },
          { name: '19-B Soup', variants: [{ label: 'Small', price: 349 }, { label: 'Large', price: 1099 }], desc: 'Served hot and comforting.' }
        ] },
        { title: 'Gravy', items: [
          { name: 'Chicken Manchurian', price: 780 },
          { name: 'Chicken Shashlik', price: 750 },
          { name: 'Chicken with Cashew Nut', price: 899 },
          { name: 'Chicken with Almond', price: 899 },
          { name: 'Chicken Chilli Dry', price: 750 },
          { name: 'Chicken Chow Mein', price: 750 },
          { name: 'Kung Pao Chicken', price: 899 }
        ] },
        { title: 'Steaks', items: [
          { name: 'Mexican Steak', price: 1199, img: P.steak },
          { name: 'BBQ Steak', price: 1199, img: P.steak },
          { name: 'Black Pepper Steak', price: 1199, img: P.steak },
          { name: 'Mushroom Steak', price: 1249, img: P.steak }
        ] },
        { title: 'Fried Rice', items: [
          { name: 'Egg Fried Rice', price: 549, img: P.rice },
          { name: 'Chicken Fried Rice', price: 700, img: P.rice },
          { name: 'Chicken Masala Rice', price: 700, img: P.rice }
        ] }
      ] },
    { id: 'drinks', name: 'Blue Bar Drinks', img: P.shake, blurb: 'Shakes, slush, mocktails & coffee', desc: 'Chilled and refreshing from the Blue Bar.',
      groups: [
        { title: 'Ice Shakes', items: [
          { name: 'Almond Shake', price: 570, img: P.shake },
          { name: 'Kitkat Shake', price: 580, img: P.shake },
          { name: 'Ice Shake', price: 480, flavours: ['Caramel', 'Vanilla', 'Chocolate', 'Oreo', 'Strawberry'], fmt: '{f} Shake', desc: 'Caramel, Vanilla, Chocolate, Oreo or Strawberry.', img: P.shake }
        ] },
        { title: 'Slush', items: [
          { name: 'Blue Bar Slush', price: 300, flavours: ['Ocean Breeze', 'Strawberry', 'Green Apple Twist'], fmt: '{f} Slush', desc: 'Ocean Breeze, Strawberry or Green Apple Twist.', img: P.slush }
        ] },
        { title: 'Mocktails', items: [
          { name: 'Piña Colada', price: 420, img: P.mocktail },
          { name: 'Lemonade', price: 250, img: P.lime },
          { name: 'Mint Margarita', price: 250, img: P.mocktail },
          { name: 'Pineapple Sunrise', price: 300, img: P.slush },
          { name: 'Fresh Lime', price: 180, img: P.lime }
        ] },
        { title: 'Smoothies', items: [
          { name: 'Smoothie', price: 450, flavours: ['Mango', 'Strawberry', 'Blueberry', 'Peach'], fmt: '{f} Smoothie', desc: 'Mango, Strawberry, Blueberry or Peach.', img: P.slush }
        ] },
        { title: 'Cold Coffee', items: [
          { name: 'Flavoured Cold Coffee', price: 570, flavours: ['Caramel', 'Vanilla', 'Hazelnut', 'Chocolate'], fmt: '{f} Cold Coffee', desc: 'Caramel, Vanilla, Hazelnut or Chocolate.', img: P.coldCoffee },
          { name: 'Plain Cold Coffee', price: 470, img: P.coldCoffee }
        ] },
        { title: 'Classic Coffee', items: [
          { name: 'Cappuccino', price: 450, img: P.latte },
          { name: 'Café Latte', price: 450, img: P.latte },
          { name: 'Flavoured Latte', price: 450, flavours: ['Vanilla', 'Caramel', 'Hazelnut'], fmt: '{f} Latte', desc: 'Vanilla, Caramel or Hazelnut.', img: P.latte },
          { name: 'Americano', price: 350, img: P.latte },
          { name: 'Espresso Shot', price: 350, img: P.latte }
        ] },
        { title: 'Tea', items: [
          { name: 'Plain Tea', price: 150, img: P.latte, desc: 'Freshly brewed.' },
          { name: 'Cardamom Tea', price: 200, img: P.latte, desc: 'Freshly brewed with cardamom.' },
          { name: 'Green Tea', price: 100, img: P.latte, desc: 'Freshly brewed.' }
        ] },
        { title: 'Soft Drinks', items: [
          { name: 'Soft Drink (Regular)', price: 80, img: P.lime, desc: 'Ice-cold and fizzy.' },
          { name: 'Soft Drink (Half Litre)', price: 120, img: P.lime, desc: 'Ice-cold and fizzy.' },
          { name: 'Soft Drink (1 Litre)', price: 180, img: P.lime, desc: 'Ice-cold and fizzy.' },
          { name: 'Soft Drink (1.5 Litre)', price: 200, img: P.lime, desc: 'Ice-cold and fizzy.' },
          { name: 'Soft Drink (Tin Pack)', price: 120, img: P.lime, desc: 'Ice-cold and fizzy.' },
          { name: 'Mineral Water', price: 70, img: P.lime, desc: 'Chilled and refreshing.' }
        ] }
      ] },
    { id: 'desserts', name: 'Desserts', img: P.cake, blurb: 'Cakes, brownies & ice cream', desc: 'A sweet finish to your meal.',
      groups: [
        { title: 'Cakes', items: [
          { name: 'Lotus Cake', variants: [{ label: 'Slice', price: 330 }, { label: 'Whole Cake', price: 2400 }] },
          { name: 'Three Milk Cake', variants: [{ label: 'Slice', price: 330 }, { label: 'Whole Cake', price: 2400 }] },
          { name: 'Kitkat Cake', variants: [{ label: 'Slice', price: 320 }, { label: 'Whole Cake', price: 2300 }] },
          { name: 'Honey Cake', variants: [{ label: 'Slice', price: 330 }, { label: 'Whole Cake', price: 2400 }] }
        ] },
        { title: 'Ice Cream & More', items: [
          { name: 'Special Ice Cream', price: 570 },
          { name: 'Ice Cream (Regular)', price: 270 },
          { name: 'Ice Cream (Large)', price: 330 },
          { name: 'Fudge Brownie', price: 300, img: P.brownie },
          { name: 'Sundae', price: 290 }
        ] }
      ] }
  ];

  var DEALS = [
    { id: 'burger', name: 'Burger Deals', short: 'Burger Deals', label: 'Burger Deal', img: P.zinger, deals: [
      { no: '1', title: 'Chicken Burger Deal', items: ['Chicken Burger', 'Regular Fries', 'Regular Drink'], price: 499 },
      { no: '2', title: 'Junior Zinger Deal', items: ['Junior Zinger', 'Regular Drink'], price: 449 },
      { no: '3', title: 'Zinger Burger Deal', items: ['Zinger Burger', 'Regular Fries', 'Regular Drink'], price: 569 },
      { no: '4', title: 'Zinger Tower Deal', items: ['Zinger Tower Burger', 'Regular Drink'], price: 579 },
      { no: '5', title: 'Mighty Zinger Deal', items: ['Mighty Zinger Burger', 'Regular Drink'], price: 589 },
      { no: '6', title: 'Fish Burger Deal', items: ['Fish Burger', 'Regular Drink'], price: 750 }
    ] },
    { id: 'chicken', name: 'Fried Chicken Deals', short: 'Fried Chicken', label: 'Fried Chicken Deal', img: P.chicken, deals: [
      { no: '7', title: 'Combination', items: ['3 pcs'], price: 590 },
      { no: '8', title: 'Jumbo', items: ['3 pcs'], price: 699 },
      { no: '9', title: 'Nuggets & Hot Wings', items: ['Nuggets (5)', 'Hot Wings (5)', 'Regular Drink'], price: 620 },
      { no: '10', title: '10 Hot Wings', items: ['10 Hot Wings', 'Regular Drink'], price: 670 },
      { no: '11', title: 'Oven Baked Chicken', items: ['Oven Baked Chicken (2 pcs)', 'Regular Drink'], price: 550 },
      { no: '12a', title: 'Injected Broast', items: ['1 Leg', '1 Thigh', '1 Bun', 'Fries', 'Garlic Mayo'], price: 700 },
      { no: '12b', title: 'Injected Broast', items: ['2 Legs', '2 Thighs', '2 Buns', 'Fries', 'Garlic Mayo'], price: 1199 }
    ] },
    { id: 'platters', name: 'Platters', short: 'Platters', label: 'Platter Deal', img: P.wrap, deals: [
      { no: '13', title: 'Grilled Platter', items: [], price: 699 },
      { no: '14', title: 'Shawarma Platter', items: [], price: 500 },
      { no: '15', title: 'Golden Platter', items: [], price: 780 }
    ] },
    { id: 'lunch', name: 'Lunch Time & Midnight Deals', short: 'Lunch & Midnight', label: 'Lunch/Midnight Deal', img: P.pizza2, timed: true, deals: [
      { no: '01', title: 'Zinger & Wings', items: ['1 Zinger', '5 Wings', '1 Regular Drink'], price: 749 },
      { no: '02', title: '3 Zingers', items: ['3 Zingers', '1 Litre Drink'], price: 1180 },
      { no: '03', title: 'Wings & Zingers', items: ['10 Wings', '2 Zingers', '1 Litre Drink'], price: 1349 },
      { no: '04', title: 'Medium Pizza', items: ['1 Medium Pizza', '500ml Drink'], price: 1199 },
      { no: '05', title: 'Large Pizza', items: ['1 Large Pizza', '1 Litre Drink'], price: 1799 },
      { no: '06', title: 'Pizza & Zingers', items: ['1 Large Pizza', '3 Zingers', '2 Regular Fries', '1.5 Litre Drink'], price: 3200 }
    ] },
    { id: 'super', name: 'Super Offer Deals', short: 'Super Offers', label: 'Super Offer', img: P.rice, deals: [
      { no: '1', title: 'Super Deal 1', persons: '2 persons', items: ['4 pcs Finger Fish', 'Chicken Chilli Dry or Shashlik', 'Egg Fried Rice', '2 Soft Drinks'], price: 1549 },
      { no: '2', title: 'Super Deal 2', persons: '3 persons', items: ['Chicken Fried Rice', 'Chicken Manchurian', 'Chicken Chow Mein', '3 Soft Drinks'], price: 2550 },
      { no: '3', title: 'Super Deal 3', items: ['1 Large Nawabi Pizza', '5 Wings', '2 Zinger Burgers', '3 Soft Drinks'], price: 3199 },
      { no: '4', title: 'Super Deal 4', items: ['1 Medium Nawabi Pizza', '1 Pop Shots', 'Regular Fries', '2 Soft Drinks'], price: 1999 },
      { no: '5', title: 'Super Deal 5', items: ['1 Mexican Sandwich', '1 Behari Roll', '5 Wings', '2 Soft Drinks'], price: 1690 }
    ] }
  ];

  /* Six signature items shown on the Home page */
  var SIGNATURE = [
    { name: 'Mighty Zinger Burger', img: P.zinger },
    { name: 'Café Blue Nawabi Pizza', img: P.pizza },
    { name: 'Peri Peri Pizza', img: P.pizza2 },
    { name: 'Café Cheese Crust Pizza', img: P.pizza3 },
    { name: 'Alfredo Pasta', img: P.alfredo },
    { name: 'Blue Bar Slush', img: P.slush }
  ];

  /* Build lookup tables */
  var ITEMS = {};
  var DEAL_MAP = {};
  function slug(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
  MENU.forEach(function (cat) {
    cat.groups.forEach(function (g) {
      g.items.forEach(function (it) {
        it.id = cat.id + '--' + slug(it.name);
        it.cat = cat;
        if (!it.desc) it.desc = cat.desc;
        if (!it.img) it.img = cat.img;
        ITEMS[it.id] = it;
      });
    });
  });
  DEALS.forEach(function (grp) {
    grp.deals.forEach(function (d) {
      d.id = 'deal-' + grp.id + '-' + d.no;
      d.group = grp;
      d.timed = !!grp.timed;
      DEAL_MAP[d.id] = d;
    });
  });
  function findByName(name) {
    for (var k in ITEMS) if (ITEMS[k].name === name) return ITEMS[k];
    return null;
  }

  /* =====================================================
     2. HELPERS
     ===================================================== */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;
  var body = document.body;
  var mmReduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var REDUCE = mmReduce.matches;
  var TOUCH = window.matchMedia ? window.matchMedia('(hover: none), (pointer: coarse)').matches : false;
  var DESKTOP = !TOUCH && window.innerWidth >= 900;
  var ANIM = !REDUCE;

  function money(n) { return 'Rs. ' + Math.round(n).toLocaleString('en-US'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function icon(name, cls) { return '<svg class="icon ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>'; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* Pakistan time (Asia/Karachi). Add ?pktime=HH:MM to a URL to preview other times. */
  var TEST_TIME = (function () {
    var m = /[?&]pktime=(\d{1,2}):(\d{2})/.exec(location.search);
    return m ? (+m[1] % 24) * 60 + (+m[2] % 60) : null;
  })();
  function pkNow() {
    var d = new Date(), r;
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d);
      var g = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return +parts[i].value; return 0; };
      r = { y: g('year'), mo: g('month'), d: g('day'), h: g('hour') % 24, m: g('minute') };
    } catch (e) {
      var u = new Date(d.getTime() + 5 * 3600000); // Pakistan is UTC+5, no daylight saving
      r = { y: u.getUTCFullYear(), mo: u.getUTCMonth() + 1, d: u.getUTCDate(), h: u.getUTCHours(), m: u.getUTCMinutes() };
    }
    r.min = TEST_TIME != null ? TEST_TIME : r.h * 60 + r.m;
    r.iso = r.y + '-' + String(r.mo).padStart(2, '0') + '-' + String(r.d).padStart(2, '0');
    return r;
  }
  function isOpenAt(min) { return min >= CONFIG.openMin || min < CONFIG.closeMin; }           // 12:00 PM – 2:00 AM
  function dealAt(min) { return (min >= 780 && min < 900) || min >= 1410 || min < 60; }      // 1–3 PM & 11:30 PM–1 AM
  function isOpen() { return isOpenAt(pkNow().min); }
  function dealNow() { return dealAt(pkNow().min); }
  function fmtTime(h, m) { var ap = h >= 12 ? 'PM' : 'AM'; var hh = h % 12 || 12; return hh + ':' + String(m).padStart(2, '0') + ' ' + ap; }

  /* =====================================================
     3. CART
     ===================================================== */
  var Cart = {
    lines: [],
    load: function () { try { this.lines = JSON.parse(store(CONFIG.storageKey) || '[]') || []; } catch (e) { this.lines = []; } },
    save: function () { store(CONFIG.storageKey, JSON.stringify(this.lines)); },
    add: function (line) {
      line.key = [line.id, line.variant || '', line.addon || '', line.note || ''].join('|');
      var ex = this.lines.filter(function (l) { return l.key === line.key; })[0];
      if (ex) ex.qty += line.qty; else this.lines.push(line);
      this.save(); refreshCartUI(true);
    },
    setQty: function (key, q) {
      var l = this.lines.filter(function (x) { return x.key === key; })[0];
      if (!l) return;
      l.qty = Math.max(1, Math.min(99, q));
      this.save(); refreshCartUI(false);
    },
    remove: function (key) { this.lines = this.lines.filter(function (x) { return x.key !== key; }); this.save(); refreshCartUI(false); },
    clear: function () { this.lines = []; this.save(); refreshCartUI(false); },
    count: function () { return this.lines.reduce(function (a, l) { return a + l.qty; }, 0); },
    subtotal: function () { return this.lines.reduce(function (a, l) { return a + l.unit * l.qty; }, 0); },
    timedAmount: function () { return this.lines.reduce(function (a, l) { return a + (l.timed ? l.unit * l.qty : 0); }, 0); },
    service: function () { return Math.round(this.timedAmount() * CONFIG.serviceChargeRate); },
    total: function () { return this.subtotal() + this.service(); },
    hasTimed: function () { return this.lines.some(function (l) { return l.timed; }); }
  };

  function lineLabel(l) {
    return l.qty + ' x ' + l.name + (l.variant ? ' (' + l.variant + ')' : '') + (l.addon ? ' + ' + l.addon : '');
  }

  /* ---------- Option popup ---------- */
  var modal, modalState = null;
  function buildModal() {
    modal = $('#item-modal');
    if (!modal) return;
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-modal]')) closeModal();
      var pill = e.target.closest('.pill');
      if (pill && !pill.disabled) selectPill(pill);
      var q = e.target.closest('[data-mq]');
      if (q) { modalState.qty = Math.max(1, Math.min(99, modalState.qty + (+q.dataset.mq))); $('.q', modal).textContent = modalState.qty; updateModalPrice(); }
    });
    modal.addEventListener('change', function (e) { if (e.target.id === 'opt-topping') { modalState.topping = e.target.checked; updateModalPrice(); } });
    $('#modal-add').addEventListener('click', function () {
      var st = modalState, it = st.item, line = { id: it.id, name: it.name, qty: st.qty, note: ($('#opt-note').value || '').trim().slice(0, 120), img: img(it.img, 160), timed: false };
      if (it.sizes) { line.variant = SIZES[st.idx]; line.unit = it.sizes[st.idx]; if (st.topping) { line.addon = 'Extra Topping'; line.unit += EXTRA_TOPPING[st.idx]; } }
      else if (it.variants) { line.variant = it.variants[st.idx].label; line.unit = it.variants[st.idx].price; }
      else if (it.flavours) { line.name = it.fmt.replace('{f}', it.flavours[st.idx]); line.unit = it.price; }
      else line.unit = it.price;
      var btn = this;
      addWithFeedback(btn, line, $('.modal-head img', modal), function () { closeModal(); });
    });
  }
  function openModal(item, opener) {
    if (!modal) return;
    var idx = 0;
    if (item.sizes) { idx = item.sizes.findIndex(function (p) { return p != null; }); }
    modalState = { item: item, idx: idx, qty: 1, topping: false, shown: 0, opener: opener };
    var h = '';
    if (item.sizes) {
      h += '<div class="opt-block"><div class="opt-title">Choose size</div><div class="pills" role="radiogroup" aria-label="Pizza size">';
      item.sizes.forEach(function (p, i) {
        h += '<button type="button" class="pill' + (i === idx ? ' active' : '') + '" role="radio" aria-checked="' + (i === idx) + '" data-i="' + i + '"' + (p == null ? ' disabled aria-disabled="true" title="Not available in this size"' : '') + '>' + SIZES[i] + '<small>' + (p == null ? 'N/A' : money(p).replace('Rs. ', 'Rs.')) + '</small></button>';
      });
      h += '<span class="pill-hl" aria-hidden="true"></span></div></div>';
      h += '<div class="opt-block"><label class="check-row"><input type="checkbox" id="opt-topping"><span class="box">' + icon('check') + '</span><span class="t">Extra Topping</span><span class="p" id="topping-price">+ ' + money(EXTRA_TOPPING[idx]) + '</span></label></div>';
    } else if (item.variants) {
      h += '<div class="opt-block"><div class="opt-title">Choose ' + (item.cat.id === 'desserts' ? 'slice or whole cake' : 'size') + '</div><div class="pills" role="radiogroup">';
      item.variants.forEach(function (v, i) { h += '<button type="button" class="pill' + (i === 0 ? ' active' : '') + '" role="radio" aria-checked="' + (i === 0) + '" data-i="' + i + '">' + esc(v.label) + '<small>' + money(v.price) + '</small></button>'; });
      h += '<span class="pill-hl" aria-hidden="true"></span></div></div>';
    } else if (item.flavours) {
      h += '<div class="opt-block"><div class="opt-title">Choose flavour <small>' + money(item.price) + ' each</small></div><div class="pills wrap" role="radiogroup">';
      item.flavours.forEach(function (f, i) { h += '<button type="button" class="pill' + (i === 0 ? ' active' : '') + '" role="radio" aria-checked="' + (i === 0) + '" data-i="' + i + '">' + esc(f) + '</button>'; });
      h += '</div></div>';
    }
    h += '<div class="opt-block"><div class="opt-title">Special note <small>optional</small></div><input class="note-input" id="opt-note" maxlength="120" placeholder="e.g. less spicy, no onions" autocomplete="off"></div>';
    $('#modal-title').textContent = item.name;
    $('#modal-desc').textContent = item.desc;
    var mi = $('.modal-head img', modal);
    mi.src = img(item.img, 700); mi.alt = item.name;
    $('#modal-options').innerHTML = h;
    $('.q', modal).textContent = '1';
    resetAddBtn($('#modal-add'));
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    requestAnimationFrame(function () { placeHighlight(false); updateModalPrice(true); });
    setTimeout(function () { var f = $('.pill.active', modal) || $('#modal-add'); f && f.focus({ preventScroll: true }); }, 60);
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    lockScroll(false);
    if (modalState && modalState.opener) try { modalState.opener.focus({ preventScroll: true }); } catch (e) { }
  }
  function selectPill(pill) {
    var grp = pill.parentNode;
    $$('.pill', grp).forEach(function (p) { p.classList.toggle('active', p === pill); p.setAttribute('aria-checked', p === pill); });
    modalState.idx = +pill.dataset.i;
    placeHighlight(true);
    if (modalState.item.sizes) $('#topping-price').textContent = '+ ' + money(EXTRA_TOPPING[modalState.idx]);
    updateModalPrice();
  }
  function placeHighlight() {
    var grp = $('.pills:not(.wrap)', modal);
    if (!grp) return;
    var hl = $('.pill-hl', grp), act = $('.pill.active', grp);
    if (!hl || !act) return;
    hl.style.width = act.offsetWidth + 'px';
    hl.style.transform = 'translateX(' + (act.offsetLeft - 5) + 'px)';
  }
  function modalUnit() {
    var st = modalState, it = st.item;
    if (it.sizes) return it.sizes[st.idx] + (st.topping ? EXTRA_TOPPING[st.idx] : 0);
    if (it.variants) return it.variants[st.idx].price;
    return it.price;
  }
  function updateModalPrice(instant) {
    var target = modalUnit() * modalState.qty, el = $('#modal-price');
    countTo(el, modalState.shown, target, instant || !ANIM ? 0 : 380);
    modalState.shown = target;
  }
  function countTo(el, from, to, dur, fmt) {
    fmt = fmt || money;
    if (el._raf) cancelAnimationFrame(el._raf);
    if (!dur || from === to) { el.textContent = fmt(to); return; }
    var t0 = performance.now();
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (p < 1) el._raf = requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Add to cart with feedback ---------- */
  function resetAddBtn(btn) { if (btn) { btn.classList.remove('is-loading', 'is-added'); clearTimeout(btn._t1); clearTimeout(btn._t2); } }
  function addWithFeedback(btn, line, imgEl, done) {
    Cart.add(line);              // cart updates instantly — animation never blocks ordering
    if (btn) {
      resetAddBtn(btn);
      if (ANIM) {
        btn.classList.add('is-loading');
        btn._t1 = setTimeout(function () { btn.classList.remove('is-loading'); btn.classList.add('is-added'); }, 320);
        btn._t2 = setTimeout(function () { btn.classList.remove('is-added'); }, 1500);
      } else {
        btn.classList.add('is-added');
        btn._t2 = setTimeout(function () { btn.classList.remove('is-added'); }, 1200);
      }
    }
    var src = line.img;
    flyToCart(imgEl || btn, src, function () { bumpBadge(); });
    if (done) setTimeout(done, ANIM ? 650 : 200);
    announce(line.qty + ' × ' + line.name + ' added to cart');
  }
  function flyToCart(fromEl, src, cb) {
    var target = visibleCartTarget();
    if (!ANIM || !fromEl || !target || !Element.prototype.animate) { cb && cb(); return; }
    var a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
    var fly = document.createElement('img');
    fly.className = 'fly-img'; fly.src = src; fly.alt = '';
    var x0 = a.left + a.width / 2 - 28, y0 = a.top + a.height / 2 - 28;
    var x1 = b.left + b.width / 2 - 28, y1 = b.top + b.height / 2 - 28;
    var mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 140;
    fly.style.left = '0px'; fly.style.top = '0px';
    body.appendChild(fly);
    var anim = fly.animate([
      { transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(.4)', opacity: 0 },
      { transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(1.15)', opacity: 1, offset: .12 },
      { transform: 'translate(' + mx + 'px,' + my + 'px) scale(.9) rotate(140deg)', opacity: 1, offset: .55 },
      { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(.25) rotate(300deg)', opacity: .6 }
    ], { duration: 820, easing: 'cubic-bezier(.45,.05,.4,1)' });
    anim.onfinish = function () { fly.remove(); cb && cb(); };
  }
  function visibleCartTarget() {
    var mc = $('.mcart');
    if (mc && getComputedStyle(mc).display !== 'none' && mc.classList.contains('show')) return $('.mcart button');
    var nb = $('.navbar');
    if (nb) nb.classList.remove('is-hidden'), body.classList.remove('nav-hidden');
    return $('.navbar .cart-btn');
  }
  function bumpBadge() {
    var b = $('.navbar .cart-btn');
    if (!b || !ANIM) return;
    b.classList.remove('bounce'); void b.offsetWidth; b.classList.add('bounce');
    var c = $('.cart-count', b);
    c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip');
  }
  var liveRegion;
  function announce(t) { if (liveRegion) { liveRegion.textContent = ''; setTimeout(function () { liveRegion.textContent = t; }, 30); } }

  /* ---------- Cart UI (badge, drawer, mobile bar) ---------- */
  var drawer, lastCount = -1;
  function refreshCartUI(added) {
    var n = Cart.count();
    $$('.cart-count').forEach(function (c) { c.dataset.count = n; $('.num', c).textContent = n; });
    $$('[data-cart-label]').forEach(function (b) { b.setAttribute('aria-label', 'Open cart, ' + n + ' item' + (n === 1 ? '' : 's')); });
    // Mobile sticky bar
    var mc = $('.mcart');
    if (mc) {
      $('.mc-count', mc).textContent = n + ' item' + (n === 1 ? '' : 's');
      var tEl = $('.tot', mc), prev = tEl._v || 0;
      countTo(tEl, prev, Cart.total(), ANIM && lastCount >= 0 ? 500 : 0); tEl._v = Cart.total();
      var show = n > 0 && !(drawer && drawer.classList.contains('open'));
      mc.classList.toggle('show', show);
      body.classList.toggle('has-mcart', show && window.innerWidth <= 900);
    }
    renderDrawer(false);
    lastCount = n;
  }
  function renderDrawer(stagger) {
    if (!drawer) return;
    var list = $('#cart-lines'), lines = Cart.lines;
    $('#cart-empty').hidden = lines.length > 0;
    $('#cart-foot').hidden = lines.length === 0;
    list.innerHTML = lines.map(function (l, i) {
      var opts = [l.variant, l.addon ? '+ ' + l.addon : ''].filter(Boolean).join(' · ');
      return '<div class="c-line-wrap" data-key="' + esc(l.key) + '"><div class="c-line' + (stagger ? ' stagger' : '') + '" style="--i:' + i + '">' +
        '<img src="' + esc(l.img) + '" alt="" loading="lazy">' +
        '<div><div class="c-top"><h4>' + esc(l.name) + '</h4><button class="rm" data-rm aria-label="Remove ' + esc(l.name) + '">' + icon('trash') + '</button></div>' +
        (opts ? '<div class="opts">' + esc(opts) + '</div>' : '') +
        (l.timed ? '<div class="timed-tag">Lunch/Midnight deal · 5% service charge</div>' : '') +
        (l.note ? '<div class="note">Note: ' + esc(l.note) + '</div>' : '') +
        '<div class="c-bot"><div class="qty sm"><button data-q="-1" aria-label="Decrease quantity">' + icon('minus') + '</button><span class="q">' + l.qty + '</span><button data-q="1" aria-label="Increase quantity">' + icon('plus') + '</button></div>' +
        '<span class="lt">' + money(l.unit * l.qty) + '</span></div></div></div></div>';
    }).join('');
    var sc = Cart.service();
    $('#cart-totals').innerHTML =
      '<div class="row"><span>Subtotal</span><span>' + money(Cart.subtotal()) + '</span></div>' +
      (sc ? '<div class="row sc"><span>5% service charge <small>(Lunch/Midnight deals)</small></span><span>' + money(sc) + '</span></div>' : '') +
      '<div class="row total"><span>Total</span><span>' + money(Cart.total()) + '</span></div>' +
      '<div class="hint">Delivery charges (if any) will be confirmed on WhatsApp.</div>';
    $('#co-summary').innerHTML =
      '<div class="row"><span>' + Cart.count() + ' item' + (Cart.count() === 1 ? '' : 's') + '</span><span>' + money(Cart.subtotal()) + '</span></div>' +
      (sc ? '<div class="row" style="color:var(--gold)"><span>5% service charge</span><span>' + money(sc) + '</span></div>' : '') +
      '<div class="row total"><span>Total</span><span>' + money(Cart.total()) + '</span></div>';
    $$('.closed-note').forEach(function (n) { n.classList.toggle('show', !isOpen()); });
    var tw = $('#timed-warn');
    if (tw) tw.classList.toggle('show', Cart.hasTimed() && !dealNow());
    if (!lines.length && drawer.classList.contains('checkout-mode')) drawer.classList.remove('checkout-mode');
  }
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.remove('checkout-mode');
    renderDrawer(true);
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    var mc = $('.mcart'); if (mc) mc.classList.remove('show');
    body.classList.remove('has-mcart');
    setTimeout(function () { var c = $('.drawer-head .icon-btn', drawer); c && c.focus({ preventScroll: true }); }, 80);
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    lockScroll(false);
    refreshCartUI(false);
  }
  function buildDrawer() {
    drawer = $('#cart-drawer');
    if (!drawer) return;
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-drawer]')) return closeDrawer();
      var wrap = e.target.closest('.c-line-wrap');
      if (wrap) {
        var key = wrap.dataset.key;
        if (e.target.closest('[data-rm]')) return removeLine(wrap, key);
        var q = e.target.closest('[data-q]');
        if (q) {
          var l = Cart.lines.filter(function (x) { return x.key === key; })[0];
          if (!l) return;
          var nq = l.qty + (+q.dataset.q);
          if (nq < 1) return removeLine(wrap, key);
          Cart.setQty(key, nq);
        }
      }
      if (e.target.closest('#clear-cart')) {
        if (confirm('Remove all items from your cart?')) Cart.clear();
      }
      if (e.target.closest('#go-checkout')) { drawer.classList.add('checkout-mode'); $('.drawer-body', drawer).scrollTop = 0; setTimeout(function () { $('#co-name').focus({ preventScroll: true }); }, 100); }
      if (e.target.closest('#back-cart')) drawer.classList.remove('checkout-mode');
    });
    setupCheckout();
  }
  function removeLine(wrap, key) {
    if (!ANIM) return Cart.remove(key);
    $('.c-line', wrap).classList.add('removing');
    wrap.classList.add('collapse');
    setTimeout(function () { Cart.remove(key); }, 560);
  }

  /* ---------- Checkout → WhatsApp ---------- */
  var PHONE_RE = /^(?:\+?92|0092|0)3\d{9}$/;
  function normPhone(v) { return String(v || '').replace(/[\s\-().]/g, ''); }
  function setField(field, ok, msg) {
    field.classList.toggle('valid', !!ok);
    field.classList.toggle('invalid', !ok);
    var er = $('.err', field);
    if (er) er.textContent = ok ? '' : msg;
    if (!ok && ANIM) { field.classList.remove('shake'); void field.offsetWidth; field.classList.add('shake'); }
    return ok;
  }
  function clearField(field) { field.classList.remove('valid', 'invalid'); var er = $('.err', field); if (er) er.textContent = ''; }
  function liveValidate(form, rules) {
    form.addEventListener('input', function (e) {
      var f = e.target.closest('.field'); if (!f) return;
      var r = rules[e.target.name]; if (!r) return;
      var res = r(e.target.value);
      if (res === true) { f.classList.add('valid'); f.classList.remove('invalid'); var er = $('.err', f); if (er) er.textContent = ''; }
      else f.classList.remove('valid');
    });
  }
  function setupCheckout() {
    var form = $('#checkout-form');
    if (!form) return;
    var rules = {
      cname: function (v) { return v.trim().length >= 2 || 'Please enter your name.'; },
      cphone: function (v) { return PHONE_RE.test(normPhone(v)) || 'Enter a valid Pakistani mobile number, e.g. 03XX-XXXXXXX'; },
      caddress: function (v) { return v.trim().length >= 6 || 'Please enter your full delivery address.'; },
      ctime: function (v) { return /^\d{2}:\d{2}$/.test(v) || 'Please choose a time.'; }
    };
    liveValidate(form, rules);
    function sync() {
      var type = form.otype.value, sched = form.when.value === 'schedule';
      $('#f-address').hidden = type !== 'Delivery';
      $('#f-time').hidden = !sched;
      var pay = form.payment;
      if (type === 'Delivery' && pay.value === 'Pay at Counter') pay.value = 'Cash on Delivery';
      if (type !== 'Delivery' && pay.value === 'Cash on Delivery') pay.value = 'Pay at Counter';
      $('#f-payment').classList.add('valid');
    }
    form.addEventListener('change', function (e) { if (e.target.name === 'otype' || e.target.name === 'when') sync(); });
    sync();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!Cart.lines.length) return;
      var ok = true, first = null;
      function check(name, fieldId) {
        var f = $(fieldId), r = rules[name](form[name].value);
        var good = setField(f, r === true, r);
        if (!good && !first) first = form[name];
        ok = ok && good;
      }
      check('cname', '#f-name');
      check('cphone', '#f-phone');
      if (form.otype.value === 'Delivery') check('caddress', '#f-address'); else clearField($('#f-address'));
      if (form.when.value === 'schedule') check('ctime', '#f-time'); else clearField($('#f-time'));
      if (!ok) { first && first.focus(); return; }
      var t = form.when.value === 'schedule' ? (function () { var p = form.ctime.value.split(':'); return fmtTime(+p[0], +p[1]); })() : 'ASAP';
      var sc = Cart.service();
      var L = [];
      L.push('\uD83D\uDED2 *NEW ORDER \u2013 Café Blue*');
      L.push('');
      L.push('*Name:* ' + form.cname.value.trim());
      L.push('*Phone:* ' + form.cphone.value.trim());
      L.push('*Order Type:* ' + form.otype.value);
      if (form.otype.value === 'Delivery') L.push('*Address:* ' + form.caddress.value.trim());
      L.push('*Time:* ' + t);
      L.push('*Payment:* ' + form.payment.value);
      L.push('');
      L.push('*Items:*');
      Cart.lines.forEach(function (l, i) {
        L.push((i + 1) + '. ' + lineLabel(l) + ' \u2013 ' + money(l.unit * l.qty));
        if (l.note) L.push('    _Note: ' + l.note + '_');
      });
      L.push('');
      L.push('Subtotal: ' + money(Cart.subtotal()));
      if (sc) L.push('Service Charge (5% on Lunch/Midnight deals): ' + money(sc));
      L.push('*TOTAL: ' + money(Cart.total()) + '*');
      var notes = form.notes.value.trim();
      if (notes) { L.push(''); L.push('*Notes:* ' + notes); }
      if (!isOpen()) { L.push(''); L.push('_Pre-order placed while closed._'); }
      L.push('');
      L.push('_Note: Delivery charges (if any) will be confirmed on WhatsApp._');
      openWhatsApp(L.join('\n'));
      showSuccess({
        type: 'order', title: 'Order sent!', text: 'We\u2019ll confirm on WhatsApp.',
        actions: '<button class="btn btn-sm" data-success-clear>' + icon('trash') + ' Clear cart</button><button class="btn btn-outline btn-sm" data-success-close>Keep cart</button>'
      });
    });
  }
  function openWhatsApp(text) {
    var url = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text);
    var w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
  }

  /* ---------- Success overlay + confetti ---------- */
  function showSuccess(o) {
    var s = $('#success');
    if (!s) return;
    $('#success-title').textContent = o.title;
    $('#success-text').textContent = o.text;
    $('#success-actions').innerHTML = o.actions;
    $('.success-ic .chk', s).style.display = o.type === 'booking' ? 'none' : '';
    $$('.success-ic .cal', s).forEach(function (c) { c.style.display = o.type === 'booking' ? '' : 'none'; });
    s.classList.remove('open'); void s.offsetWidth;
    s.classList.add('open');
    s.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    confetti();
    setTimeout(function () { var b = $('#success-actions .btn', s); b && b.focus({ preventScroll: true }); }, 100);
  }
  function hideSuccess() {
    var s = $('#success');
    if (!s || !s.classList.contains('open')) return;
    s.classList.remove('open');
    s.setAttribute('aria-hidden', 'true');
    lockScroll(false);
  }
  function confetti() {
    if (!ANIM || !Element.prototype.animate) return;
    var colors = ['#1E6FFF', '#8CC8FF', '#F5B942', '#ffffff', '#ffd27a'];
    var cx = window.innerWidth / 2, cy = window.innerHeight / 2 - 60;
    for (var i = 0; i < 80; i++) {
      var p = document.createElement('i');
      p.className = 'confetti';
      p.style.background = colors[i % colors.length];
      if (i % 3 === 0) p.style.borderRadius = '50%';
      body.appendChild(p);
      var ang = Math.random() * Math.PI * 2, dist = 140 + Math.random() * 320;
      var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 120, rot = (Math.random() * 720 - 360);
      var a = p.animate([
        { transform: 'translate(' + cx + 'px,' + cy + 'px) rotate(0) scale(1)', opacity: 1 },
        { transform: 'translate(' + (cx + dx) + 'px,' + (cy + dy) + 'px) rotate(' + rot + 'deg) scale(1)', opacity: 1, offset: .55 },
        { transform: 'translate(' + (cx + dx * 1.15) + 'px,' + (cy + dy + 380) + 'px) rotate(' + (rot * 2) + 'deg) scale(.6)', opacity: 0 }
      ], { duration: 1500 + Math.random() * 900, easing: 'cubic-bezier(.15,.6,.35,1)' });
      a.onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }

  /* ---------- Scroll lock (works with Lenis) ---------- */
  var lockCount = 0, lenis = null;
  function lockScroll(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    var locked = lockCount > 0;
    body.classList.toggle('no-scroll', locked);
    if (lenis) locked ? lenis.stop() : lenis.start();
  }

  /* =====================================================
     4. PAGE RENDERERS
     ===================================================== */
  function addBtnHTML(attr, label, disabled) {
    return '<button type="button" class="btn btn-sm add-btn" ' + attr + (disabled ? ' disabled' : '') + '><span class="lbl">' + (label || icon('plus') + ' Add') + '</span><span class="spin" aria-hidden="true"></span><span class="done" aria-hidden="true">\u2713 Added</span></button>';
  }
  function badgeHTML(b) { return b ? '<span class="badge badge-gold">' + esc(b) + '</span>' : ''; }
  function priceLabel(it) {
    if (it.sizes) { var min = Math.min.apply(null, it.sizes.filter(function (p) { return p != null; })); return '<small>from</small>' + money(min); }
    if (it.variants) return '<small>from</small>' + money(it.variants[0].price);
    return money(it.price);
  }
  function imgWrap(src, alt, cls, eager) {
    return '<div class="img-wrap ' + (cls || '') + '"><img src="' + src + '" alt="' + esc(alt) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"></div>';
  }

  /* Home: signature items */
  function renderSignature() {
    var root = $('#signature-grid');
    if (!root) return;
    root.innerHTML = SIGNATURE.map(function (s, i) {
      var it = findByName(s.name);
      if (!it) return '';
      return '<article class="card food-card tilt reveal-card" style="--d:' + (i % 3) * 0.1 + '" data-cursor="Add">' +
        '<span class="shine"></span>' +
        '<div class="badges">' + badgeHTML(it.badge || 'Signature') + '</div>' +
        imgWrap(img(s.img, 700), it.name) +
        '<div class="body"><h3>' + esc(it.name) + '</h3><p class="desc">' + esc(it.desc) + '</p>' +
        '<div class="foot"><span class="price">' + priceLabel(it) + '</span>' + addBtnHTML('data-add="' + it.id + '"') + '</div></div></article>';
    }).join('');
  }

  /* Deal card (home preview + deals page) */
  function dealCardHTML(d, i) {
    var avail = d.timed ? dealNow() : true;
    return '<article class="card deal-card tilt reveal-card' + (d.timed && !avail ? ' locked' : '') + '" style="--d:' + ((i % 3) * 0.1) + '" data-deal-card="' + d.id + '" data-cursor="Add">' +
      '<span class="shine"></span>' +
      '<div class="deal-top"><span class="deal-num">' + esc(d.no) + '</span>' +
      (d.timed ? '<span class="avail ' + (avail ? 'on' : 'off') + '" data-avail>' + (avail ? 'Available Now' : icon('lock') + ' Available 1\u20133 PM & 11:30 PM\u20131 AM') + '</span>' : '<span class="badge badge-gold">Deal</span>') +
      '</div><div><h3>' + esc(d.title) + '</h3>' + (d.persons ? '<div class="persons">' + esc(d.persons) + '</div>' : '') + '</div>' +
      (d.items.length ? '<ul class="deal-items">' + d.items.map(function (x) { return '<li>' + icon('check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' : '') +
      '<div class="deal-foot"><span class="price">' + money(d.price) + '</span>' + addBtnHTML('data-add-deal="' + d.id + '"', null, d.timed && !avail) + '</div></article>';
  }
  function renderLunchPreview() {
    var root = $('#lunch-preview');
    if (!root) return;
    var g = DEALS.filter(function (x) { return x.id === 'lunch'; })[0];
    root.innerHTML = g.deals.map(dealCardHTML).join('');
  }

  /* Menu page */
  function menuItemCard(it, i) {
    var search = (it.name + ' ' + (it.flavours || []).join(' ') + ' ' + it.cat.name).toLowerCase();
    return '<article class="card m-item tilt" data-search="' + esc(search) + '" data-cursor="Add"><span class="shine"></span>' +
      '<div class="row1"><h3>' + esc(it.name) + '</h3><div class="badges">' + badgeHTML(it.badge) + '</div></div>' +
      '<p class="desc">' + esc(it.desc) + '</p>' +
      (it.sizes ? '<div class="sizes">' + it.sizes.map(function (p, k) { return '<div class="sz' + (p == null ? ' na' : '') + '">' + SIZES[k] + '<b>' + (p == null ? '\u2013' : p.toLocaleString('en-US')) + '</b></div>'; }).join('') + '</div>' : '') +
      (it.variants ? '<p class="desc" style="color:var(--ice)">' + it.variants.map(function (v) { return esc(v.label) + ': ' + money(v.price); }).join(' \u00b7 ') + '</p>' : '') +
      '<div class="row2"><span class="price">' + priceLabel(it) + '</span>' + addBtnHTML('data-add="' + it.id + '"') + '</div></article>';
  }
  function renderMenu() {
    var root = $('#menu-root'), tabs = $('#menu-tabs');
    if (!root) return;
    tabs.innerHTML = MENU.map(function (c, i) { return '<button type="button" class="tab' + (i === 0 ? ' active' : '') + '" data-target="' + c.id + '">' + esc(c.name) + '</button>'; }).join('') + '<span class="tab-pill" aria-hidden="true"></span>';
    root.innerHTML = MENU.map(function (c) {
      var h = '<section class="menu-section" id="' + c.id + '" aria-labelledby="h-' + c.id + '">' +
        '<div class="menu-cat-head reveal">' + imgWrap(img(c.img, 200), c.name, 'thumb') + '<div><h2 id="h-' + c.id + '">' + esc(c.name) + '</h2><p>' + esc(c.blurb) + '</p></div></div>';
      if (c.id === 'pizza') {
        var items = c.groups[0].items;
        h += '<div class="menu-group reveal"><table class="pz-table"><caption class="sr-only">Pizza prices by size (Rs.)</caption><thead><tr><th scope="col">Pizza</th>' + SIZES.map(function (s) { return '<th scope="col">' + s + '</th>'; }).join('') + '<th scope="col"><span class="sr-only">Order</span></th></tr></thead><tbody>' +
          items.map(function (it) {
            return '<tr class="pz-row" data-search="' + esc(it.name.toLowerCase() + ' pizza') + '" data-cursor="Add"><td><span class="pz-name">' + esc(it.name) + badgeHTML(it.badge) + '</span></td>' +
              it.sizes.map(function (p) { return p == null ? '<td class="na" aria-label="Not available">\u2013</td>' : '<td class="pz-price">' + p.toLocaleString('en-US') + '</td>'; }).join('') +
              '<td>' + addBtnHTML('data-add="' + it.id + '"') + '</td></tr>';
          }).join('') +
          '<tr class="topping-row"><td>+ Extra Topping (add-on, choose in the popup)</td>' + EXTRA_TOPPING.map(function (p) { return '<td>+' + p + '</td>'; }).join('') + '<td></td></tr>' +
          '</tbody></table>' +
          '<div class="pz-cards menu-grid">' + items.map(function (it) { return menuItemCard(it).replace('m-item tilt', 'm-item pz-card tilt'); }).join('') + '</div></div>';
      } else {
        c.groups.forEach(function (g) {
          h += '<div class="menu-group">' + (g.title ? '<div class="menu-group-title">' + esc(g.title) + '</div>' : '') +
            '<div class="menu-grid">' + g.items.map(menuItemCard).join('') + '</div></div>';
        });
      }
      return h + '</section>';
    }).join('') + '<div class="no-results" id="no-results">' + icon('search') + '<p>No items match your search. Try \u201czinger\u201d, \u201cpizza\u201d or \u201cshake\u201d.</p></div>';
    setupTabs(tabs, function (id) { scrollToId(id); });
    // highlight tab while scrolling
    var secs = $$('.menu-section', root), spyTick = false;
    function spy() {
      spyTick = false;
      if (scrollingToTab) return;
      var line = window.innerHeight * 0.38, cur = null;
      secs.forEach(function (s) { if (!s.classList.contains('is-hidden') && s.getBoundingClientRect().top <= line) cur = s; });
      if (!cur) cur = secs.filter(function (s) { return !s.classList.contains('is-hidden'); })[0];
      if (cur) activateTab(tabs, cur.id);
    }
    window.addEventListener('scroll', function () { if (!spyTick) { spyTick = true; requestAnimationFrame(spy); } }, { passive: true });
    setupSearch();
  }
  var scrollingToTab = false;
  function setupTabs(tabs, onPick) {
    tabs.addEventListener('click', function (e) {
      var t = e.target.closest('.tab'); if (!t) return;
      activateTab(tabs, t.dataset.target);
      onPick(t.dataset.target);
    });
    requestAnimationFrame(function () { movePill(tabs, false); });
    window.addEventListener('resize', function () { movePill(tabs, false); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { movePill(tabs, false); });
  }
  function activateTab(tabs, id) {
    var t = $('.tab[data-target="' + id + '"]', tabs);
    if (!t || t.classList.contains('active')) return;
    $$('.tab', tabs).forEach(function (x) { x.classList.toggle('active', x === t); x.setAttribute('aria-selected', x === t); });
    movePill(tabs, true);
  }
  function movePill(tabs) {
    var t = $('.tab.active', tabs), pill = $('.tab-pill', tabs);
    if (!t || !pill) return;
    pill.style.width = t.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + t.offsetLeft + 'px)';
    var target = t.offsetLeft - tabs.clientWidth / 2 + t.offsetWidth / 2;
    try { tabs.scrollTo({ left: target, behavior: ANIM ? 'smooth' : 'auto' }); } catch (e) { tabs.scrollLeft = target; }
  }
  function scrollToId(id, instant) {
    var el = document.getElementById(id);
    if (!el) return;
    var tools = $('.menu-tools') || $('.deal-tabs-wrap');
    var y = el.getBoundingClientRect().top + window.pageYOffset;
    var goingUp = y < window.pageYOffset;
    var off = (tools ? tools.offsetHeight : 0) + (goingUp || !tools ? navH() : 0) + 14;
    scrollingToTab = true;
    setTimeout(function () { scrollingToTab = false; }, 1200);
    if (lenis && !instant) lenis.scrollTo(y - off, { duration: 1.1 });
    else window.scrollTo({ top: y - off, behavior: instant || !ANIM ? 'auto' : 'smooth' });
  }
  function navH() { var n = $('.navbar'); return n ? n.offsetHeight : 0; }

  /* Live search with FLIP animation */
  function setupSearch() {
    var input = $('#menu-search');
    if (!input) return;
    var token = 0, timer;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { filter(input.value.trim().toLowerCase()); }, 120);
    });
    function shown(el) { return !el.classList.contains('is-hidden') && el.offsetParent !== null; }
    function filter(q) {
      var my = ++token;
      var items = $$('[data-search]');
      var match = function (el) { return !q || el.dataset.search.indexOf(q) > -1; };
      var leaving = ANIM && Element.prototype.animate ? items.filter(function (el) { return shown(el) && !match(el) && isInView(el); }).slice(0, 40) : [];
      var anims = leaving.map(function (el) { return el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.82)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' }); });
      var go = function () {
        if (my !== token) { anims.forEach(function (a) { a.cancel(); }); return; }
        var first = new Map();
        items.forEach(function (el) { if (shown(el)) first.set(el, el.getBoundingClientRect()); });
        items.forEach(function (el) { el.classList.toggle('is-hidden', !match(el)); });
        anims.forEach(function (a) { a.cancel(); });
        $$('.menu-group').forEach(function (g) { g.classList.toggle('is-hidden', !$$('[data-search]', g).some(function (x) { return !x.classList.contains('is-hidden'); })); });
        var any = false;
        $$('.menu-section').forEach(function (s) { var has = $$('[data-search]', s).some(function (x) { return !x.classList.contains('is-hidden'); }); s.classList.toggle('is-hidden', !has); any = any || has; });
        $('#no-results').classList.toggle('show', !any);
        if (!ANIM || !Element.prototype.animate) return;
        items.forEach(function (el) {
          if (!shown(el) || !isInView(el)) return;
          var f = first.get(el), l = el.getBoundingClientRect();
          if (f) {
            var dx = f.left - l.left, dy = f.top - l.top;
            if (Math.abs(dx) > 1 || Math.abs(dy) > 1) el.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' });
          } else {
            el.animate([{ opacity: 0, transform: 'scale(.85)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
          }
        });
      };
      if (anims.length) Promise.all(anims.map(function (a) { return a.finished; })).then(go, go); else go();
    }
  }
  function isInView(el) { var r = el.getBoundingClientRect(); return r.bottom > -100 && r.top < window.innerHeight + 100; }

  /* Deals page */
  function renderDeals() {
    var root = $('#deals-root'), tabs = $('#deal-tabs');
    if (!root) return;
    tabs.innerHTML = DEALS.map(function (g, i) { return '<button type="button" class="tab' + (i === 0 ? ' active' : '') + '" role="tab" aria-selected="' + (i === 0) + '" aria-controls="panel-' + g.id + '" data-target="' + g.id + '">' + esc(g.short) + '</button>'; }).join('') + '<span class="tab-pill" aria-hidden="true"></span>';
    root.innerHTML = DEALS.map(function (g, i) {
      return '<div class="tab-panel' + (i === 0 ? ' show' : '') + '" id="panel-' + g.id + '" role="tabpanel" data-panel="' + g.id + '">' +
        '<div class="panel-head"><h2>' + esc(g.name) + '</h2>' + (g.timed ? '<span class="avail" data-avail-head></span>' : '<span class="badge badge-blue">' + g.deals.length + ' deals</span>') + '</div>' +
        (g.timed ? '<div class="timing-box">' + icon('clock') + '<div><b>Available 1:00 \u2013 3:00 PM and 11:30 PM \u2013 1:00 AM</b><br><small>Pakistan time. A 5% service charge applies to these deals and is added in your cart.</small></div></div>' : '') +
        '<div class="deals-grid">' + g.deals.map(function (d, k) { return dealCardHTML(d, k).replace(' reveal-card', ''); }).join('') + '</div></div>';
    }).join('');
    function show(id, focusTop) {
      var p = $('[data-panel="' + id + '"]', root); if (!p) return;
      $$('.tab-panel', root).forEach(function (x) { x.classList.toggle('show', x === p); });
      activateTab(tabs, id);
      if (focusTop) scrollToId('deals-top');
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    }
    setupTabs(tabs, function (id) { show(id, true); });
    var h = location.hash.replace('#', '');
    if (h && $('[data-panel="' + h + '"]', root)) show(h, false);
    updateTimed();
  }

  /* ---------- Live badges (open now / deal availability) ---------- */
  function updateOpenBadges() {
    var open = isOpen();
    $$('[data-open-badge]').forEach(function (b) {
      b.classList.toggle('is-open', open);
      b.classList.toggle('is-closed', !open);
      $('.txt', b).textContent = open ? 'Open Now' : 'Closed \u00b7 Opens 12 PM';
    });
    $$('.closed-note').forEach(function (n) { n.classList.toggle('show', !open); });
  }
  function updateTimed() {
    var on = dealNow();
    $$('[data-deal-card]').forEach(function (c) {
      var d = DEAL_MAP[c.dataset.dealCard];
      if (!d || !d.timed) return;
      c.classList.toggle('locked', !on);
      var a = $('[data-avail]', c);
      a.className = 'avail ' + (on ? 'on' : 'off');
      a.innerHTML = on ? 'Available Now' : icon('lock') + ' Available 1\u20133 PM & 11:30 PM\u20131 AM';
      var b = $('.add-btn', c);
      b.disabled = !on;
      b.title = on ? '' : 'Available 1\u20133 PM & 11:30 PM\u20131 AM (Pakistan time)';
    });
    $$('[data-avail-head]').forEach(function (a) {
      a.className = 'avail ' + (on ? 'on' : 'off');
      a.innerHTML = on ? 'Available Now' : icon('lock') + ' Available 1\u20133 PM & 11:30 PM\u20131 AM';
    });
  }

  /* ---------- Add-to-cart click handling ---------- */
  function onAddClick(e) {
    var b = e.target.closest('[data-add]');
    if (b) {
      var it = ITEMS[b.dataset.add];
      if (!it) return;
      if (it.sizes || it.variants || it.flavours) return openModal(it, b);
      var card = b.closest('.card, tr');
      var im = card ? $('img', card) : null;
      return addWithFeedback(b, { id: it.id, name: it.name, unit: it.price, qty: 1, img: img(it.img, 160), timed: false }, im || b);
    }
    var bd = e.target.closest('[data-add-deal]');
    if (bd) {
      var d = DEAL_MAP[bd.dataset.addDeal];
      if (!d) return;
      if (d.timed && !dealNow()) { updateTimed(); return; }
      var name = d.group.label + ' ' + d.no + (d.items.length ? ' (' + d.items.join(' + ') + ')' : ' \u2013 ' + d.title);
      if (d.group.id === 'super') name = 'Super Offer Deal ' + d.no + (d.persons ? ' [' + d.persons + ']' : '') + ' (' + d.items.join(' + ') + ')';
      addWithFeedback(bd, { id: d.id, name: name, unit: d.price, qty: 1, img: img(d.group.img, 160), timed: d.timed }, bd);
    }
  }

  /* ---------- Booking form ---------- */
  function setupBooking() {
    var form = $('#booking-form');
    if (!form) return;
    var now = pkNow();
    form.bdate.min = now.iso;
    // time slots 12:00 PM – 1:30 AM (30 min)
    var sel = form.btime, opts = '<option value="" disabled selected hidden></option>';
    for (var m = 720; m <= 1440 + 90; m += 30) {
      var mm = m % 1440, h = Math.floor(mm / 60), mi = mm % 60;
      opts += '<option value="' + String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0') + '">' + fmtTime(h, mi) + (m >= 1440 ? ' (after midnight)' : '') + '</option>';
    }
    sel.innerHTML = opts;
    var rules = {
      bname: function (v) { return v.trim().length >= 2 || 'Please enter your name.'; },
      bphone: function (v) { return PHONE_RE.test(normPhone(v)) || 'Enter a valid Pakistani mobile number, e.g. 03XX-XXXXXXX'; },
      bdate: function (v) { return (!!v && v >= pkNow().iso) || 'Please choose today or a future date.'; },
      btime: function (v) {
        if (!v) return 'Please choose a time between 12 PM and 2 AM.';
        var p = v.split(':'), h = +p[0], mi = +p[1], abs = (h < 12 ? h + 24 : h) * 60 + mi;
        if (abs < 720 || abs > 1440 + 90) return 'We take bookings from 12 PM to 2 AM.';
        var n = pkNow();
        if (form.bdate.value === n.iso && n.min >= 120 && abs <= n.min) return 'That time has already passed today.';
        return true;
      },
      bguests: function (v) { return (+v >= 1 && +v <= 200 && /^\d+$/.test(v)) || 'Please enter the number of guests.'; },
      bseating: function (v) { return !!v || 'Please choose a seating area.'; }
    };
    liveValidate(form, rules);
    form.addEventListener('change', function (e) {
      var r = rules[e.target.name]; if (!r) return;
      var f = e.target.closest('.field'), res = r(e.target.value);
      if (res === true) { f.classList.add('valid'); f.classList.remove('invalid'); $('.err', f).textContent = ''; }
      if (e.target.name === 'bdate' && form.btime.value) { var rt = rules.btime(form.btime.value), tf = form.btime.closest('.field'); if (rt !== true) setField(tf, false, rt); else setField(tf, true); }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, first = null;
      Object.keys(rules).forEach(function (k) {
        var r = rules[k](form[k].value), f = form[k].closest('.field');
        var good = setField(f, r === true, r);
        if (!good && !first) first = form[k];
        ok = ok && good;
      });
      if (!ok) { first.focus(); return; }
      var d = new Date(form.bdate.value + 'T12:00:00');
      var dateStr = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
      var tp = form.btime.value.split(':');
      var L = [];
      L.push('\uD83D\uDCC5 *TABLE BOOKING \u2013 Café Blue*');
      L.push('');
      L.push('*Name:* ' + form.bname.value.trim());
      L.push('*Phone:* ' + form.bphone.value.trim());
      L.push('*Date:* ' + dateStr);
      L.push('*Time:* ' + fmtTime(+tp[0], +tp[1]) + (+tp[0] < 12 ? ' (after midnight)' : ''));
      L.push('*Guests:* ' + form.bguests.value);
      L.push('*Seating:* ' + form.bseating.value);
      if (form.boccasion.value) L.push('*Occasion:* ' + form.boccasion.value);
      if (form.brequests.value.trim()) L.push('*Special Requests:* ' + form.brequests.value.trim());
      L.push('');
      L.push('Please confirm my booking. Thank you!');
      openWhatsApp(L.join('\n'));
      showSuccess({ type: 'booking', title: 'Booking request sent!', text: 'We\u2019ll confirm your table on WhatsApp.', actions: '<button class="btn btn-sm" data-success-close>Done</button><button class="btn btn-outline btn-sm" data-success-reset>New booking</button>' });
    });
  }

  /* =====================================================
     5. ANIMATIONS & INTERACTIONS
     ===================================================== */
  function splitTitles() {
    $$('.sec-title').forEach(function (t) {
      if (t.dataset.split) return;
      t.dataset.split = '1';
      var words = t.textContent.trim().split(/\s+/);
      var accent = t.dataset.accent; // word index to colour
      t.innerHTML = words.map(function (w, i) { return '<span class="w"><span style="--wi:' + i + '"' + (accent && +accent === i ? ' class="text-blue"' : '') + '>' + esc(w) + '</span></span>'; }).join(' ');
    });
  }
  function setupReveal() {
    var els = $$('.reveal, .reveal-card, .reveal-img, .sec-title, [data-counter]');
    if (!ANIM || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      /* counters already show their final values in the HTML */
      return;
    }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('in');
        if (el.classList.contains('reveal-card')) setTimeout(function () { el.classList.add('done'); }, 1400);
        if (el.dataset.counter != null) runCounter(el);
        io.unobserve(el);
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
    // stagger children of [data-stagger]
    $$('[data-stagger]').forEach(function (g) { $$('.reveal-card, .reveal', g).forEach(function (c, i) { c.style.setProperty('--d', (i % 4) * 0.09); }); });
  }
  function watchNewReveals(root) {
    if (!ANIM || !('IntersectionObserver' in window)) { $$('.reveal, .reveal-card', root).forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (ents) { ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); var t = en.target; setTimeout(function () { t.classList.add('done'); }, 1400); io.unobserve(t); } }); }, { threshold: .1 });
    $$('.reveal, .reveal-card', root).forEach(function (e) { io.observe(e); });
  }
  function runCounter(el) {
    var to = parseFloat(el.dataset.counter), from = parseFloat(el.dataset.from || 0), dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
    var t0 = performance.now(), dur = 1800;
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.innerHTML = (from + (to - from) * e).toFixed(dec) + (suf ? '<span class="u">' + suf + '</span>' : '');
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* Image skeleton → fade in */
  function setupImages() {
    function done(i) { var w = i.closest('.img-wrap'); if (w) w.classList.add('loaded'); }
    $$('.img-wrap img').forEach(function (i) {
      if (i.complete && i.naturalWidth) done(i);
      else { i.addEventListener('load', function () { done(i); }, { once: true }); i.addEventListener('error', function () { done(i); }, { once: true }); }
    });
  }

  /* Hero: split letters, slider, typewriter, parallax */
  function setupHero() {
    var hero = $('.hero');
    if (!hero) return;
    var title = $('.hero-title');
    if (title && !title.dataset.split) {
      title.dataset.split = '1';
      var i = 0, words = [['CAF\u00c9', ''], ['BLUE', 'blue']];
      var inner = words.map(function (w) { return w[0].split('').map(function (ch) { return '<span class="ch ' + w[1] + '" style="--i:' + (i++) + '">' + ch + '</span>'; }).join(''); }).join('<span class="ch space" style="--i:' + (i++) + '"> </span>');
      title.innerHTML = '<span class="sr-only">Café Blue</span><span aria-hidden="true">' + inner + '</span><span class="sweep" aria-hidden="true">' + inner + '</span>';
    }
    // slider
    var slides = $$('.hero-slide', hero), dots = $$('.hero-dots button', hero), cur = 0, timer;
    function go(n) {
      slides[cur].classList.remove('active'); dots[cur] && dots[cur].classList.remove('active');
      cur = (n + slides.length) % slides.length;
      var im = $('img', slides[cur]);
      if (im && im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); }
      slides[cur].classList.remove('active'); void slides[cur].offsetWidth;
      slides[cur].classList.add('active'); dots[cur] && dots[cur].classList.add('active');
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 6500); }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); auto(); }); });
    // preload later slides after first paint
    setTimeout(function () { $$('img[data-src]', hero).forEach(function (im) { var p = new Image(); p.src = im.dataset.src; }); }, 1500);
    if (!REDUCE) auto();
    // typewriter
    var tw = $('.tw-text');
    if (tw) {
      var words2 = ['Pizza\u2026', 'Zinger Burgers\u2026', 'Chinese\u2026', 'Shakes & Coffee\u2026', 'Open Till 2 AM\u2026'];
      if (REDUCE) tw.textContent = words2[0];
      else {
        var wi = 0, ci = 0, del = false;
        (function tick() {
          var w = words2[wi];
          ci += del ? -1 : 1;
          tw.textContent = w.slice(0, ci);
          var d = del ? 38 : 75;
          if (!del && ci === w.length) { d = 1500; del = true; }
          else if (del && ci === 0) { del = false; wi = (wi + 1) % words2.length; d = 350; }
          setTimeout(tick, d);
        })();
      }
    }
    // mouse parallax (desktop) on floating food
    var fl = $$('.floater', hero);
    if (DESKTOP && ANIM && fl.length) {
      var tx = 0, ty = 0, cx = 0, cy = 0, running = false;
      hero.addEventListener('mousemove', function (e) {
        tx = (e.clientX / window.innerWidth - .5); ty = (e.clientY / window.innerHeight - .5);
        if (!running) { running = true; requestAnimationFrame(loop); }
      });
      var loop = function () {
        cx += (tx - cx) * .08; cy += (ty - cy) * .08;
        fl.forEach(function (f) { var dp = +f.dataset.depth || 20; f.style.transform = 'translate3d(' + (cx * dp * -2) + 'px,' + (cy * dp * -2) + 'px,0)'; });
        if (Math.abs(tx - cx) > .001 || Math.abs(ty - cy) > .001) requestAnimationFrame(loop); else running = false;
      };
    }
  }

  /* Navbar hide/show + frosted state, scroll progress, back to top */
  function setupScrollUI() {
    var nav = $('.navbar'), prog = $('.scroll-progress'), top = $('.to-top'), ring = top ? $('.fg', top) : null;
    var heroEl = $('[data-hero]'), lastY = window.pageYOffset, ticking = false;
    function threshold() { return heroEl ? Math.max(60, heroEl.offsetHeight - navH() - 30) : 40; }
    var th = threshold();
    window.addEventListener('resize', function () { th = threshold(); });
    function update() {
      ticking = false;
      var y = window.pageYOffset, max = document.documentElement.scrollHeight - window.innerHeight, p = max > 0 ? y / max : 0;
      if (prog) prog.style.transform = 'scaleX(' + p + ')';
      if (nav) {
        nav.classList.toggle('is-solid', y > th);
        var menuOpen = html.classList.contains('menu-open');
        if (!menuOpen && y > lastY + 4 && y > 160) { nav.classList.add('is-hidden'); body.classList.add('nav-hidden'); }
        else if (y < lastY - 4 || y < 160) { nav.classList.remove('is-hidden'); body.classList.remove('nav-hidden'); }
      }
      if (top) { top.classList.toggle('show', y > 600); if (ring) ring.style.strokeDashoffset = (138.2 * (1 - p)).toFixed(1); }
      lastY = y;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
    if (top) top.addEventListener('click', function () { if (lenis) lenis.scrollTo(0, { duration: 1.4 }); else window.scrollTo({ top: 0, behavior: ANIM ? 'smooth' : 'auto' }); });
  }

  /* Mobile menu */
  function setupMobileMenu() {
    var btn = $('.hamburger'), menu = $('.mobile-menu');
    if (!btn || !menu) return;
    function set(open) {
      html.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open);
      menu.setAttribute('aria-hidden', !open);
      lockScroll(open);
      if (open) { $('.navbar').classList.remove('is-hidden'); var a = $('a', menu); setTimeout(function () { a && a.focus({ preventScroll: true }); }, 200); }
    }
    btn.addEventListener('click', function () { set(!html.classList.contains('menu-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) { html.classList.remove('menu-open'); btn.setAttribute('aria-expanded', false); lockScroll(false); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && html.classList.contains('menu-open')) set(false); });
  }

  /* Page transitions for internal links */
  function setupPageTransitions() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== '_self') return;
      if (a.hasAttribute('download')) return;
      var url;
      try { url = new URL(a.getAttribute('href'), location.href); } catch (x) { return; }
      if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
      var samePage = url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '');
      if (samePage && url.hash) {
        e.preventDefault();
        var id = url.hash.slice(1);
        if ($('[data-panel="' + id + '"]')) { var t = $('.tab[data-target="' + id + '"]'); t && t.click(); }
        else scrollToId(id);
        return;
      }
      if (samePage && !url.hash) { e.preventDefault(); if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: ANIM ? 'smooth' : 'auto' }); return; }
      if (!ANIM) return;
      e.preventDefault();
      try { sessionStorage.setItem('cb_pt', '1'); } catch (x) { }
      html.classList.remove('pt-in');
      html.classList.add('pt-out');
      setTimeout(function () { location.href = url.href; }, 330);
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) html.classList.remove('pt-out', 'pt-in'); });
  }

  /* Liquid fill on buttons (from the cursor's entry point) */
  function setupLiquid() {
    if (TOUCH) return;
    document.addEventListener('pointerover', function (e) {
      var b = e.target.closest('.btn'); if (!b || b.contains(e.relatedTarget)) return;
      var r = b.getBoundingClientRect();
      b.style.setProperty('--x', (e.clientX - r.left) + 'px'); b.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
    document.addEventListener('pointerout', function (e) {
      var b = e.target.closest('.btn'); if (!b || b.contains(e.relatedTarget)) return;
      var r = b.getBoundingClientRect();
      b.style.setProperty('--x', (e.clientX - r.left) + 'px'); b.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  }

  /* Desktop-only: custom cursor, magnetic buttons, 3D tilt */
  function setupDesktopFX() {
    if (!DESKTOP || !ANIM) return;
    // cursor
    var dot = document.createElement('div'), ring = document.createElement('div');
    dot.className = 'cursor-dot'; ring.className = 'cursor-ring'; ring.innerHTML = '<span class="c"></span><span class="t"></span>';
    body.appendChild(dot); body.appendChild(ring);
    var mx = -100, my = -100, rx = -100, ry = -100, label = $('.t', ring), shown = false;
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      if (!shown) { shown = true; html.classList.add('has-cursor'); rx = mx; ry = my; }
    });
    document.addEventListener('mouseleave', function () { html.classList.remove('has-cursor'); shown = false; });
    (function loop() {
      rx += (mx - rx) * .18; ry += (my - ry) * .18;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var t = e.target;
      var lab = t.closest('[data-cursor]');
      var inField = t.closest('input, textarea, select');
      var isBtn = t.closest('a, button, .card, label');
      if (lab && !t.closest('button, a') && !inField) { ring.classList.add('label'); ring.classList.remove('hover'); label.textContent = lab.dataset.cursor; }
      else { ring.classList.remove('label'); ring.classList.toggle('hover', !!isBtn && !inField); }
      dot.style.opacity = inField ? '0' : '';
    });
    // magnetic
    $$('.magnetic').forEach(function (m) {
      m.addEventListener('mousemove', function (e) {
        var r = m.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        m.style.transform = 'translate(' + x * .28 + 'px,' + y * .38 + 'px)';
      });
      m.addEventListener('mouseleave', function () { m.style.transition = 'transform .5s cubic-bezier(.34,1.56,.64,1), color .35s, box-shadow .35s'; m.style.transform = ''; setTimeout(function () { m.style.transition = ''; }, 500); });
    });
    // tilt (event delegation so it works for rendered cards)
    var cur = null;
    document.addEventListener('mousemove', function (e) {
      var c = e.target.closest('.tilt');
      if (cur && cur !== c) resetTilt(cur);
      cur = c;
      if (!c) return;
      if (c.classList.contains('reveal-card') && !c.classList.contains('done') && html.classList.contains('anim')) return;
      var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      var max = c.classList.contains('m-item') ? 4 : 7;
      c.style.transition = 'transform .12s ease-out, box-shadow .4s, border-color .4s';
      c.style.transform = 'perspective(900px) rotateX(' + ((.5 - py) * max * 2).toFixed(2) + 'deg) rotateY(' + ((px - .5) * max * 2).toFixed(2) + 'deg) translateZ(0)';
      c.style.setProperty('--sx', ((px - .5) * 50) + '%'); c.style.setProperty('--sy', ((py - .5) * 50) + '%');
    });
    function resetTilt(c) { c.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1), box-shadow .4s, border-color .4s'; c.style.transform = ''; }
  }

  /* Floating WhatsApp tooltip (once per session, after 5 s) */
  function setupFab() {
    var tip = $('.fab-tip');
    if (!tip) return;
    var seen = false;
    try { seen = sessionStorage.getItem('cb_tip') === '1'; } catch (e) { }
    if (seen) return;
    setTimeout(function () {
      tip.classList.add('show');
      try { sessionStorage.setItem('cb_tip', '1'); } catch (e) { }
      setTimeout(function () { tip.classList.remove('show'); }, 4500);
    }, 5000);
  }

  /* Gallery lightbox with zoom from the clicked image */
  function setupLightbox() {
    var lb = $('#lightbox');
    var items = $$('[data-lightbox]');
    if (!lb || !items.length) return;
    var im = $('.lb-img', lb), cap = $('.lb-cap', lb), idx = 0, opener = null;
    function rectAnim(from) {
      if (!ANIM || !from || !im.animate) return;
      var to = im.getBoundingClientRect();
      if (!to.width) return;
      var sx = from.width / to.width, sy = from.height / to.height;
      im.animate([{ transform: 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px) scale(' + sx + ',' + sy + ')', opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    function open(i, srcEl) {
      idx = i; opener = srcEl;
      var it = items[i], thumb = $('img', it);
      var from = thumb ? thumb.getBoundingClientRect() : null;
      im.src = thumb ? thumb.currentSrc || thumb.src : '';
      im.alt = thumb ? thumb.alt : '';
      cap.textContent = it.dataset.caption || '';
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
      lockScroll(true);
      var big = it.dataset.lightbox;
      var go = function () { rectAnim(from); var pre = new Image(); pre.onload = function () { if (idx === i) im.src = big; }; pre.src = big; };
      if (im.complete && im.naturalWidth) requestAnimationFrame(go); else im.onload = function () { im.onload = null; go(); };
      setTimeout(function () { $('.lb-close', lb).focus({ preventScroll: true }); }, 50);
    }
    function close() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); lockScroll(false); if (opener) opener.focus({ preventScroll: true }); }
    function step(n) { idx = (idx + n + items.length) % items.length; var t = $('img', items[idx]); im.src = items[idx].dataset.lightbox; im.alt = t ? t.alt : ''; cap.textContent = items[idx].dataset.caption || ''; if (ANIM && im.animate) im.animate([{ opacity: 0, transform: 'translateX(' + (n * 40) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' }); }
    items.forEach(function (it, i) { it.addEventListener('click', function () { open(i, it); }); });
    lb.addEventListener('click', function (e) {
      if (e.target.closest('.lb-close') || e.target.classList.contains('lb-bg')) close();
      if (e.target.closest('.lb-prev')) step(-1);
      if (e.target.closest('.lb-next')) step(1);
    });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* Marquee: infinite, speeds up with scroll velocity */
  function setupMarquee() {
    $$('.marquee').forEach(function (mq) {
      var track = $('.marquee-track', mq);
      if (!track || REDUCE) return;
      var g = $('.marquee-group', track);
      track.appendChild(g.cloneNode(true)).setAttribute('aria-hidden', 'true');
      var dir = mq.classList.contains('alt') ? 1 : -1, x = dir > 0 ? -g.offsetWidth : 0, last = performance.now(), vis = true, boost = 0, lastY = window.pageYOffset;
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(mq);
      window.addEventListener('scroll', function () { var y = window.pageYOffset; boost = Math.min(900, boost + Math.abs(y - lastY) * 4); lastY = y; }, { passive: true });
      (function loop(t) {
        var dt = Math.min(64, t - last) / 1000; last = t;
        if (vis) {
          var w = g.offsetWidth;
          x += dir * (55 + boost) * dt;
          if (dir < 0 && x <= -w) x += w;
          if (dir > 0 && x >= 0) x -= w;
          track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
        }
        boost *= .93;
        requestAnimationFrame(loop);
      })(last);
    });
  }

  /* About timeline: line draws with scroll, milestones pop in */
  function setupTimeline() {
    var tl = $('.timeline');
    if (!tl) return;
    var fill = $('.tl-line .fill', tl), items = $$('.tl-item', tl);
    if (!ANIM) { items.forEach(function (i) { i.classList.add('in'); }); return; }
    var ticking = false;
    function upd() {
      ticking = false;
      var r = tl.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, (vh * .7 - r.top) / r.height));
      fill.style.transform = 'scaleY(' + p.toFixed(3) + ')';
      var lineY = r.top + p * r.height;
      items.forEach(function (it) { var dot = $('.tl-dot', it).getBoundingClientRect(); if (dot.top <= lineY + 4) it.classList.add('in'); });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }

  /* GSAP-powered: pinned "New Building" + horizontal category scroll (desktop only) */
  function setupGSAP() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    if (!gsap || !ST || !DESKTOP || !ANIM) return false;
    gsap.registerPlugin(ST);
    var nb = $('.nb');
    if (nb && window.innerWidth >= 900) {
      var content = $('.nb-content', nb);
      content.classList.remove('reveal');
      $('.nb-img img', nb).style.transition = 'opacity .6s ease';
      var tl = gsap.timeline({ scrollTrigger: { trigger: nb, start: 'top top', end: '+=110%', scrub: .8, pin: true, anticipatePin: 1 } });
      tl.fromTo($('.nb-img', nb), { clipPath: 'inset(18% 30% 18% 30% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 1 })
        .fromTo($('.nb-img img', nb), { scale: 1.35 }, { scale: 1, ease: 'none', duration: 1 }, 0)
        .fromTo(content.children, { x: -90, opacity: 0 }, { x: 0, opacity: 1, stagger: .08, duration: .45, ease: 'power2.out' }, .45);
    }
    var cats = $('.cats'), track = $('.cats-track');
    if (cats && track && window.innerWidth >= 900) {
      html.classList.add('hscroll');
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      gsap.to(track, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: cats, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 } });
    }
    window.addEventListener('load', function () { ST.refresh(); });
    setTimeout(function () { ST.refresh(); }, 1500);
    return true;
  }

  /* Lenis smooth scrolling (desktop only) */
  function setupLenis() {
    if (!window.Lenis || !DESKTOP || REDUCE) return;
    try {
      lenis = new window.Lenis({ lerp: .1, smoothWheel: true });
      if (window.gsap && window.ScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
      }
      if (lockCount > 0) lenis.stop();
    } catch (e) { lenis = null; }
  }

  /* Global UI wiring */
  function wireGlobal() {
    liveRegion = $('#live-region');
    document.addEventListener('click', function (e) {
      onAddClick(e);
      if (e.target.closest('[data-open-cart]')) { e.preventDefault(); openDrawer(); }
      if (e.target.closest('[data-success-close]')) hideSuccess();
      if (e.target.closest('[data-success-clear]')) { Cart.clear(); hideSuccess(); closeDrawer(); }
      if (e.target.closest('[data-success-reset]')) { var f = $('#booking-form'); if (f) { f.reset(); $$('.field', f).forEach(clearField); } hideSuccess(); }
      if (e.target.closest('#success .modal-bg')) hideSuccess();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if ($('#success.open')) return hideSuccess();
      if (modal && modal.classList.contains('open')) return closeModal();
      if (drawer && drawer.classList.contains('open')) return closeDrawer();
    });
    window.addEventListener('storage', function (e) { if (e.key === CONFIG.storageKey) { Cart.load(); refreshCartUI(false); } });
    window.addEventListener('resize', function () { body.classList.toggle('has-mcart', Cart.count() > 0 && window.innerWidth <= 900 && !(drawer && drawer.classList.contains('open'))); });
    setInterval(function () { updateOpenBadges(); updateTimed(); }, 30000);
    var y = $('#year'); if (y) y.textContent = pkNow().y;
  }

  /* =====================================================
     BOOT — core first (cart works immediately),
     enhancements once GSAP/Lenis (deferred) have run.
     ===================================================== */
  function core() {
    window.__cbReady = true;
    Cart.load();
    buildModal();
    buildDrawer();
    renderSignature();
    renderLunchPreview();
    renderMenu();
    renderDeals();
    setupBooking();
    wireGlobal();
    refreshCartUI(false);
    updateOpenBadges();
    updateTimed();
    splitTitles();
    setupReveal();
    setupImages();
    setupHero();
    setupScrollUI();
    setupMobileMenu();
    setupPageTransitions();
    setupLiquid();
    setupFab();
    setupLightbox();
    setupMarquee();
    setupTimeline();
    // if arriving with a hash (e.g. menu.html#burgers), jump to it
    var h = location.hash.slice(1);
    if (h && $('.menu-section#' + CSS.escape(h))) setTimeout(function () { scrollToId(h, true); }, 60);
  }
  function enhance() {
    setupLenis();
    setupGSAP();
    setupDesktopFX();
  }

  core();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance);
  else enhance();

  // expose a tiny API for testing in the console
  window.CafeBlue = { cart: Cart, isOpenAt: isOpenAt, dealAt: dealAt, pkNow: pkNow, menu: MENU, deals: DEALS };
})();
