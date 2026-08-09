/* Shuchi — shared front-end behaviour (no build step, plain JS) */

document.addEventListener('DOMContentLoaded', function () {
  initNavToggle();

  var page = document.body.getAttribute('data-page');
  if (page === 'shop') initShopPage();
  if (page === 'product') initProductPage();
  if (page === 'home') initFeaturedProducts();

  initForm('newsletter-form', 'newsletter-note', 'Thanks — you will get restock and offer updates by email.');
  initForm('contact-form', 'contact-note', "Thanks — we'll get back to you within two working days.");
});

function initNavToggle() {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

function initForm(formId, noteId, message) {
  var form = document.getElementById(formId);
  var note = document.getElementById(noteId);
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (note) {
      note.textContent = message;
      note.classList.add('show');
    }
    form.reset();
  });
}

function money(n) {
  return '₹' + n;
}

function productCardHTML(p) {
  var media = p.photo
    ? '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">'
    : '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">';
  return (
    '<article class="product-card">' +
    '<a class="thumb" href="product.html?id=' + p.id + '">' +
    '<span class="badge">' + p.badge + '</span>' +
    media +
    '</a>' +
    '<div class="body">' +
    '<div class="kicker">' + p.category + '</div>' +
    '<h4><a href="product.html?id=' + p.id + '">' + p.name + '</a></h4>' +
    '<div class="size">' + p.size + (p.fragrance ? ' &middot; ' + p.fragrance : '') + '</div>' +
    '<p style="font-size:13px;color:var(--text-muted);margin:6px 0 0">' + p.tagline + '</p>' +
    '<div class="foot"><a class="btn btn-secondary btn-sm" href="product.html?id=' + p.id + '">View details</a></div>' +
    '</div>' +
    '</article>'
  );
}

function initFeaturedProducts() {
  var mount = document.getElementById('featured-grid');
  if (!mount) return;
  var ids = ['dish-soap', 'floor-cleaner', 'toilet-cleaner', 'broom', 'mop-refill', 'spin-mop-bucket'];
  mount.innerHTML = ids.map(function (id) {
    return productCardHTML(shuchiFindProduct(id));
  }).join('');
}

function initShopPage() {
  var grid = document.getElementById('shop-grid');
  var filterList = document.getElementById('category-filters');
  var resultLabel = document.getElementById('result-label');
  var sortSelect = document.getElementById('sort-select');
  var noResults = document.getElementById('no-results');
  if (!grid) return;

  var params = new URLSearchParams(window.location.search);
  var state = { cat: params.get('cat') || 'all', sort: 'featured' };

  function buildFilters() {
    var all = [{ name: 'All products', key: 'all', count: SHUCHI_PRODUCTS.length }]
      .concat(SHUCHI_CATEGORIES.map(function (c) {
        return { name: c, key: c, count: shuchiCategoryCount(c) };
      }));
    filterList.innerHTML = all.map(function (c) {
      var active = state.cat === c.key ? ' active' : '';
      return '<button class="filter-btn' + active + '" data-key="' + c.key + '"><span>' + c.name + '</span><span class="count">' + c.count + '</span></button>';
    }).join('');
    Array.prototype.forEach.call(filterList.querySelectorAll('.filter-btn'), function (btn) {
      btn.addEventListener('click', function () {
        state.cat = btn.getAttribute('data-key');
        render();
      });
    });
  }

  function filtered() {
    var list = state.cat === 'all' ? SHUCHI_PRODUCTS.slice() : SHUCHI_PRODUCTS.filter(function (p) { return p.category === state.cat; });
    if (state.sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }

  function render() {
    buildFilters();
    var list = filtered();
    grid.innerHTML = list.map(productCardHTML).join('');
    resultLabel.textContent = list.length + (list.length === 1 ? ' product' : ' products');
    noResults.style.display = list.length === 0 ? 'block' : 'none';
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      render();
    });
  }

  render();
}

function initProductPage() {
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id') || SHUCHI_PRODUCTS[0].id;
  var p = shuchiFindProduct(id) || SHUCHI_PRODUCTS[0];

  document.title = p.name + ' — Shuchi Cleaning Supplies & Accessories';

  var media = document.getElementById('product-media');
  media.innerHTML = '<img src="' + p.img + '" alt="' + p.name + '">';

  document.getElementById('product-category').textContent = p.category;
  document.getElementById('product-name').textContent = p.name;
  document.getElementById('product-meta').textContent = p.size + (p.fragrance ? ' · Fragrance: ' + p.fragrance : '') + ' · SKU ' + p.id.toUpperCase();
  document.getElementById('product-tagline').textContent = p.tagline;
  document.getElementById('product-blurb').textContent = p.blurb;

  document.getElementById('product-bullets').innerHTML = p.bullets.map(function (b) {
    return '<span class="tag">' + b + '</span>';
  }).join('');

  document.getElementById('product-specs').innerHTML = p.specs.map(function (s) {
    return '<tr><th>' + s[0] + '</th><td>' + s[1] + '</td></tr>';
  }).join('');

  var related = SHUCHI_PRODUCTS.filter(function (x) { return x.id !== p.id && x.category === p.category; }).slice(0, 4);
  if (related.length < 4) {
    SHUCHI_PRODUCTS.forEach(function (x) {
      if (related.length < 4 && x.id !== p.id && related.indexOf(x) === -1) related.push(x);
    });
  }
  document.getElementById('related-grid').innerHTML = related.slice(0, 4).map(productCardHTML).join('');
}
