// ---------------------------------------------------------------------------
// Aprico Line — shared page behaviour (mobile menu + scroll reveal)
// Loaded on every page. No routing logic here — this is a real multi-page
// site, each .html file is its own page reachable via normal links.
// ---------------------------------------------------------------------------

(function () {
  'use strict';

  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var menuOpen = false;

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      menuOpen = !menuOpen;
      mobileMenu.classList.toggle('hidden', !menuOpen);
      menuToggle.setAttribute('aria-expanded', String(menuOpen));
    });

    // Close the menu if a link inside it is followed
    Array.prototype.slice.call(mobileMenu.querySelectorAll('a')).forEach(function (a) {
      a.addEventListener('click', function () {
        menuOpen = false;
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Scroll reveal: restrained — applied to a handful of section-level
  // wrappers (see .reveal in the markup), not to every card individually.
  var revealTargets = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealTargets.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in-view'); });
  }
})();
