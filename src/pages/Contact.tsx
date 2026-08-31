import { useState } from 'react'

interface FormState {
  name: string; email: string; phone: string; subject: string; message: string
}

const subjects = ['Общий вопрос', 'Оптовая закупка', 'Партнёрство / дистрибуция', 'Информация о продукте', 'Пресса и СМИ', 'Рекламация / возврат']

const socialLinks = [
  {
    label: 'Telegram',
    href: 'https://t.me/',
    accent: '#2A9BF6',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.87 6.9-1.74 8.16c-.13.58-.47.72-.96.45L10.8 16.2l-1.38 1.33c-.15.15-.28.28-.57.28l.2-2.92 5.3-4.78c.23-.2-.05-.31-.35-.11L8.3 13.9l-2.82-.88c-.61-.19-.62-.61.13-.9l10.97-4.23c.52-.19.97.12.8.9Z"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/',
    accent: '#25D366',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12.04 2a9.98 9.98 0 0 0-8.64 15.15L2 22l5.02-1.32A9.96 9.96 0 1 0 12.04 2Zm5.62 13.98c-.24.67-1.38 1.23-1.9 1.31-.49.08-1.1.12-3.54-.76-3-.93-4.93-3.39-5.08-3.55-.15-.17-1.22-1.62-1.22-3.09 0-1.47.78-2.19 1.05-2.49.27-.3.58-.37.78-.37h.56c.18 0 .42.01.64.49.28.6.96 2.09 1.04 2.24.08.15.14.33.02.53-.12.2-.18.32-.36.5-.17.17-.35.4-.5.54-.17.17-.35.35-.15.69.2.34.9 1.48 1.94 2.39 1.34 1.2 2.48 1.56 2.82 1.74.35.18.55.15.75-.1.2-.24.86-1 1.09-1.35.23-.35.46-.29.79-.17l2.26 1.06c.32.15.54.23.62.36.08.13.08.76-.16 1.43Z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/',
    accent: '#E1306C',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm5-3.25a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 17 6.25Z"/>
      </svg>
    ),
  },
  {
    label: 'Max',
    href: 'mailto:sales@tdaprico.ru',
    accent: '#C41230',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Zm2.3.5 5.7 4.7 5.7-4.7H6.3Zm11.2 1.2-5.13 4.22a1.5 1.5 0 0 1-1.74 0L6.5 8.2v9.3h11v-9.3Z"/>
      </svg>
    ),
  },
]

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%', background: 'transparent', border: 'none',
    borderBottom: `1.5px solid ${active === field ? 'var(--primary)' : 'var(--border)'}`,
    borderRadius: 0, outline: 'none', padding: '10px 0',
    color: 'var(--foreground)', fontSize: '15px', fontFamily: 'Outfit, sans-serif',
    fontWeight: 300, transition: 'border-color 0.2s',
  })

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: '10px', letterSpacing: '0.2em',
    textTransform: 'uppercase', color: 'var(--muted-foreground)', marginBottom: '4px',
  }

  return (
    <div>
      <section className="px-6 md:px-12 py-20 md:py-28" style={{ background: '#FFFFFF', borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12" style={{ background: 'var(--primary)' }} />
          <p className="text-[10px] tracking-[0.22em] uppercase" style={{ color: 'var(--secondary)', letterSpacing: '0.22em' }}>
            Контакты
          </p>
        </div>

        <h1 className="font-display leading-[0.9]"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5.2rem)', fontWeight: 300, color: 'var(--foreground)', letterSpacing: '-0.04em' }}>
          Мы всегда на<br />
          <em style={{ color: 'var(--primary)', fontStyle: 'italic' }}>связи</em>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-loose" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
          Для оптовых поставок, партнерства и консультаций по ассортименту свяжитесь с нами — мы готовы подобрать решение под ваш бизнес.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group inline-flex items-center gap-3 rounded-full border px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5"
              style={{
                borderColor: 'var(--border)',
                background: '#FFFFFF',
                boxShadow: '0 10px 25px rgba(18, 27, 19, 0.06)',
              }}
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full text-white"
                style={{ background: item.accent }}
              >
                {item.icon}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--secondary)', letterSpacing: '0.18em' }}>
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 min-h-[60vh]">
        <div className="md:col-span-4 px-6 md:px-10 py-14 flex flex-col justify-between"
          style={{ background: 'var(--secondary)' }}>
          <div className="flex flex-col gap-10">
            {[
              { label: 'Компания', lines: ['ООО ТД "Априко Лайн"', 'Фактический адрес: 192102, Санкт-Петербург, ул. Салова, д. 56, лит О'] },
              { label: 'Телефон', lines: ['8 (800) 500-62-86', 'Пн–Пт, 9:00–18:00'] },
              { label: 'E-mail', lines: ['sales@tdaprico.ru'] },
              { label: 'Банковские реквизиты', lines: ['р/с 40702810832390000143', 'Филиал «Санкт-Петербургский» АО «Альфа-Банк»', 'К/с 30101810600000000786', 'БИК 044030786'] },
            ].map((block) => (
              <div key={block.label}>
                <p style={{ ...labelStyle, color: 'rgba(255,255,255,0.45)' }}>{block.label}</p>
                {block.lines.map((line) => (
                  <p key={line} className="text-sm leading-relaxed" style={{ color: '#FFFFFF', fontWeight: 300 }}>{line}</p>
                ))}
              </div>
            ))}
          </div>

        </div>

        <div className="md:col-span-8 px-6 md:px-14 py-14" style={{ background: '#FFFFFF' }}>
          {sent ? (
            <div className="flex flex-col justify-center h-full min-h-[400px]">
              <div className="w-12 h-1 mb-8" style={{ background: 'var(--primary)' }} />
              <p className="font-display text-4xl md:text-5xl"
                style={{ color: 'var(--foreground)', fontWeight: 300, fontStyle: 'italic' }}>
                Сообщение отправлено.
              </p>
              <p className="mt-5 text-base" style={{ color: 'var(--muted-foreground)', fontWeight: 300 }}>
                Спасибо, {form.name || 'друг'}. Мы скоро свяжемся с вами.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                className="mt-10 self-start text-xs tracking-widest uppercase pb-1 transition-opacity hover:opacity-60"
                style={{ color: 'var(--secondary)', borderBottom: '1px solid var(--secondary)', fontSize: '11px', letterSpacing: '0.18em' }}>
                Отправить ещё
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-10 max-w-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                  <label htmlFor="name" style={labelStyle}>Ваше имя</label>
                  <input id="name" name="name" type="text" required value={form.name} onChange={handleChange}
                    onFocus={() => setActive('name')} onBlur={() => setActive(null)}
                    placeholder="Иван Иванов" style={inputStyle('name')} />
                </div>
                <div>
                  <label htmlFor="email" style={labelStyle}>Электронная почта</label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                    onFocus={() => setActive('email')} onBlur={() => setActive(null)}
                    placeholder="ivan@example.ru" style={inputStyle('email')} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                  <label htmlFor="phone" style={labelStyle}>Телефон (необязательно)</label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                    onFocus={() => setActive('phone')} onBlur={() => setActive(null)}
                    placeholder="+7 (___) ___-__-__" style={inputStyle('phone')} />
                </div>
                <div>
                  <label htmlFor="subject" style={labelStyle}>Тема</label>
                  <select id="subject" name="subject" required value={form.subject} onChange={handleChange}
                    onFocus={() => setActive('subject')} onBlur={() => setActive(null)}
                    style={{
                      ...inputStyle('subject'), cursor: 'pointer',
                      appearance: 'none', WebkitAppearance: 'none',
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%232A5C28' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat', backgroundPosition: 'right 4px center', paddingRight: '24px',
                    }}>
                    <option value="" disabled>Выберите тему</option>
                    {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" style={labelStyle}>Сообщение</label>
                <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange}
                  onFocus={() => setActive('message')} onBlur={() => setActive(null)}
                  placeholder="Расскажите, чем мы можем помочь..."
                  style={{
                    ...inputStyle('message'), resize: 'none', borderBottom: 'none',
                    border: `1.5px solid ${active === 'message' ? 'var(--primary)' : 'var(--border)'}`,
                    padding: '12px',
                  }} />
              </div>

              <div className="flex items-center gap-6">
                <button type="submit"
                  className="px-10 py-4 text-xs tracking-widest uppercase transition-opacity hover:opacity-85"
                  style={{ background: 'var(--primary)', color: '#FFFFFF', letterSpacing: '0.18em', fontSize: '11px' }}>
                  Отправить
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <div className="px-6 md:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        style={{ background: 'var(--primary)' }}>
        <p className="font-display text-xl" style={{ color: '#FFFFFF', fontWeight: 300, fontStyle: 'italic' }}>
          Априко Лайн · оптовые поставки
        </p>
        <p className="text-xs tracking-wide" style={{ color: 'rgba(255,255,255,0.55)', letterSpacing: '0.1em' }}>
          Санкт-Петербург · tdaprico.ru
        </p>
      </div>
    </div>
  )
}
