import type { ReactNode } from 'react'
import { images } from './images'

const features = [
  ['Внимание', 'к комфорту', 'M12 3c2.4 2 5 2.8 8 3.6v5.7c0 4.2-2.8 7.3-8 9.5-5.2-2.2-8-5.3-8-9.5V6.6c3-.8 5.6-1.6 8-3.6Zm-3 9 2 2 4-4'],
  ['Удобная', 'запись', 'M6 3v5m12-5v5M3 10h18M7 16l2 2 5-5M5 5h14a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a2 2 0 0 1 2-2Z'],
  ['Современное', 'оборудование', 'm2 9 5-6h10l5 6-10 12L2 9Zm0 0h20M7 3l2 6 3 12 3-12 2-6'],
]

export function ReferenceHero({ actions }: { actions: ReactNode }) {
  const photo = images.referenceHero
  return <section className="reference-hero" aria-labelledby="home-title">
    <div className="reference-hero-layout">
      <div className="reference-hero-copy">
        <p className="reference-hero-kicker">Стоматологическая клиника</p>
        <h1 id="home-title"><span>Знакомим с врачом,</span>{' '}<span>объясняем каждый шаг</span>{' '}<span>и обсуждаем стоимость</span>{' '}<span>до начала лечения</span></h1>
        {actions}
      </div>
      <figure className="reference-hero-photo">
        <img src={photo.src} srcSet={photo.small + ' 620w, ' + photo.src + ' 918w'} sizes="(max-width: 780px) 100vw, 64vw" alt={photo.alt} width={photo.width} height={photo.height} fetchPriority="high" />
        <figcaption>Иллюстративный портрет</figcaption>
      </figure>
      <ul className="reference-hero-features">
        {features.map(([first,second,path]) => <li key={first}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={path} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span>{first}<br />{second}</span>
        </li>)}
      </ul>
    </div>
  </section>
}
