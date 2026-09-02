document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initSlidingNav();
  initMobileMenu();
  initDownloadDropdown();
});

function renderHeader() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  const headerHTML = `
    <!-- MAIN HEADER (3-Column Grid for exact center alignment) -->
    <header class="fixed top-0 left-0 right-0 z-40 grid grid-cols-2 md:grid-cols-3 items-center px-6 md:px-12 backdrop-blur-md transition-all duration-300" style="height:76px; background: rgba(255, 253, 244, 0.92); border-bottom: 1px solid var(--border);">
      
      <!-- COLUMN 1 (LEFT): LOGO -->
      <div class="flex items-center justify-start">
        <a href="index.html" class="flex items-center gap-3 transition-opacity hover:opacity-80" aria-label="Априко Лайн">
          <img src="images/logo.png" alt="Априко Лайн" style="width:118px;height:40px;object-fit:contain;display:block;filter:drop-shadow(0 4px 8px rgba(42,92,40,0.12))">
        </a>
      </div>

      <!-- COLUMN 2 (CENTER): NAVIGATION WITH SLIDING PILL EFFECT -->
      <div class="hidden md:flex items-center justify-center">
        <nav id="main-nav" class="flex items-center relative p-1 rounded-full" style="background:var(--muted); border:1px solid var(--border);">
          <!-- Animated Active Indicator Pill -->
          <div id="nav-pill" class="absolute top-1 bottom-1 rounded-full pointer-events-none" style="background:#FFFFFF; box-shadow:0 4px 12px rgba(42,92,40,0.12); transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);"></div>

          <a href="index.html" class="nav-item ${currentPath === 'index.html' ? 'is-active' : ''}">Главная</a>
          <a href="catalog.html" class="nav-item ${currentPath === 'catalog.html' ? 'is-active' : ''}">Каталог</a>
          <a href="about.html" class="nav-item ${currentPath === 'about.html' ? 'is-active' : ''}">О компании</a>
          <a href="contact.html" class="nav-item ${currentPath === 'contact.html' ? 'is-active' : ''}">Контакты</a>
        </nav>
      </div>

      <!-- COLUMN 3 (RIGHT): ACTIONS & BURGER BUTTON -->
      <div class="flex items-center justify-end gap-2 md:gap-3">
        
        <!-- Search Button -->
        <button id="search-btn" class="icon-btn" title="Поиск" aria-label="Поиск">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </button>

        <!-- DOWNLOAD BUTTON & POPOVER WRAPPER -->
        <div class="relative" id="download-wrapper">
          <button id="download-btn" class="icon-btn" title="Скачать документы" aria-label="Скачать документы" aria-expanded="false" aria-controls="download-dropdown">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
          </button>

          <!-- FLOATING DROPDOWN BOX (Under the download icon) -->
          <div id="download-dropdown" class="absolute right-0 top-full mt-3 w-80 rounded-2xl p-4 opacity-0 pointer-events-none transform translate-y-2 transition-all duration-200 ease-out z-50" style="background:#FFFFFF; border: 1px solid var(--border); box-shadow: 0 20px 40px rgba(42,92,40,0.16);">
            
            <div class="flex items-center justify-between pb-3 mb-2" style="border-bottom: 1px solid var(--border);">
              <span class="text-xs uppercase tracking-wider font-semibold" style="color:var(--secondary)">Файлы для скачивания</span>
              <span id="docs-count-badge" class="text-[10px] px-2 py-0.5 rounded-full font-bold" style="background:var(--muted); color:var(--primary)">0</span>
            </div>

            <!-- DYNAMIC FILE LIST -->
            <div id="download-files-list" class="flex flex-col gap-1.5 max-h-64 overflow-y-auto pr-1">
              <!-- Rendered dynamically by initDownloadDropdown() -->
            </div>
          </div>
        </div>

        <!-- Email Contact Button -->
        <a href="mailto:info@apricoline.ru" class="icon-btn" title="Написать нам" aria-label="Написать нам">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
        </a>

        <!-- Mobile Burger Trigger -->
        <button id="menu-toggle" class="md:hidden flex flex-col justify-center items-center gap-1.5 p-2 ml-1 rounded-lg" style="color:var(--secondary)" aria-label="Открыть меню">
          <span class="w-6 h-0.5 rounded-full transition-all" style="background:var(--secondary)"></span>
          <span class="w-6 h-0.5 rounded-full transition-all" style="background:var(--secondary)"></span>
          <span class="w-6 h-0.5 rounded-full transition-all" style="background:var(--secondary)"></span>
        </button>
      </div>
    </header>

    <!-- MOBILE MENU BACKDROP -->
    <div id="mobile-menu-backdrop" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 hidden opacity-0 transition-opacity duration-300"></div>

    <!-- MOBILE MENU RIGHT DRAWER -->
    <aside id="mobile-menu" class="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] z-50 transform translate-x-full transition-transform duration-300 ease-in-out flex flex-col justify-between p-6 shadow-2xl md:hidden" style="background:var(--background); border-left: 1px solid var(--border);">
      <div>
        <div class="flex items-center justify-between pb-6 mb-6" style="border-bottom: 1px solid var(--border);">
          <span class="font-display text-lg font-semibold" style="color:var(--secondary)">Меню</span>
          <button id="menu-close" class="p-2 rounded-full hover:bg-[var(--muted)]" style="color:var(--secondary)" aria-label="Закрыть меню">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <nav class="flex flex-col gap-2">
          <a href="index.html" class="mobile-nav-link ${currentPath === 'index.html' ? 'is-active' : ''}">
            <span class="mobile-nav-icon">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
            </span>
            <span>Главная</span>
          </a>

          <a href="catalog.html" class="mobile-nav-link ${currentPath === 'catalog.html' ? 'is-active' : ''}">
            <span class="mobile-nav-icon">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
            </span>
            <span>Каталог</span>
          </a>

          <a href="about.html" class="mobile-nav-link ${currentPath === 'about.html' ? 'is-active' : ''}">
            <span class="mobile-nav-icon">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0h4m-4 0H9m4 0h2"/></svg>
            </span>
            <span>О компании</span>
          </a>

          <a href="contact.html" class="mobile-nav-link ${currentPath === 'contact.html' ? 'is-active' : ''}">
            <span class="mobile-nav-icon">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1.01 1.01 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            </span>
            <span>Контакты</span>
          </a>
        </nav>
      </div>

      <div class="pt-6 border-t border-[var(--border)] flex flex-col gap-3">
        <a href="catalog.pdf" download class="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-semibold" style="background:var(--primary); color:#FFFFFF;">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
          Скачать каталог PDF
        </a>
        <p class="text-xs text-center mt-2" style="color:var(--muted-foreground)">© 2026 Априко Лайн</p>
      </div>
    </aside>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
}

function renderFooter() {
  const footerHTML = `
    <footer style="background:var(--secondary)">
      <div style="height:4px;background:var(--accent)"></div>
      <div class="px-5 md:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p class="font-display text-2xl" style="color:#FFFFFF;font-weight:300;font-style:italic">Априко Лайн</p>
          <p class="text-xs mt-2" style="color:rgba(255,255,255,0.55);letter-spacing:0.08em">Сухофрукты и орехи высшего качества</p>
          <div class="mt-4 w-8 h-px" style="background:var(--primary)"></div>
        </div>
        <div class="flex flex-col gap-2">
          <p class="text-xs mb-2" style="color:rgba(255,255,255,0.4);letter-spacing:0.18em;text-transform:uppercase">Навигация</p>
          <a href="index.html" class="text-xs text-left transition-opacity hover:opacity-60" style="color:rgba(255,255,255,0.75);letter-spacing:0.06em">Главная</a>
          <a href="catalog.html" class="text-xs text-left transition-opacity hover:opacity-60" style="color:rgba(255,255,255,0.75);letter-spacing:0.06em">Каталог</a>
          <a href="about.html" class="text-xs text-left transition-opacity hover:opacity-60" style="color:rgba(255,255,255,0.75);letter-spacing:0.06em">О компании</a>
          <a href="contact.html" class="text-xs text-left transition-opacity hover:opacity-60" style="color:rgba(255,255,255,0.75);letter-spacing:0.06em">Контакты</a>
        </div>
        <div>
          <p class="text-xs mb-2" style="color:rgba(255,255,255,0.4);letter-spacing:0.18em;text-transform:uppercase">Контакты</p>
          <p class="text-sm" style="color:rgba(255,255,255,0.8)">Поставки и консультации по ассортименту</p>
          <p class="text-xs mt-6" style="color:rgba(255,255,255,0.3)">© 2026 Априко Лайн.</p>
        </div>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML("beforeend", footerHTML);
}

