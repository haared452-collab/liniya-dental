import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import { Booking, type BookingSelection } from './Booking'
import { getHeroConcept, HeroLab } from './HeroLab'
import { ReferenceHero } from './ReferenceHero'
import { Arrow, FAQ, Gallery, Picture, PriceList, Reviews, ServiceDirectory, SignatureLine, type OpenBooking } from './Editorial'
import { clinic, doctors, firstVisit, homeFaq } from './clinic'
import { images } from './images'
import './styles.css'
import './refinement.css'
import './reference-hero.css'

const heroConcept = getHeroConcept()
const navigation = [['Услуги', 'services'], ['Врачи', 'doctors'], ['Цены', 'prices'], ['Контакты', 'contacts']]
const referenceNavigation = [['О клинике', 'about'], navigation[0], navigation[2], navigation[1], navigation[3]]
const sectionHref = (id: string) => '#' + id
const mobileNavigation = matchMedia('(max-width: 780px)')
function subscribeToNavigation(callback: () => void) {
  mobileNavigation.addEventListener('change', callback)
  return () => mobileNavigation.removeEventListener('change', callback)
}
const isMobileNavigation = () => mobileNavigation.matches

function Brand() {
  const [firstWord, ...rest] = clinic.name.split(' ')
  return <a className="brand" href={import.meta.env.BASE_URL} aria-label={clinic.name + ' — главная'}>
    <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
    <span>{firstWord}{rest.length > 0 && <span className="brand-sub">{rest.join(' ')}</span>}</span>
  </a>
}

function ReferenceBrand() {
  return <a className="brand reference-brand" href={import.meta.env.BASE_URL} aria-label={clinic.name + ' — главная'}>
    <svg viewBox="0 0 38 44" fill="none" aria-hidden="true"><path d="M18.8 6c-3.7 0-6.9-4.2-11.5-3.5C1.6 3.4.8 10.8 2 16.6c.9 4.1 3.1 7.4 3.8 11.8.7 4 1.3 12.6 5 12.6 3.3 0 3.5-7 5.1-12.5 1.1-3.8 5.4-3.9 6.6 0C24 33.7 24.4 41 27.7 41c3.7 0 4.3-8.6 5-12.6.7-4.4 2.9-7.7 3.8-11.8 1.1-5.8.4-13.2-5.3-14.1C26.6 1.8 23 6 18.8 6H16" stroke="currentColor" strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <span>{clinic.name}</span>
  </a>
}

