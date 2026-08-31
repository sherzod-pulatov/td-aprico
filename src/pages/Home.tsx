import { useState } from 'react'
import BasketWheel from '../components/BasketWheel'
import type { Page, CatalogKey } from '../App'

interface Props {
  onNavigate: (page: Page, filter?: CatalogKey) => void
}

const heroImg = 'https://images.unsplash.com/photo-1663505305791-87f2248df4ae?w=900&h=1100&fit=crop&auto=format'
const boxImg = 'https://images.unsplash.com/photo-1663505305206-3b813471a568?w=900&h=600&fit=crop&auto=format'

const CATEGORIES = [
  { key: 'Орехи' as CatalogKey, ru: 'Орехи', en: 'Nuts', desc: 'Миндаль, кешью, фундук и другие орехи высшего сорта.', img: 'https://images.unsplash.com/photo-1595412017587-b7f3117dff54?w=500&h=340&fit=crop&auto=format', color: '#2A5C28' },
  { key: 'Сухофрукты' as CatalogKey, ru: 'Сухофрукты', en: 'Dried fruits', desc: 'Курага, чернослив и изюм без лишних добавок и обработок.', img: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&h=340&fit=crop&auto=format', color: '#C41230' },
  { key: 'Цукаты' as CatalogKey, ru: 'Цукаты', en: 'Candied fruits', desc: 'Сладкие цукаты из фруктов для кондитерского и пищевого производства.', img: 'https://images.unsplash.com/photo-1648288718348-4b6d53755716?w=500&h=340&fit=crop&auto=format', color: '#D4A820' },
  { key: 'Фруктово-ореховые смеси' as CatalogKey, ru: 'Фруктово-ореховые смеси', en: 'Fruit & nut mixes', desc: 'Готовые ассорти для перекуса, питания и премиальной фасовки.', img: 'https://images.unsplash.com/photo-1679949499517-1ce03d17f20b?w=500&h=340&fit=crop&auto=format', color: '#A71C2B' },
]

export default function Home({ onNavigate }: Props) {
  const [hoveredCat, setHoveredCat] = useState<string | null>(null)

  return (
    <div>
      <section className="relative min-h-[92vh] grid grid-cols-1 md:grid-cols-[0.96fr_1.24fr]">
        <div className="flex flex-col justify-between px-6 md:px-12 py-16 md:py-20" style={{ background: 'var(--background)' }}>
          <div>
            <h1 className="font-display leading-none mt-2"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', fontWeight: 300, color: 'var(--foreground)' }}>
              Орехи, сухофрукты<br />
              <em style={{ color: 'var(--primary)', fontStyle: 'italic' }}>и цукаты</em>
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed"
              style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
              Торговый дом Априко Лайн продаёт оптом и в розницу весовые орехи, сухофрукты, цукаты и фруктово-ореховые смеси с контролем качества на каждом этапе.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-10">
            <button onClick={() => onNavigate('catalog')}
              className="px-8 py-3.5 text-xs tracking-widest uppercase transition-all duration-200 hover:opacity-90"
              style={{ background: 'var(--primary)', color: '#FFFFFF', letterSpacing: '0.15em', boxShadow: '0 12px 24px rgba(196,18,48,0.2)' }}>
              Каталог
            </button>
            <button onClick={() => onNavigate('contact')}
              className="px-8 py-3.5 text-xs tracking-widest uppercase transition-all duration-200 hover:opacity-90"
              style={{ background: 'transparent', color: 'var(--secondary)', border: '1.5px solid var(--secondary)', letterSpacing: '0.15em' }}>
              Контакты
            </button>
          </div>

          <div className="mt-12 pt-0 grid grid-cols-3 gap-px" style={{ background: 'var(--border)' }}>
            {[
              { val: '60+', label: 'Наименований' },
              { val: '25+', label: 'Лет опыта' },
              { val: '100%', label: 'Натурально' },
            ].map((s) => (
              <div key={s.label} className="p-4" style={{ background: 'var(--card)' }}>
                <p className="font-display text-3xl" style={{ color: 'var(--primary)', fontWeight: 400 }}>{s.val}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.06em' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden md:block" style={{ background: 'var(--muted)' }}>
          <img src={heroImg} alt="Ассорти орехов и сухофруктов"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ mixBlendMode: 'multiply', opacity: 0.88 }} />
          <div className="absolute inset-0" style={{ background: 'rgba(42,92,40,0.12)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'var(--primary)' }} />
        </div>
      </section>

      <div className="overflow-hidden py-3" style={{ background: 'var(--primary)' }}>
        <div className="flex gap-6 items-center whitespace-nowrap"
          style={{ animation: 'marquee 22s linear infinite' }}>
          {Array(4).fill(['Орехи', 'Курага', 'Чернослив', 'Изюм', 'Цукаты', 'Миндаль', 'Кешью', 'Фисташки', 'Грецкий орех', 'Смеси']).flat().map((item, i) => (
            <span key={i} className="text-xs tracking-widest uppercase flex-shrink-0"
              style={{ color: 'rgba(255,255,255,0.9)', fontSize: '10px', letterSpacing: '0.22em' }}>
              {item}<span style={{ margin: '0 10px', opacity: 0.45 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      <section className="px-6 md:px-12 py-20 md:py-28"
        style={{ background: 'linear-gradient(180deg, var(--background) 0%, #F7F4EE 100%)' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="flex items-center justify-center gap-10">
            <div className="w-full max-w-[430px] rounded-[32px] border p-3 md:p-5"
              style={{ background: '#FFFFFF', borderColor: 'rgba(42,92,40,0.12)', boxShadow: '0 18px 40px rgba(42,92,40,0.08)' }}>
              <div className="flex items-center justify-center" style={{ transform: 'scale(1.12)', transformOrigin: 'center' }}>
                <BasketWheel onSelect={(cat) => onNavigate('catalog', cat)} />
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border p-7 md:p-10"
            style={{ background: '#F5F0E7', borderColor: 'rgba(42,92,40,0.12)', boxShadow: '0 18px 40px rgba(42,92,40,0.06)' }}>
            <p className="text-xs tracking-[0.28em] uppercase mb-4 inline-block px-3 py-1"
              style={{ background: 'var(--secondary)', color: '#FFFFFF', fontSize: '10px' }}>
              Каталог
            </p>
            <h2 className="font-display leading-tight mb-6 mt-4"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.7rem)', fontWeight: 300, color: 'var(--foreground)' }}>
              Четыре направления.<br />
              <em style={{ fontStyle: 'italic', color: 'var(--primary)' }}>один стандарт качества.</em>
            </h2>
            <p className="text-base leading-loose mb-8"
              style={{ color: 'var(--muted-foreground)', fontWeight: 300, maxWidth: '40ch' }}>
              Нажмите на любую секцию, чтобы перейти к нужному разделу каталога и посмотреть ассортимент продукции.
            </p>

            <button
              onClick={() => onNavigate('catalog', 'Орехи')}
              className="mb-7 px-8 md:px-10 py-4 md:py-5 text-xs tracking-widest uppercase transition-all duration-200 hover:translate-y-[-1px]"
              style={{
                background: 'linear-gradient(135deg, var(--secondary), #2D6F33)',
                color: '#FFFFFF',
                letterSpacing: '0.16em',
                boxShadow: '0 16px 26px rgba(42,92,40,0.2)',
                borderRadius: '18px',
                minWidth: '220px',
                fontSize: '11px',
              }}>
              Перейти в каталог
            </button>

            <div className="flex flex-col gap-2.5">
              {CATEGORIES.map((cat) => (
                <button key={cat.key} onClick={() => onNavigate('catalog', cat.key)}
                  className="flex items-center gap-4 py-3.5 px-4 text-left transition-all duration-200 group"
                  style={{
                    border: '1px solid var(--border)',
                    background: hoveredCat === cat.key ? cat.color : '#FFFFFF',
                    color: hoveredCat === cat.key ? '#FFFFFF' : 'var(--foreground)',
                    borderRadius: '16px',
                    minHeight: '58px',
                  }}
                  onMouseEnter={() => setHoveredCat(cat.key!)}
                  onMouseLeave={() => setHoveredCat(null)}>
                  <span className="w-3 h-3 flex-shrink-0 rounded-full" style={{ background: cat.color }} />
                  <span className="font-display text-base md:text-lg" style={{ fontWeight: 400 }}>{cat.ru}</span>
                  <span className="text-xs ml-auto" style={{ opacity: 0.5, fontStyle: 'italic', fontFamily: 'Fraunces, serif' }}>{cat.en}</span>
                  <span style={{ opacity: 0.4, fontSize: '12px' }}>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2" style={{ background: 'var(--secondary)' }}>
        <div className="md:col-span-2 h-1" style={{ background: 'var(--accent)' }} />

        <div className="flex flex-col justify-center px-8 md:px-14 py-20">
          <p className="font-display leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)', color: '#FFFFFF', fontWeight: 300, fontStyle: 'italic' }}>
            "Природа делает своё дело медленно. Мы не мешаем."
          </p>
          <p className="mt-6 text-sm leading-loose" style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 300 }}>
            Никаких консервантов, красителей и ускорителей — только солнце, воздух и время.
          </p>
        </div>

        <div className="relative" style={{ minHeight: '360px', background: '#1A3C18' }}>
          <img src={boxImg} alt="Ассортимент Априко Лайн"
            className="w-full h-full object-cover absolute inset-0"
            style={{ opacity: 0.55, mixBlendMode: 'multiply' }} />
          <div className="absolute right-0 top-0 bottom-0 w-1.5" style={{ background: 'var(--primary)' }} />
        </div>
      </section>

      <section className="px-6 md:px-12 py-20 md:py-28" style={{ background: 'var(--background)' }}>
        <div className="mb-12">
          <p className="text-xs tracking-[0.28em] uppercase mb-3" style={{ color: 'var(--muted-foreground)' }}>По категориям</p>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 300, color: 'var(--foreground)' }}>
            Наш ассортимент
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: 'var(--border)' }}>
          {CATEGORIES.map((cat, i) => (
            <button key={cat.key} onClick={() => onNavigate('catalog', cat.key)}
              className="group relative overflow-hidden text-left"
              style={{ background: '#FFFFFF', minHeight: '260px' }}>
              <img src={cat.img} alt={cat.ru}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ opacity: 0.18 }} />
              <div className="relative p-8 flex flex-col justify-between h-full" style={{ minHeight: '260px' }}>
                <span className="font-display text-5xl" style={{ color: cat.color, fontWeight: 300, lineHeight: 1, opacity: 0.25 }}>
                  0{i + 1}
                </span>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-2.5 h-2.5" style={{ background: cat.color, display: 'inline-block' }} />
                    <h3 className="font-display text-2xl" style={{ color: 'var(--foreground)', fontWeight: 400 }}>{cat.ru}</h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>{cat.desc}</p>
                  <p className="mt-4 text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: 'var(--secondary)', fontSize: '10px', letterSpacing: '0.18em' }}>
                    Смотреть →
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: cat.color }} />
            </button>
          ))}
        </div>
      </section>

    </div>
  )
}
