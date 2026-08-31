import { useState } from 'react'
import apricoLogo from '../aprico logo.png'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import About from './pages/About'
import Contact from './pages/Contact'

export type Page = 'home' | 'catalog' | 'about' | 'contact'
export type CatalogKey =
  | 'Орехи'
  | 'Сухофрукты'
  | 'Цукаты'
  | 'Фруктово-ореховые смеси'
  | null

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [catalogFilter, setCatalogFilter] = useState<CatalogKey>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const nav = (p: Page, filter?: CatalogKey) => {
    setPage(p)
    setCatalogFilter(filter ?? null)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const navLinks: { ru: string; key: Page }[] = [
    { ru: 'Главная',   key: 'home' },
    { ru: 'Каталог',   key: 'catalog' },
    { ru: 'О компании',key: 'about' },
    { ru: 'Контакты',  key: 'contact' },
  ]

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      {/* Navigation — white bar with green left stripe */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-10"
        style={{
          height: '74px',
          background: 'transparent',
          borderBottom: 'none',
          boxShadow: 'none',
          backdropFilter: 'none',
        }}
      >

        <div className="flex items-center justify-start min-w-0 pl-2">
          <button
            onClick={() => nav('home')}
            className="flex items-center gap-3 transition-opacity hover:opacity-75"
            aria-label="Априко Лайн — на главную"
          >
            <img
              src={apricoLogo}
              alt="Априко Лайн"
              style={{
                width: '118px',
                height: '40px',
                objectFit: 'contain',
                display: 'block',
                filter: 'drop-shadow(0 6px 12px rgba(42,92,40,0.12))',
              }}
            />
          </button>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-2 px-2 py-1.5"
          style={{ border: 'none', background: 'transparent' }}>
          {navLinks.map((l) => {
            const isActive = page === l.key
            return (
              <button
                key={l.key}
                onClick={() => nav(l.key)}
                className="transition-all duration-200"
                style={{
                  padding: '12px 16px',
                  borderRadius: '999px',
                  fontSize: '12px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  fontWeight: isActive ? 700 : 500,
                  background: isActive ? 'var(--secondary)' : 'transparent',
                  color: isActive ? '#FFFFFF' : 'var(--muted-foreground)',
                  boxShadow: isActive ? '0 10px 18px rgba(42,92,40,0.18)' : 'none',
                }}
              >
                {l.ru}
              </button>
            )
          })}
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-px w-6 transition-all duration-200"
              style={{
                background: 'var(--secondary)',
                transform: menuOpen ? i === 0 ? 'rotate(45deg) translate(3px,3px)' : i === 2 ? 'rotate(-45deg) translate(3px,-3px)' : '' : '',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 md:hidden"
          style={{ background: 'var(--secondary)', paddingTop: '60px' }}
        >
          {navLinks.map((l) => (
            <button
              key={l.key}
              onClick={() => nav(l.key)}
              className="font-display text-4xl transition-opacity hover:opacity-70"
              style={{ color: page === l.key ? 'var(--accent)' : '#FFFFFF', fontStyle: 'italic' }}
            >
              {l.ru}
            </button>
          ))}
        </div>
      )}

      {/* Page content */}
      <main style={{ paddingTop: '60px' }}>
        {page === 'home'    && <Home onNavigate={(p, f) => nav(p, f)} />}
        {page === 'catalog' && <Catalog initialFilter={catalogFilter} />}
        {page === 'about'   && <About />}
        {page === 'contact' && <Contact />}
      </main>

      {/* Footer — deep green */}
      <footer style={{ background: 'var(--secondary)' }}>
        {/* Yellow accent top stripe */}
        <div style={{ height: '4px', background: 'var(--accent)' }} />

        <div className="px-5 md:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="font-display text-2xl" style={{ color: '#FFFFFF', fontWeight: 300, fontStyle: 'italic' }}>
              Априко Лайн
            </p>
            <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.55)', letterSpacing: '0.08em' }}>
              Сухофрукты и орехи высшего качества
            </p>
            <div className="mt-4 w-8 h-px" style={{ background: 'var(--primary)' }} />
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-xs mb-2" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
              Навигация
            </p>
            {navLinks.map((l) => (
              <button
                key={l.key}
                onClick={() => nav(l.key)}
                className="text-xs text-left transition-opacity hover:opacity-60"
                style={{ color: 'rgba(255,255,255,0.75)', letterSpacing: '0.06em' }}
              >
                {l.ru}
              </button>
            ))}
          </div>

          <div>
            <p className="text-xs mb-2" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
              Контакты
            </p>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Поставки и консультации по ассортименту
            </p>
            <p className="text-xs mt-6" style={{ color: 'rgba(255,255,255,0.3)' }}>
              © 2026 Априко Лайн.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
