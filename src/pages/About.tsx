const nutsImg = 'https://images.unsplash.com/photo-1648288718348-4b6d53755716?w=700&h=900&fit=crop&auto=format'
const farmImg = 'https://images.unsplash.com/photo-1595412017587-b7f3117dff54?w=900&h=500&fit=crop&auto=format'

const advantages = [
  'Стабильно высокое качество нашей продукции, контроль на стадиях закупки и поставки',
  'Широкий ассортимент как хорошо известных, так и экзотических орехов и сухофруктов',
  'Гибкий подход к запросам партнеров и высокий уровень сервиса',
  'Производство продукции под собственными торговыми марками',
]

export default function About() {
  return (
    <div>
      <section className="px-6 md:px-12 py-20 md:py-28" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12" style={{ background: 'var(--primary)' }} />
          <p className="text-[10px] tracking-[0.22em] uppercase" style={{ color: 'var(--secondary)', letterSpacing: '0.22em' }}>
            О компании
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7">
            <h1 className="font-display leading-[0.9]"
              style={{ fontSize: 'clamp(2.3rem, 6vw, 5.5rem)', fontWeight: 300, color: 'var(--foreground)', letterSpacing: '-0.04em' }}>
              Стабильные поставки
              <span style={{ display: 'block', color: 'var(--primary)' }}>натуральных продуктов</span>
            </h1>
          </div>
          <div className="md:col-span-5 pt-2">
            <p className="text-base leading-loose" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
              Компания "Торговый дом Априко Лайн" стремится к долгосрочному партнерству, позволяющему расширять и укреплять сотрудничество в условиях взаимной заинтересованности и экономической эффективности.
            </p>
            <p className="text-base leading-loose mt-4" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
              Мы ведём тщательный отбор сырья, контролируем соблюдение международных стандартов на всех стадиях закупки и поставки. Клиенты компании обеспечиваются полным пакетом документов, сертификатами качества и соответствия.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[60vh]">
        <div className="relative" style={{ background: 'var(--muted)', minHeight: '380px' }}>
          <img src={nutsImg} alt="Ассортимент Априко Лайн"
            className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute top-0 left-0 bottom-0 w-1.5" style={{ background: 'var(--accent)' }} />
        </div>
        <div className="flex flex-col justify-center px-10 md:px-16 py-16" style={{ background: 'var(--secondary)' }}>
          <p className="font-display leading-snug"
            style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.6rem)', color: '#FFFFFF', fontWeight: 300, fontStyle: 'italic' }}>
            "Надёжное сотрудничество и стабильное качество — основа нашего дела."
          </p>
          <p className="mt-5 text-sm" style={{ color: 'rgba(255,255,255,0.55)', fontWeight: 300 }}>
            — Торговый дом Априко Лайн
          </p>
          <div className="mt-10 pt-10 grid grid-cols-2 gap-6"
            style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}>
            {[
              { val: '25+', label: 'лет опыта' },
              { val: '60+', label: 'наименований' },
              { val: '15', label: 'стран поставок' },
              { val: '100%', label: 'контроль качества' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl" style={{ color: 'var(--accent)', fontWeight: 400 }}>{s.val}</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-20 md:py-28" style={{ background: '#FFFFFF' }}>
        <p className="text-xs tracking-[0.28em] uppercase mb-16"
          style={{ color: 'var(--secondary)', fontWeight: 500, letterSpacing: '0.28em' }}>
          Почему выбирают нас
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {advantages.map((item, index) => (
            <div key={item} className="flex items-start gap-4 p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <span className="font-display" style={{ color: 'var(--primary)', fontSize: '2rem', lineHeight: 1 }}>{index + 1}</span>
              <p className="text-base leading-relaxed" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12 py-20 md:py-28" style={{ background: 'var(--card)' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs tracking-[0.28em] uppercase mb-6"
              style={{ color: 'var(--secondary)', fontWeight: 500, letterSpacing: '0.28em' }}>
              Наши принципы
            </p>
            <ul className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
              <li>• к долгосрочному партнерству</li>
              <li>• позволяющему расширять и укреплять сотрудничество</li>
              <li>• обеспечивающему взаимную заинтересованность и экономическую эффективность</li>
              <li>• с ответственным и надёжным выполнением обязательств</li>
            </ul>
          </div>

          <div className="rounded-2xl p-8" style={{ background: '#FFFFFF', border: '1px solid var(--border)' }}>
            <p className="text-xs tracking-[0.22em] uppercase mb-5" style={{ color: 'var(--muted-foreground)' }}>Наш подход</p>
            <p className="font-display text-2xl mb-4" style={{ color: 'var(--foreground)', fontWeight: 300 }}>Надёжность и прозрачность</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
              Мы внимательно контролируем качество, отслеживаем сроки поставок и обеспечиваем понятный и удобный сервис для каждого клиента.
            </p>
          </div>
        </div>
      </section>

      <section className="relative" style={{ height: '380px', background: 'var(--muted)' }}>
        <img src={farmImg} alt="Натуральный миндаль — символ качества Априко Лайн"
          className="w-full h-full object-cover" style={{ opacity: 0.8 }} />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16"
          style={{ background: 'linear-gradient(to top, rgba(24,12,4,0.75) 0%, transparent 55%)' }}>
          <p className="font-display text-xl md:text-3xl"
            style={{ color: '#FFFFFF', fontWeight: 300, fontStyle: 'italic' }}>
            Из рук фермера — к вашему столу.
          </p>
          <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>
            Априко Лайн · tdaprico.ru
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'var(--primary)' }} />
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'var(--accent)' }} />
      </section>
    </div>
  )
}
