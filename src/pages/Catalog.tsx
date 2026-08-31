import { useState, useEffect } from 'react'
import type { CatalogKey } from '../App'

type FilterKey = CatalogKey

interface Props {
  initialFilter?: CatalogKey
}

const products = [
  { num: '01', name: 'Миндаль сырой', category: 'Орехи' as CatalogKey, origin: 'Калифорния, США', weight: '250г · 500г · 2кг', description: 'Необжаренный целый миндаль категории Extra. Высокое содержание витамина E и магния.', img: 'https://images.unsplash.com/photo-1595412017587-b7f3117dff54?w=560&h=380&fit=crop&auto=format', tags: ['Сырой', 'Extra', 'Высокобелковый'], sectorColor: '#2A5C28' },
  { num: '02', name: 'Кешью W180', category: 'Орехи' as CatalogKey, origin: 'Вьетнам', weight: '250г · 500г · 1кг', description: 'Крупные целые орехи кешью первого класса. Маслянистый вкус, хрустящая текстура.', img: 'https://images.unsplash.com/photo-1633677491262-0a51b9851f46?w=560&h=380&fit=crop&auto=format', tags: ['W180', 'Первый класс', 'Вьетнам'], sectorColor: '#2A5C28' },
  { num: '03', name: 'Курага отборная', category: 'Сухофрукты' as CatalogKey, origin: 'Узбекистан', weight: '500г · 1кг · 5кг', description: 'Крупная мягкая курага без косточки. Высушена естественным способом, без сульфатов. Насыщенный абрикосовый вкус.', img: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=560&h=380&fit=crop&auto=format', tags: ['Без сульфатов', 'Натуральная', 'Узбекистан'], sectorColor: '#C41230' },
  { num: '04', name: 'Чернослив без косточки', category: 'Сухофрукты' as CatalogKey, origin: 'Аргентина', weight: '500г · 1кг · 5кг', description: 'Сочная вяленая слива, мягкая и нежная. Богата клетчаткой и антиоксидантами.', img: 'https://images.unsplash.com/photo-1648288718348-4b6d53755716?w=560&h=380&fit=crop&auto=format', tags: ['Без косточки', 'Премиум', 'Аргентина'], sectorColor: '#C41230' },
  { num: '05', name: 'Изюм золотой', category: 'Сухофрукты' as CatalogKey, origin: 'Турция', weight: '250г · 500г · 2кг', description: 'Кишмишный виноград без косточки, высушенный в тени. Мягкий, нежный, золотистый.', img: 'https://images.unsplash.com/photo-1679949499517-1ce03d17f20b?w=560&h=380&fit=crop&auto=format', tags: ['Без косточки', 'Теневая сушка', 'Турция'], sectorColor: '#C41230' },
  { num: '06', name: 'Цукаты из апельсина', category: 'Цукаты' as CatalogKey, origin: 'Испания', weight: '250г · 500г · 1кг', description: 'Сочные цитрусовые цукаты с ярким вкусом и естественной сладостью.', img: 'https://images.unsplash.com/photo-1663505305206-3b813471a568?w=560&h=380&fit=crop&auto=format', tags: ['Апельсин', 'Премиум', 'Испания'], sectorColor: '#D4A820' },
  { num: '07', name: 'Цукаты из дыни', category: 'Цукаты' as CatalogKey, origin: 'Турция', weight: '250г · 500г', description: 'Нежные дынные цукаты с мягкой текстурой и насыщенным ароматом.', img: 'https://images.unsplash.com/photo-1524593313283-1e092f06b2f0?w=560&h=380&fit=crop&auto=format', tags: ['Дыня', 'Сладкий', 'Турция'], sectorColor: '#D4A820' },
  { num: '08', name: 'Фруктово-ореховая смесь “Классик”', category: 'Фруктово-ореховые смеси' as CatalogKey, origin: 'Россия', weight: '500г · 1кг · 5кг', description: 'Сбалансированное ассорти из орехов, сухофруктов и цукатов для перекуса и подарочных наборов.', img: 'https://images.unsplash.com/photo-1663505305791-87f2248df4ae?w=560&h=380&fit=crop&auto=format', tags: ['Ассорти', 'Подарочный набор', 'Россия'], sectorColor: '#A71C2B' },
]

const CAT_META: Record<string, { color: string; en: string; bg: string }> = {
  'Орехи': { color: '#2A5C28', en: 'Nuts', bg: '#EFF7EE' },
  'Сухофрукты': { color: '#C41230', en: 'Dried fruits', bg: '#FFF3F5' },
  'Цукаты': { color: '#D4A820', en: 'Candied fruits', bg: '#FFF8DF' },
  'Фруктово-ореховые смеси': { color: '#A71C2B', en: 'Fruit & nut mixes', bg: '#FDF0F2' },
}

export default function Catalog({ initialFilter }: Props) {
  const [filter, setFilter] = useState<FilterKey>(initialFilter ?? 'Орехи')

  useEffect(() => {
    if (initialFilter) setFilter(initialFilter)
  }, [initialFilter])

  const categories: FilterKey[] = ['Орехи', 'Сухофрукты', 'Цукаты', 'Фруктово-ореховые смеси']
  const filtered = products.filter((p) => p.category === filter)
  const activeColor = CAT_META[filter]?.color ?? 'var(--primary)'

  return (
    <div>
      <div className="px-6 md:px-12 py-16 md:py-20" style={{ borderBottom: '1px solid var(--border)', background: '#FFFFFF' }}>
        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-12" style={{ background: 'var(--primary)' }} />
          <p className="text-[10px] tracking-[0.22em] uppercase" style={{ color: 'var(--secondary)', letterSpacing: '0.22em' }}>
            Продуктовый каталог
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-8 items-end">
          <h1 className="font-display leading-[0.9]"
            style={{ fontSize: 'clamp(2.3rem, 6vw, 5.3rem)', fontWeight: 300, color: 'var(--foreground)', letterSpacing: '-0.04em' }}>
            Продукция для бизнеса
          </h1>

          <p className="text-base leading-relaxed max-w-md justify-self-end" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
            Более <em className="font-display" style={{ color: 'var(--primary)' }}>60 наименований</em> орехов, сухофруктов, цукатов и фруктово-ореховых смесей. Продукция проходит тщательный отбор и контроль качества.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {categories.map((c) => {
            const isActive = filter === c
            const col = CAT_META[c]?.color
            return (
              <button key={c} onClick={() => setFilter(c)}
                className="flex items-center justify-between gap-3 px-5 py-3.5 text-left transition-all duration-200"
                style={{
                  background: isActive ? col : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : 'var(--foreground)',
                  border: `1.5px solid ${isActive ? col : 'var(--border)'}`,
                  borderRadius: '18px',
                  boxShadow: isActive ? '0 12px 24px rgba(42,92,40,0.16)' : '0 4px 10px rgba(19,23,17,0.02)',
                }}>
                <span className="text-[10px] tracking-[0.18em] uppercase" style={{ letterSpacing: '0.18em' }}>
                  {c}
                </span>
                <span className="text-[10px] px-2 py-1 rounded-full"
                  style={{
                    background: isActive ? 'rgba(255,255,255,0.18)' : 'var(--muted)',
                    color: isActive ? '#FFFFFF' : 'var(--muted-foreground)',
                  }}>
                  {products.filter((p) => p.category === c).length}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-5 flex items-center gap-4 py-2.5 px-4"
          style={{ background: CAT_META[filter]?.bg ?? 'var(--card)', borderLeft: `4px solid ${activeColor}` }}>
          <span className="font-display text-lg" style={{ color: activeColor, fontWeight: 400 }}>{filter}</span>
          <span className="text-xs font-display" style={{ color: activeColor, opacity: 0.6, fontStyle: 'italic' }}>{CAT_META[filter]?.en}</span>
        </div>
      </div>

      <div className="px-6 md:px-12 py-12" style={{ background: 'var(--background)' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'var(--border)' }}>
          {filtered.map((p) => (
            <div key={p.num} className="group relative" style={{ background: '#FFFFFF' }}>
              <div className="relative overflow-hidden" style={{ height: '240px', background: 'var(--card)' }}>
                <img src={p.img} alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-4 right-4 font-display text-4xl"
                  style={{ color: 'rgba(0,0,0,0.12)', fontWeight: 300 }}>{p.num}</span>
                <span className="absolute bottom-4 left-4 px-3 py-1 text-xs tracking-widest uppercase"
                  style={{ background: p.sectorColor, color: '#FFFFFF', fontSize: '9px', letterSpacing: '0.14em' }}>
                  {p.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h2 className="font-display text-xl leading-tight" style={{ color: 'var(--foreground)', fontWeight: 400 }}>
                    {p.name}
                  </h2>
                  <span className="text-xs mt-1 flex-shrink-0 font-display"
                    style={{ color: 'var(--muted-foreground)', fontStyle: 'italic' }}>{p.origin}</span>
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-xs"
                      style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)', fontSize: '10px', background: 'var(--muted)' }}>
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs pt-3" style={{ color: 'var(--muted-foreground)', borderTop: '1px solid var(--border)', letterSpacing: '0.06em' }}>
                  Фасовка: {p.weight}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: p.sectorColor }} />
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.08em' }}>
          Показано {filtered.length} позиций · По оптовым заказам и консультациям обращайтесь через форму контактов.
        </p>
      </div>
    </div>
  )
}
