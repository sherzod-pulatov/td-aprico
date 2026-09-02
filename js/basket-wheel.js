// ---------------------------------------------------------------------------
// Aprico Line — rotating basket wheel (home page only)
// Direct DOM/rAF port of the original React BasketWheel component.
// Renders into <div id="basket-wheel"></div>.
// ---------------------------------------------------------------------------

(function () {
  'use strict';

  var mount = document.getElementById('basket-wheel');
  if (!mount) return;

  var SPEED_DEG_PER_MS = 360 / 12000; // 12-second full rotation
  
  // Увеличен радиус и размер колеса на ~4-5 см
  var R = 180;
  var SIZE = 500;
  var VIEW_BOUND = R + 22; // 210

 var SECTIONS = [
  {
    key: 'Орехи',
    sub: 'Орехи',
    label: 'Орехи',
    textX: 90,
    textY: -90,
    startAngle: -90,
    fill: '#2A5C28',
    img: 'images/wheel_orexi.jpg'
  },
  {
    key: 'Сухофрукты',
    sub: 'Сухофрукты',
    label: 'Сухофрукты',
    textX: 90,
    textY: 90,
    startAngle: 0,
    fill: '#C41230',
    img: 'images/wheel_suxofrukti.jpg'
  },
  {
    key: 'Цукаты',
    sub: 'Цукаты',
    label: 'Цукаты',
    textX: -90,
    textY: 90,
    startAngle: 90,
    fill: '#D4A820',
    img: 'images/wheel_sukat.jpg'
  },
  {
    key: 'Фруктово-ореховые смеси',
    sub: 'Смеси',
    label: 'Смеси',
    textX: -90,
    textY: -90,
    startAngle: 180,
    fill: '#A71C2B',
    img: 'images/wheel_frukto-orex.jpg'
  }
];

  function sectorPath(startDeg, r) {
    var a1 = (startDeg * Math.PI) / 180;
    var a2 = ((startDeg + 90) * Math.PI) / 180;
    var x1 = r * Math.cos(a1), y1 = r * Math.sin(a1);
    var x2 = r * Math.cos(a2), y2 = r * Math.sin(a2);
    return 'M 0 0 L ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + y2 + ' Z';
  }

  var NS = 'http://www.w3.org/2000/svg';
  var XLINK_NS = 'http://www.w3.org/1999/xlink';

  function svgEl(tag, attrs) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }

  // ---- Build DOM ----
  var wrap = document.createElement('div');
  wrap.style.position = 'relative';
  wrap.style.width = SIZE + 'px';
  wrap.style.height = SIZE + 'px';

  var svg = svgEl('svg', {
    viewBox: -VIEW_BOUND + ' ' + -VIEW_BOUND + ' ' + (VIEW_BOUND * 2) + ' ' + (VIEW_BOUND * 2),
    width: SIZE, 
    height: SIZE,
    style: 'display:block;overflow:visible',
  });

  // Паттерны с фото для секций
  var defs = svgEl('defs', {});
  SECTIONS.forEach(function (s, idx) {
    var patternId = 'wheel-img-pattern-' + idx;
    var imgSize = R * 1;
    var offset = -imgSize / 2;
    var pattern = svgEl('pattern', {
      id: patternId,
      patternUnits: 'userSpaceOnUse',
      x: -R,
      y: -R,
      width: imgSize,
      height: imgSize
    });

    var img = document.createElementNS(NS, 'image');
    img.setAttributeNS(XLINK_NS, 'href', s.img);
    img.setAttribute('x', '0');
    img.setAttribute('y', '0');
    img.setAttribute('width', imgSize);
    img.setAttribute('height', imgSize);
    img.setAttribute('preserveAspectRatio', 'xMidYMid slice');

    pattern.appendChild(img);
    defs.appendChild(pattern);
  });
  svg.appendChild(defs);

  // Внешняя декоративная обводка
  svg.appendChild(svgEl('circle', { cx: 0, cy: 0, r: R + 9, fill: 'none', stroke: '#C4B48A', 'stroke-width': 2, opacity: 0.4 }));
  svg.appendChild(svgEl('circle', { cx: 0, cy: 0, r: R + 14, fill: 'none', stroke: '#C4B48A', 'stroke-width': 1, opacity: 0.2 }));
  svg.appendChild(svgEl('circle', { cx: 0, cy: 0, r: R + 14, fill: 'none', stroke: '#2A5C28', 'stroke-width': 1, opacity: 0.15, 'stroke-dasharray': '8 4' }));

  var basketGroup = svgEl('g', {});
  basketGroup.appendChild(svgEl('circle', { cx: 0, cy: 0, r: R + 6, fill: '#C41230', opacity: 0.12 }));

  var sectorPaths = [];
  SECTIONS.forEach(function (s, idx) {
    var path = svgEl('path', {
      d: sectorPath(s.startAngle, R),
      fill: 'url(#wheel-img-pattern-' + idx + ')',
      stroke: '#FFFDF5',
      'stroke-width': 2,
      opacity: 1
    });
    path.style.cursor = 'pointer';
    path.style.transition = 'opacity 0.15s';
    path.dataset.key = s.key;
    basketGroup.appendChild(path);
    sectorPaths.push(path);
  });

  // Разделительные линии
  basketGroup.appendChild(svgEl('line', { x1: 0, y1: -R, x2: 0, y2: R, stroke: '#FFFDF5', 'stroke-width': 2, opacity: 0.7, style: 'pointer-events:none' }));
  basketGroup.appendChild(svgEl('line', { x1: -R, y1: 0, x2: R, y2: 0, stroke: '#FFFDF5', 'stroke-width': 2, opacity: 0.7, style: 'pointer-events:none' }));

  // Центральная втулка
  basketGroup.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 32, fill: '#C8A048', opacity: 0.95, style: 'pointer-events:none' }));
  basketGroup.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 26, fill: 'none', stroke: '#FFFDF5', 'stroke-width': 1.5, opacity: 0.5, style: 'pointer-events:none' }));
  basketGroup.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 18, fill: '#D4A820', opacity: 0.9, style: 'pointer-events:none' }));

  // Подписи над секторами
  // var labelGroups = [];
  // SECTIONS.forEach(function (s) {
  //   var g = svgEl('g', { transform: 'translate(' + s.textX + ',' + s.textY + ')', style: 'pointer-events:none' });
    
  //   // Подложка под текст для лучшей читаемости поверх фото
  //   var bgCircle = svgEl('circle', { cx: 0, cy: 0, r: 34, fill: 'rgba(0, 0, 0, 0.4)' });
  //   g.appendChild(bgCircle);

  //   var text = svgEl('text', {
  //     'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': 13,
  //     'font-family': 'Fraunces, serif', 'font-style': 'italic', fill: '#FFFFFF',
  //     style: 'user-select:none;transition:font-size .15s',
  //   });
  //   text.textContent = s.label;
  //   g.appendChild(text);

  //   basketGroup.appendChild(g);
  //   labelGroups.push({ g: g, text: text, x: s.textX, y: s.textY });
  // });

  svg.appendChild(basketGroup);
  wrap.appendChild(svg);

  var tooltip = document.createElement('div');
  tooltip.className = 'wheel-tooltip';
  tooltip.style.display = 'none';
  wrap.appendChild(tooltip);

  // var hint = document.createElement('div');
  // hint.className = 'wheel-hint';
  // hint.textContent = 'Наведите';
  // wrap.appendChild(hint);

  mount.appendChild(wrap);

  // ---- Interaction ----
  var paused = false;

  function setHovered(key) {
    sectorPaths.forEach(function (p) {
      p.setAttribute('opacity', p.dataset.key === key ? 1 : 0.85);
    });
    if (key) {
      var section = SECTIONS.filter(function (s) { return s.key === key; })[0];
      tooltip.textContent = section.sub;
      tooltip.style.display = 'block';
    } else {
      tooltip.style.display = 'none';
    }
  }

  sectorPaths.forEach(function (p) {
    p.addEventListener('mouseenter', function () { setHovered(p.dataset.key); });
    p.addEventListener('mouseleave', function () { setHovered(null); });
    p.addEventListener('click', function () {
      window.location.href = 'catalog.html?cat=' + encodeURIComponent(p.dataset.key);
    });
  });

  wrap.addEventListener('mouseenter', function () { paused = true;});
  wrap.addEventListener('mouseleave', function () { paused = false; // hint.style.display = 'block'; setHovered(null);
  });

  // ---- rAF rotation loop ----
  var angle = 0;
  var lastTime;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function step(now) {
      if (!paused && !reduceMotion) {                                                                               
      if (lastTime !== undefined) {
       angle = (angle + (now - lastTime) * SPEED_DEG_PER_MS) % 360;
            }
            lastTime = now;

            if (basketGroup) {
              basketGroup.setAttribute('transform', 'rotate(' + angle + ')');
            }

            // labelGroups.forEach(function (l) {
            //   if (l && l.g) {
            //     l.g.setAttribute('transform', 'rotate(' + -angle + ') translate(' + l.x + ',' + l.y + ')');
            //   }
            // });
          } else {
            lastTime = undefined;
          }
          requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      })();