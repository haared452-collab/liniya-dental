import { useEffect, useRef, useState } from 'react'
import type { BookingSelection } from './Booking'
import { priceGroups, reviewExamples, services, spaces } from './clinic'
import type { Photo } from './images'

export type OpenBooking = (selection?: BookingSelection) => void

export function Arrow({ direction = 'diagonal' }: { direction?: 'diagonal' | 'down' | 'back' | 'forward' }) {
  const path = { diagonal: 'M5 15 15 5M6 5h9v9', down: 'M10 3v14m-5-5 5 5 5-5', back: 'M17 10H3m6-6-6 6 6 6', forward: 'M3 10h14m-6-6 6 6-6 6' }[direction]
  return <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none"><path d={path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export function Picture({ photo, sizes, priority = false }: { photo: Photo; sizes: string; priority?: boolean }) {
  return <img src={photo.src} srcSet={photo.small + ' 720w, ' + photo.src + ' ' + photo.width + 'w'} sizes={sizes} alt={photo.alt} width={photo.width} height={photo.height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
}

export function SignatureLine({ className = '', draw = false, vertical = false }: { className?: string; draw?: boolean; vertical?: boolean }) {
  const line = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const element = line.current
    if (!element || !draw || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    element.dataset.motion = 'pending'
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.motion = 'drawn'
      observer.disconnect()
    }, { threshold: .2 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [draw])
  return <svg ref={line} className={'signature-line ' + className} viewBox={vertical ? '0 0 30 420' : '0 0 420 88'} preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path pathLength="1" d={vertical ? 'M2 1v104c0 58 10 63 10 116v198' : 'M1 87h103c73 0 84-54 154-54h161'} />
    <path pathLength="1" d={vertical ? 'M9 1v100c0 58 10 63 10 116v202' : 'M1 71h100c68 0 81-54 154-54h164'} />
    <path pathLength="1" d={vertical ? 'M16 1v96c0 58 10 63 10 116v206' : 'M1 55h97c63 0 78-54 154-54h167'} />
  </svg>
}

export function ServiceDirectory({ open }: { open: OpenBooking }) {
  const [selected, setSelected] = useState(0)
  const service = services[selected]
  return <section className="section wrap editorial-services" id="services" tabIndex={-1} aria-labelledby="services-title">
    <div className="section-head">
      <h2 id="services-title">Направления<br />лечения</h2>
      <p>Поможем выбрать, с чего начать. Направления и содержание приёмов приведены для демонстрации.</p>
    </div>
    <div className="directory">
      <div className="directory-choices" aria-label="Выбор направления" role="group">
        {services.map((item, index) => <button key={item.id} type="button" aria-pressed={index === selected} aria-controls="service-preview" onClick={() => setSelected(index)}>
          <span className="directory-number" aria-hidden="true">0{index + 1}</span><span>{item.name}</span><Arrow direction="forward" />
        </button>)}
      </div>
      <article className="directory-preview" id="service-preview" data-service={service.id} aria-label={service.name}>
        <div key={service.id} className="directory-content">
          <div className="frame directory-image"><Picture photo={service.photo} sizes="(max-width: 700px) 90vw, 46vw" /></div>
          <div className="directory-copy">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <button className="text-button" aria-label={'Записаться — ' + service.name} onClick={() => open({ service: service.id })}>Записаться <Arrow /></button>
          </div>
        </div>
      </article>
    </div>
  </section>
}

export function PriceList({ open }: { open: OpenBooking }) {
  const [selected, setSelected] = useState(0)
  return <section className="price-band" id="prices" tabIndex={-1} aria-labelledby="prices-title">
    <div className="section wrap">
      <div className="section-head">
        <h2 id="prices-title">Стоимость<br />лечения</h2>
        <div><p className="section-kicker">Демонстрационные цены</p><p>Окончательная стоимость определяется после консультации и согласования плана лечения.</p></div>
      </div>
      <div className="price-directory">
        <div className="price-choices" role="group" aria-label="Категории прайса">
          {priceGroups.map((group, index) => <button key={group.name} aria-pressed={index === selected} aria-controls="price-category" onClick={() => setSelected(index)}>{group.name}</button>)}
        </div>
        <ul className="rate-list" id="price-category" aria-label={priceGroups[selected].name}>
          {priceGroups[selected].items.map(item => <li key={item.id}>
            <button onClick={() => open({ service: item.id })} aria-label={'Записаться — ' + item.name} aria-describedby={'rate-' + item.id}>
              <span>{item.name}</span>
              <span className="rate-amount" id={'rate-' + item.id}>{item.amount}<small>{item.unit}</small></span>
              <Arrow />
            </button>
          </li>)}
        </ul>
      </div>
    </div>
  </section>
}

export function FAQ({ entries, id }: { entries: string[][]; id: string }) {
  const [active, setActive] = useState<number | null>(null)
  return <section className="section wrap editorial-faq" id={id} aria-labelledby={id + '-title'}>
    <div className="faq-heading"><h2 id={id + '-title'}>Частые<br />вопросы</h2><SignatureLine draw /></div>
    <div className="faq-list">
      {entries.map(([question, answer], index) => {
        const expanded = active === index
        const panel = id + '-answer-' + index
        return <div key={question} className="faq-item">
          <h3><button type="button" aria-expanded={expanded} aria-controls={panel} onClick={() => setActive(expanded ? null : index)}>{question}<span className="faq-plus" aria-hidden="true" /></button></h3>
          <div className="faq-answer" id={panel} aria-hidden={!expanded}><div><p>{answer}</p></div></div>
        </div>
      })}
    </div>
  </section>
}

export function Gallery() {
  const [selected, setSelected] = useState(0)
  const viewer = useRef<HTMLDialogElement>(null)
  const firstButton = useRef<HTMLButtonElement>(null)

  function show(index: number, trigger: HTMLButtonElement) {
    setSelected(index)
    firstButton.current = trigger
    viewer.current?.showModal()
  }

  function move(delta: number) {
    setSelected(index => (index + delta + spaces.length) % spaces.length)
  }

  return <section className="section wrap clinic-space" id="clinic-space" aria-labelledby="space-title">
    <div className="section-head">
      <h2 id="space-title">Пространство,<br />в котором спокойно</h2>
      <p>Мягкий дневной свет, натуральное дерево и тихие оттенки. Иллюстрации показывают концепцию интерьера.</p>
    </div>
    <div className="space-grid">
      {spaces.map((item, index) => <figure key={item.title}>
        <button className="frame gallery-trigger" type="button" aria-label={'Открыть фото — ' + item.title} onClick={event => show(index, event.currentTarget)}>
          <Picture photo={item.photo} sizes="(max-width: 700px) 90vw, 48vw" />
          <span className="gallery-expand"><Arrow /></span>
        </button>
        <figcaption>{item.title}</figcaption>
      </figure>)}
    </div>
    <dialog className="photo-viewer" ref={viewer} aria-label="Фотографии пространства клиники" onClose={() => firstButton.current?.focus({ preventScroll: true })} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <div className="viewer-heading">
        <p aria-live="polite">{spaces[selected].title} <span>{selected + 1} / {spaces.length}</span></p>
        <button autoFocus className="icon-button" type="button" aria-label="Закрыть галерею" onClick={() => viewer.current?.close()}>×</button>
      </div>
      <Picture photo={spaces[selected].photo} sizes="90vw" />
      <div className="viewer-controls">
        <button className="icon-button" type="button" aria-label="Предыдущее фото" onClick={() => move(-1)}><Arrow direction="back" /></button>
        <button className="icon-button" type="button" aria-label="Следующее фото" onClick={() => move(1)}><Arrow direction="forward" /></button>
      </div>
    </dialog>
  </section>
}

export function Reviews() {
  const [selected, setSelected] = useState(0)
  return <section className="section wrap review-layout" aria-labelledby="review-title">
    <div><h2 id="review-title">Отзывы</h2><p className="section-kicker">Вымышленные примеры оформления</p></div>
    <div className="review-body">
      <div aria-live="polite"><blockquote key={selected}>«{reviewExamples[selected]}»</blockquote></div>
      <div className="review-controls">
        <span>{selected + 1} / {reviewExamples.length}</span>
        <button className="icon-button" aria-label="Предыдущий пример отзыва" onClick={() => setSelected((selected + reviewExamples.length - 1) % reviewExamples.length)}><Arrow direction="back" /></button>
        <button className="icon-button" aria-label="Следующий пример отзыва" onClick={() => setSelected((selected + 1) % reviewExamples.length)}><Arrow direction="forward" /></button>
      </div>
    </div>
  </section>
}
