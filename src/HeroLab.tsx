import { useState, type ReactNode } from 'react'
import { images } from './images'
import { SignatureLine } from './Editorial'
import './hero-lab.css'

const concepts = {
  a: { name: 'Architectural', photo: images.hero },
  b: { name: 'Editorial', photo: images.editorial },
  c: { name: 'Signature', photo: images.signature },
}
type Concept = keyof typeof concepts
const options = Object.keys(concepts) as Concept[]

export function getHeroConcept(): Concept | null {
  const value = new URLSearchParams(location.search).get('hero')
  return options.find(option => option === value) ?? null
}

function SignatureLines() {
  return (
    <svg className="concept-signature" viewBox="0 0 620 590" fill="none" aria-hidden="true">
      <path d="M18 557h124c110 0 162-59 162-147V219c0-111 64-171 173-171h123" />
      <path d="M18 536h122c98 0 143-51 143-132V213c0-121 73-186 188-186h129" />
      <path d="M18 515h120c86 0 124-45 124-117V207C262 80 337 6 465 6h135" />
    </svg>
  )
}

export function HeroLab({ initial, actions }: { initial: Concept; actions: ReactNode }) {
  const [concept, setConcept] = useState(initial)
  const [replay, setReplay] = useState(0)

  function select(next: Concept) {
    if (next === concept) return
    const url = new URL(location.href)
    url.searchParams.set('hero', next)
    history.replaceState(history.state, '', url)
    setConcept(next)
  }

  return <>
    <div className="hero-lab-bar">
      <div className="wrap hero-lab-controls">
        <span className="hero-lab-label">Концепции Hero</span>
        <div className="hero-lab-options" role="group" aria-label="Варианты первого экрана">
          {options.map(option => <button key={option} type="button" aria-pressed={option === concept} aria-controls="hero-concept" onClick={() => select(option)}>
            <span className="hero-lab-letter">{option.toUpperCase()}</span>
            <span className="hero-lab-name">{concepts[option].name}</span>
          </button>)}
        </div>
        <button className="hero-lab-replay" type="button" onClick={() => setReplay(count => count + 1)} aria-label="Повторить анимацию">
          <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 8a6 6 0 1 1 .7 5.4M4 4v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span>Повторить анимацию</span>
        </button>
      </div>
    </div>

    <HeroConcept key={concept + replay} concept={concept} actions={actions} />
  </>
}

export function HeroConcept({ concept = 'a', actions, refined = false }: { concept?: Concept; actions: ReactNode; refined?: boolean }) {
  const { photo } = concepts[concept]
  return <section id="hero-concept" className={'concept concept-' + concept + (refined ? ' concept-refined' : '')} aria-labelledby="home-title">
      <div className="wrap concept-grid">
        <div className="concept-heading">
          <p className="concept-kicker">Демо-сайт клиники</p>
          <h1 id="home-title"><span>Семейная</span>{' '}<span>стоматология</span></h1>
        </div>
        <div className="concept-info">
          <p>Знакомим с врачом, объясняем каждый шаг и обсуждаем стоимость до начала лечения</p>
          {actions}
        </div>
        <figure className="concept-photo">
          <div className="concept-photo-window">
            <img src={photo.src} srcSet={photo.small + ' 720w, ' + photo.src + ' 1440w'} sizes="(max-width: 740px) 91vw, (max-width: 1400px) 65vw, 920px" alt={photo.alt} fetchPriority="high" width="1440" height="1080" />
          </div>
          <figcaption>Иллюстративный портрет</figcaption>
        </figure>
        {concept === 'c' && <SignatureLines />}
        {concept === 'a' && (refined ? <SignatureLine className="hero-signature-line" draw /> : <div className="concept-datum" aria-hidden="true" />)}
      </div>
    </section>
}
