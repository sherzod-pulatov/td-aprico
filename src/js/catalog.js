// ---------------------------------------------------------------------------
// Aprico Line — catalog data + rendering
// Edit the PRODUCTS array to add/remove/update items; the grid, filter
// buttons and counts all derive from this one source of truth.
// ---------------------------------------------------------------------------

(function () {
  'use strict';

  var PRODUCTS = [
    { num: '01', name: 'Миндаль сырой', category: 'Орехи', origin: 'Калифорния, США', weight: '250г · 500г · 2кг', description: 'Необжаренный целый миндаль категории Extra. Высокое содержание витамина E и магния.', img: 'https://images.unsplash.com/photo-1595412017587-b7f3117dff54?w=560&h=380&fit=crop&auto=format', tags: ['Сырой', 'Extra', 'Высокобелковый'], sectorColor: '#2A5C28' },
    { num: '02', name: 'Кешью W180', category: 'Орехи', origin: 'Вьетнам', weight: '250г · 500г · 1кг', description: 'Крупные целые орехи кешью первого класса. Маслянистый вкус, хрустящая текстура.', img: 'https://images.unsplash.com/photo-1633677491262-0a51b9851f46?w=560&h=380&fit=crop&auto=format', tags: ['W180', 'Первый класс', 'Вьетнам'], sectorColor: '#2A5C28' },
    { num: '03', name: 'Курага отборная', category: 'Сухофрукты', origin: 'Узбекистан', weight: '500г · 1кг · 5кг', description: 'Крупная мягкая курага без косточки. Высушена естественным способом, без сульфатов. Насыщенный абрикосовый вкус.', img: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=560&h=380&fit=crop&auto=format', tags: ['Без сульфатов', 'Натуральная', 'Узбекистан'], sectorColor: '#C41230' },
    { num: '04', name: 'Чернослив без косточки', category: 'Сухофрукты', origin: 'Аргентина', weight: '500г · 1кг · 5кг', description: 'Сочная вяленая слива, мягкая и нежная. Богата клетчаткой и антиоксидантами.', img: 'https://images.unsplash.com/photo-1648288718348-4b6d53755716?w=560&h=380&fit=crop&auto=format', tags: ['Без косточки', 'Премиум', 'Аргентина'], sectorColor: '#C41230' },
    { num: '05', name: 'Изюм золотой', category: 'Сухофрукты', origin: 'Турция', weight: '250г · 500г · 2кг', description: 'Кишмишный виноград без косточки, высушенный в тени. Мягкий, нежный, золотистый.', img: 'https://images.unsplash.com/photo-1679949499517-1ce03d17f20b?w=560&h=380&fit=crop&auto=format', tags: ['Без косточки', 'Теневая сушка', 'Турция'], sectorColor: '#C41230' },
    { num: '06', name: 'Цукаты из апельсина', category: 'Цукаты', origin: 'Испания', weight: '250г · 500г · 1кг', description: 'Сочные цитрусовые цукаты с ярким вкусом и естественной сладостью.', img: 'https://images.unsplash.com/photo-1663505305206-3b813471a568?w=560&h=380&fit=crop&auto=format', tags: ['Апельсин', 'Премиум', 'Испания'], sectorColor: '#D4A820' },
    { num: '07', name: 'Цукаты из дыни', category: 'Цукаты', origin: 'Турция', weight: '250г · 500г', description: 'Нежные дынные цукаты с мягкой текстурой и насыщенным ароматом.', img: 'https://images.unsplash.com/photo-1524593313283-1e092f06b2f0?w=560&h=380&fit=crop&auto=format', tags: ['Дыня', 'Сладкий', 'Турция'], sectorColor: '#D4A820' },
    { num: '08', name: 'Фруктово-ореховая смесь "Классик"', category: 'Фруктово-ореховые смеси', origin: 'Россия', weight: '500г · 1кг · 5кг', description: 'Сбалансированное ассорти из орехов, сухофруктов и цукатов для перекуса и подарочных наборов.', img: 'https://images.unsplash.com/photo-1663505305791-87f2248df4ae?w=560&h=380&fit=crop&auto=format', tags: ['Ассорти', 'Подарочный набор', 'Россия'], sectorColor: '#A71C2B' },
  ];

  var CAT_META = {
    'Орехи': { color: '#2A5C28', en: 'Nuts', bg: '#EFF7EE' },
    'Сухофрукты': { color: '#C41230', en: 'Dried fruits', bg: '#FFF3F5' },
    'Цукаты': { color: '#D4A820', en: 'Candied fruits', bg: '#FFF8DF' },
    'Фруктово-ореховые смеси': { color: '#A71C2B', en: 'Fruit & nut mixes', bg: '#FDF0F2' },
  };

  var CATEGORIES = ['Орехи', 'Сухофрукты', 'Цукаты', 'Фруктово-ореховые смеси'];

  var filterBar = document.getElementById('catalog-filters');
  var infoBar = document.getElementById('catalog-info-bar');
  var grid = document.getElementById('catalog-grid');
  var countLabel = document.getElementById('catalog-count');

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderFilters(active) {
    filterBar.innerHTML = CATEGORIES.map(function (c) {
      var meta = CAT_META[c];
      var count = PRODUCTS.filter(function (p) { return p.category === c; }).length;
      var isActive = c === active;
      var style = isActive
        ? 'background:' + meta.color + ';border-color:' + meta.color + ';'
        : '';
      return (
        '<button type="button" class="filter-btn' + (isActive ? ' is-active' : '') + '" style="' + style + '" data-filter-btn="' + escapeHtml(c) + '">' +
          '<span class="text-[10px] tracking-[0.18em] uppercase" style="letter-spacing:0.18em">' + escapeHtml(c) + '</span>' +
          '<span class="filter-count">' + count + '</span>' +
        '</button>'
      );
    }).join('');

    Array.prototype.slice.call(filterBar.querySelectorAll('[data-filter-btn]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var category = btn.getAttribute('data-filter-btn');
        render(category);
        window.scrollTo({ top: filterBar.getBoundingClientRect().top + window.scrollY - 24, behavior: 'smooth' });
        var url = new URL(window.location.href);
        url.searchParams.set('cat', category);
        history.pushState({ cat: category }, '', url);
      });
    });
  }

  function renderInfoBar(active) {
    var meta = CAT_META[active];
    infoBar.style.background = meta.bg;
    infoBar.style.borderLeft = '4px solid ' + meta.color;
    infoBar.innerHTML =
      '<span class="font-display text-lg" style="color:' + meta.color + ';font-weight:400">' + escapeHtml(active) + '</span>' +
      '<span class="text-xs font-display" style="color:' + meta.color + ';opacity:0.6;font-style:italic">' + escapeHtml(meta.en) + '</span>';
  }

  function productCard(p) {
    return (
      '<div class="product-card">' +
        '<div class="product-img">' +
          '<img src="' + p.img + '" alt="' + escapeHtml(p.name) + '" loading="lazy">' +
          '<span class="absolute top-4 right-4 font-display text-4xl" style="color:rgba(0,0,0,0.12);font-weight:300">' + p.num + '</span>' +
          '<span class="absolute bottom-4 left-4 px-3 py-1 text-xs tracking-widest uppercase" style="background:' + p.sectorColor + ';color:#fff;font-size:9px;letter-spacing:0.14em">' + escapeHtml(p.category) + '</span>' +
        '</div>' +
        '<div class="p-6">' +
          '<div class="flex items-start justify-between gap-2 mb-2">' +
            '<h2 class="font-display text-xl leading-tight" style="color:var(--foreground);font-weight:400">' + escapeHtml(p.name) + '</h2>' +
            '<span class="text-xs mt-1 flex-shrink-0 font-display" style="color:var(--muted-foreground);font-style:italic">' + escapeHtml(p.origin) + '</span>' +
          '</div>' +
          '<p class="text-sm leading-relaxed mb-4" style="color:var(--muted-foreground);font-weight:300">' + escapeHtml(p.description) + '</p>' +
          '<div class="flex flex-wrap gap-1.5 mb-4">' +
            p.tags.map(function (t) {
              return '<span class="px-2 py-0.5 text-xs" style="border:1px solid var(--border);color:var(--muted-foreground);font-size:10px;background:var(--muted)">' + escapeHtml(t) + '</span>';
            }).join('') +
          '</div>' +
          '<p class="text-xs pt-3" style="color:var(--muted-foreground);border-top:1px solid var(--border);letter-spacing:0.06em">Фасовка: ' + escapeHtml(p.weight) + '</p>' +
        '</div>' +
        '<div class="product-bar" style="background:' + p.sectorColor + '"></div>' +
      '</div>'
    );
  }

  function render(activeFilter) {
    var active = activeFilter && CAT_META[activeFilter] ? activeFilter : 'Орехи';
    var filtered = PRODUCTS.filter(function (p) { return p.category === active; });

    renderFilters(active);
    renderInfoBar(active);
    grid.innerHTML = filtered.map(productCard).join('');
    countLabel.textContent = 'Показано ' + filtered.length + ' позиций · По оптовым заказам и консультациям обращайтесь через форму контактов.';
  }

  window.Catalog = { render: render, products: PRODUCTS, categoryMeta: CAT_META, categories: CATEGORIES };

  function categoryFromQuery() {
    var raw = new URLSearchParams(window.location.search).get('cat');
    return CATEGORIES.indexOf(raw) !== -1 ? raw : 'Орехи';
  }

  document.addEventListener('DOMContentLoaded', function () {
    render(categoryFromQuery());
  });

  window.addEventListener('popstate', function () {
    render(categoryFromQuery());
  });
})();