function movePillTo(element) {
  const pill = document.getElementById("nav-pill");
  if (!element || !pill) return;
  pill.style.opacity = "1";
  pill.style.left = `${element.offsetLeft}px`;
  pill.style.width = `${element.offsetWidth}px`;
}

function initSlidingNav() {
  const nav = document.getElementById("main-nav");
  if (!nav) return;

  const items = nav.querySelectorAll(".nav-item");
  const activeItem = nav.querySelector(".nav-item.is-active") || items[0];

  requestAnimationFrame(() => movePillTo(activeItem));

  items.forEach((item) => {
    item.addEventListener("mouseenter", () => movePillTo(item));
  });

  nav.addEventListener("mouseleave", () => {
    const currentActive = nav.querySelector(".nav-item.is-active") || items[0];
    movePillTo(currentActive);
  });

  window.addEventListener("resize", () => {
    const currentActive = nav.querySelector(".nav-item.is-active") || items[0];
    movePillTo(currentActive);
  });
}

// Function called by router.js on every route change
window.updateNavActiveState = function (targetPath) {
  const path = getCleanPath(targetPath);

  const navItems = document.querySelectorAll(".nav-item");
  let activeElement = null;

  navItems.forEach((item) => {
    const isMatch = item.getAttribute("data-path") === path;
    item.classList.toggle("is-active", isMatch);
    if (isMatch) activeElement = item;
  });

  if (activeElement) movePillTo(activeElement);

  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  mobileLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("data-path") === path);
  });
};

