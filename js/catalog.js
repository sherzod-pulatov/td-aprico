(function () {
  'use strict';

  var PRODUCTS = [];

  var CAT_META = {
    'Орехи': { color: '#2A5C28', en: 'Nuts', bg: '#EFF7EE' },
    'Сухофрукты': { color: '#C41230', en: 'Dried fruits', bg: '#FFF3F5' },
    'Цукаты': { color: '#D4A820', en: 'Candied fruits', bg: '#FFF8DF' },
    'Фруктово-ореховые смеси': { color: '#A71C2B', en: 'Fruit & nut mixes', bg: '#FDF0F2' },
  };

  var CATEGORIES = ['Орехи', 'Сухофрукты', 'Цукаты', 'Фруктово-ореховые смеси'];

  var infoBar = document.getElementById('catalog-info-bar');
  var grid = document.getElementById('catalog-grid');
  var countLabel = document.getElementById('catalog-count');
  var tileElements = document.querySelectorAll('.cat-tile[data-cat]');

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function updateActiveTiles(active) {
    tileElements.forEach(function (tile) {
      var cat = tile.getAttribute('data-cat');
      if (!active) {
        tile.style.opacity = '1';
        tile.style.outline = 'none';
      } else {
        var isActive = cat === active;
        tile.style.opacity = isActive ? '1' : '0.45';
        tile.style.outline = isActive ? '2px solid ' + CAT_META[cat].color : 'none';
        tile.style.outlineOffset = '-2px';
      }
    });
  }

  function productCard(p) {
    return (
      '<div class="product-card">' +
        '<div class="product-img relative h-48 w-full flex items-center justify-center overflow-hidden" style="background-color: #ffffff !important;">' +
          '<img src="' + p.img + '" alt="' + escapeHtml(p.name) + '" style="object-fit: contain !important; max-height: 75% !important; max-width: 75% !important; width: auto !important; height: auto !important;" class="transition-transform duration-300 hover:scale-105" loading="lazy">' +
          '<span class="absolute bottom-4 left-4 px-3 py-1 text-xs tracking-widest uppercase" style="background:' + p.sectorColor + ';color:#fff;font-size:9px;letter-spacing:0.14em">' + escapeHtml(p.category) + '</span>' +
        '</div>' +
        '<div class="p-6">' +
          '<div class="flex items-start justify-between gap-2 mb-2">' +
            '<h2 class="font-display text-xl leading-tight" style="color:var(--foreground);font-weight:400">' + escapeHtml(p.name) + '</h2>' +
            '<span class="text-xs mt-1 flex-shrink-0 font-display" style="color:var(--muted-foreground);font-style:italic">' + escapeHtml(p.origin) + '</span>' +
          '</div>' +
          '<p class="text-sm leading-relaxed mb-4" style="color:var(--muted-foreground);font-weight:300">' + escapeHtml(p.description) + '</p>' +
          '<div class="flex flex-wrap gap-1.5 mb-4 pt-3" style="border-top:1px solid var(--border)">' +
            p.tags.map(function (t) {
              return '<span class="px-2 py-0.5 text-xs" style="border:1px solid var(--border);color:var(--muted-foreground);font-size:10px;background:var(--muted)">' + escapeHtml(t) + '</span>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="product-bar" style="background:' + p.sectorColor + '"></div>' +
      '</div>'
    );
  }

  function categoryFromQuery() {
    var raw = new URLSearchParams(window.location.search).get('cat');
    if (!raw) return null;
    var decoded = decodeURIComponent(raw).trim();
    return CATEGORIES.indexOf(decoded) !== -1 ? decoded : null;
  }

  function render(activeFilter) {
    var active = activeFilter && CAT_META[activeFilter] ? activeFilter : null;
    
    // Clone array to avoid mutating original order
    var filtered = active 
      ? PRODUCTS.filter(function (p) { return p.category === active; }) 
      : PRODUCTS.slice();

    // Sort alphabetically by product name (Russian locale)
    filtered.sort(function (a, b) {
      return a.name.localeCompare(b.name, 'ru');
    });

    updateActiveTiles(active);
    grid.innerHTML = filtered.map(productCard).join('');
    countLabel.textContent = 'Показано ' + filtered.length + ' из ' + PRODUCTS.length + ' позиций · По оптовым заказам и консультациям обращайтесь через форму контактов.';
  }

  function loadCatalogData() {
    PRODUCTS = window.PRODUCTS_DATA;
    render(categoryFromQuery());
  }

  function initTileListeners() {
    tileElements.forEach(function (tile) {
      tile.addEventListener('click', function (e) {
        e.preventDefault();
        var category = tile.getAttribute('data-cat');
        var currentActive = categoryFromQuery();

        var nextCategory = (currentActive === category) ? null : category;

        render(nextCategory);

        var url = new URL(window.location.href);
        if (nextCategory) {
          url.searchParams.set('cat', nextCategory);
        } else {
          url.searchParams.delete('cat');
        }
        history.pushState({ cat: nextCategory }, '', url);

        window.scrollTo({
          behavior: 'smooth'
        });
      });
    });
  }

  function initCatalog() {
    initTileListeners();
    loadCatalogData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCatalog);
  } else {
    initCatalog();
  }

  window.addEventListener('popstate', function () {
    render(categoryFromQuery());
  });

  window.Catalog = { render: render, categoryMeta: CAT_META, categories: CATEGORIES };
})();