function Header({ open }: { open: OpenBooking }) {
  const [menu, setMenu] = useState(false)
  const mobile = useSyncExternalStore(subscribeToNavigation, isMobileNavigation)
  const expanded = mobile && menu
  const toggle = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (expanded) nav.current?.querySelector('a')?.focus({ preventScroll: true })
  }, [expanded])

  return <header className={heroConcept ? 'header' : 'header reference-header'} onKeyDown={event => {
    if (expanded && event.key === 'Escape') {
      event.preventDefault()
      toggle.current?.focus({ preventScroll: true })
      setMenu(false)
    }
  }}>
    <div className="wrap header-inner">
      {heroConcept ? <Brand /> : <ReferenceBrand />}
      <nav ref={nav} className={expanded ? 'site-nav is-open' : 'site-nav'} inert={mobile && !expanded} id="site-nav" aria-label="Основная навигация">
        {(heroConcept ? navigation : referenceNavigation).map(([label, id]) => <a key={id} href={sectionHref(id)} onClick={() => {
          if (expanded) document.getElementById(id)?.focus({ preventScroll: true })
          setMenu(false)
        }}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="button header-cta" onClick={() => open()}>Записаться <Arrow /></button>
        <button ref={toggle} className="icon-button menu-toggle" type="button" aria-label={expanded ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={expanded} aria-controls="site-nav" onClick={() => setMenu(current => !current)}>
          <span /><span />
        </button>
      </div>
    </div>
  </header>
}

function Steps({ entries, className = '' }: { entries: string[][]; className?: string }) {
  return <ol className={'steps ' + className}>
    {entries.map(([title, text], index) => <li key={title}>
      <span className="step-index" aria-hidden="true">0{index + 1}</span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </li>)}
  </ol>
}

function DoctorCard({ doctor, open }: { doctor: typeof doctors[number]; open: OpenBooking }) {
  return <article className="doctor">
    <div className="frame doctor-photo"><img src={doctor.image} width="512" height="640" loading="lazy" alt={'Иллюстративный портрет: ' + doctor.name} /></div>
    <div className="doctor-info">
      <h3>{doctor.name}</h3>
      <p className="specialty">{doctor.specialty}</p>
      <p className="doctor-description">{doctor.description}</p>
      <button className="text-button doctor-book" aria-label={'Записаться к врачу — ' + doctor.name} onClick={() => open({ doctor: doctor.id })}>Записаться к врачу <Arrow /></button>
    </div>
  </article>
}

function Home({ open }: { open: OpenBooking }) {
  const consultation = () => open({ service: 'consultation' })
  const heroActions = <div className="hero-actions">
    <button className="button primary" onClick={consultation}>Записаться на консультацию <Arrow /></button>
    <a className="text-button" href="#prices">Смотреть цены <Arrow direction="down" /></a>
  </div>

  return <>
    {heroConcept ? <HeroLab initial={heroConcept} actions={heroActions} /> : <ReferenceHero actions={heroActions} />}

    <section className="about-band" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="section wrap about-layout">
        <figure><div className="frame"><Picture photo={images.whiteCoat} sizes="(max-width: 700px) 90vw, 40vw" /></div><figcaption>Иллюстративный портрет</figcaption></figure>
        <div className="about-copy">
          <p className="section-kicker">О клинике</p>
          <h2 id="about-title">Лечение начинается с понимания</h2>
          <p>Врачу важно услышать, что вас беспокоит. На консультации есть время задать вопросы, разобраться в вариантах лечения и обсудить стоимость.</p>
          <SignatureLine draw />
        </div>
      </div>
    </section>

    <ServiceDirectory open={open} />

    <section className="team-band" id="doctors" tabIndex={-1} aria-labelledby="doctors-title">
      <div className="section wrap">
        <div className="section-head"><h2 id="doctors-title">Лица LINIYA</h2><p>Знакомьтесь со специалистами и выбирайте, к кому записаться. Профили демонстрационные, портреты иллюстративные.</p></div>
        <div className="doctor-grid">{doctors.map(doctor => <DoctorCard key={doctor.id} doctor={doctor} open={open} />)}</div>
      </div>
    </section>

    <PriceList open={open} />

    <section className="visit-band" aria-labelledby="visit-title">
      <div className="section wrap">
        <div className="section-head"><h2 id="visit-title">Первый визит<br />без неизвестности</h2><p>От записи до обсуждения стоимости. Вот что происходит шаг за шагом.</p></div>
        <div className="visit-sequence">
          <SignatureLine className="visit-line" draw />
          <SignatureLine className="visit-line-mobile" draw vertical />
          <Steps entries={firstVisit} className="visit-steps" />
        </div>
      </div>
    </section>

    <Gallery />

    <section className="family-band" aria-labelledby="family-title">
      <div className="section wrap family-layout">
        <div>
          <h2 id="family-title">В своём темпе.<br />В любом возрасте.</h2>
          <p>Ребёнку можно сначала освоиться в кабинете. Взрослым тоже можно волноваться и просить паузу. Обсудим это с вами ещё до осмотра.</p>
        </div>
        <figure><div className="frame"><Picture photo={images.family} sizes="(max-width: 700px) 90vw, 51vw" /></div><figcaption>Иллюстрация семейной консультации</figcaption></figure>
      </div>
    </section>

    <Reviews />
    <FAQ entries={homeFaq} id="faq" />
  </>
}

function ContactMethod({ method }: { method: { label: string; href: string } }) {
  return method.href ? <a href={method.href}>{method.label} <Arrow /></a> : <span className="contact-pending">Будет доступно после подключения</span>
}

function Contacts({ open }: { open: OpenBooking }) {
  return <footer className="footer" id="contacts" tabIndex={-1}>
    <div className="wrap">
      <section className="contact-grid" aria-labelledby="contacts-title">
        <div className="contact-lead">
          <p className="section-kicker">Контакты и запись</p>
          <h2 id="contacts-title">Начните<br />с консультации</h2>
          <button className="button pale" onClick={() => open({ service: 'consultation' })}>Записаться на консультацию <Arrow /></button>
          <SignatureLine draw />
        </div>
        <dl>
          <div><dt>Часы работы</dt><dd>{clinic.hours}</dd></div>
          <div><dt>Адрес</dt><dd>{clinic.address}</dd></div>
          <div><dt>Маршрут</dt><dd><ContactMethod method={clinic.route} /></dd></div>
          <div><dt>Звонок</dt><dd><ContactMethod method={clinic.phone} /></dd></div>
          <div><dt>Мессенджер</dt><dd><ContactMethod method={clinic.messenger} /></dd></div>
        </dl>
      </section>
      <div className="footer-links">
        <Brand />
        <nav aria-label="Навигация в подвале">{navigation.map(([label, id]) => <a key={id} href={sectionHref(id)}>{label}</a>)}</nav>
      </div>
      <div className="footer-bottom"><p>Демонстрационный сайт WEB STUDIO. Врачи, цены и расписание приведены как примеры.</p><p>Реквизиты и лицензия добавляются при адаптации.</p></div>
    </div>
  </footer>
}

function App() {
  const [selection, setSelection] = useState<BookingSelection | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const open: OpenBooking = (next = {}) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setSelection(next)
  }

  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
  }, [])

  function close() {
    setSelection(null)
    opener.current?.focus({ preventScroll: true })
  }

  return <>
    <a className="skip-link" href="#main">К содержанию</a>
    <Header open={open} />
    <main id="main" tabIndex={-1}><Home open={open} /></main>
    <Contacts open={open} />
    {selection && <Booking selection={selection} onClose={close} />}
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