function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const closeBtn = document.getElementById("menu-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const backdrop = document.getElementById("mobile-menu-backdrop");

  if (!toggleBtn || !mobileMenu || !backdrop) return;

  function openMenu() {
    backdrop.classList.remove("hidden");
    requestAnimationFrame(() => backdrop.classList.add("opacity-100"));
    mobileMenu.classList.remove("translate-x-full");
    document.body.style.overflow = "hidden";
  }

  window.closeMobileMenu = function () {
    mobileMenu.classList.add("translate-x-full");
    backdrop.classList.remove("opacity-100");
    setTimeout(() => {
      backdrop.classList.add("hidden");
      document.body.style.overflow = "";
    }, 300);
  };

  toggleBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", window.closeMobileMenu);
  backdrop.addEventListener("click", window.closeMobileMenu);
}

function initDownloadDropdown() {
  const btn = document.getElementById("download-btn");
  const dropdown = document.getElementById("download-dropdown");
  const wrapper = document.getElementById("download-wrapper");
  const listContainer = document.getElementById("download-files-list");
  const countBadge = document.getElementById("docs-count-badge");

  if (!btn || !dropdown || !listContainer) return;

  const files = window.DOCS_LIST || [];
  if (countBadge) countBadge.textContent = files.length;

  // Render file links dynamically
  if (files.length === 0) {
    listContainer.innerHTML = `<p class="text-xs text-center py-4" style="color:var(--muted-foreground)">Нет доступных файлов</p>`;
  } else {
    listContainer.innerHTML = files.map(file => `
      <a href="./docs/${file.filename}" download class="flex items-center justify-between p-2.5 rounded-xl transition-all hover:bg-[var(--muted)] group" style="border: 1px solid transparent;">
        <div class="flex items-center gap-3 overflow-hidden">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style="background:rgba(196,18,48,0.08); color:var(--primary);">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V7.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 1H7a2 2 0 00-2 2v16a2 2 0 002 2z"/></svg>
          </div>
          <div class="flex flex-col truncate">
            <span class="text-xs font-medium truncate group-hover:text-[var(--primary)] transition-colors" style="color:var(--foreground);">${file.title}</span>
            <span class="text-[10px]" style="color:var(--muted-foreground);">${file.size || ''}</span>
          </div>
        </div>
        <div class="p-1.5 rounded-lg opacity-60 group-hover:opacity-100 group-hover:bg-[var(--primary)] group-hover:text-white transition-all ml-2 flex-shrink-0" style="color:var(--secondary)">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
        </div>
      </a>
    `).join('');
  }

  function openDropdown() {
    dropdown.classList.remove("opacity-0", "pointer-events-none", "translate-y-2");
    dropdown.classList.add("opacity-100", "pointer-events-auto", "translate-y-0");
    btn.setAttribute("aria-expanded", "true");
  }

  function closeDropdown() {
    dropdown.classList.remove("opacity-100", "pointer-events-auto", "translate-y-0");
    dropdown.classList.add("opacity-0", "pointer-events-none", "translate-y-2");
    btn.setAttribute("aria-expanded", "false");
  }

  function toggleDropdown(e) {
    e.stopPropagation();
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeDropdown();
    } else {
      openDropdown();
    }
  }

  btn.addEventListener("click", toggleDropdown);

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) {
      closeDropdown();
    }
  });
}