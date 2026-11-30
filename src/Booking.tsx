import { useEffect, useRef, useState, type FormEvent } from 'react'
import { bookingOptions, doctors } from './clinic'
import { validName, validPhone } from './validation'

export type BookingSelection = { service?: string; doctor?: string }
type Errors = { name?: string; phone?: string }

export function Booking({ selection, onClose }: { selection: BookingSelection; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const name = useRef<HTMLInputElement>(null)
  const phone = useRef<HTMLInputElement>(null)
  const confirmation = useRef<HTMLHeadingElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    name.current?.focus()
    return () => element?.close()
  }, [])

  useEffect(() => {
    if (complete) confirmation.current?.focus()
  }, [complete])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Errors = {}
    if (!validName(name.current?.value ?? '')) next.name = 'Укажите имя буквами.'
    if (!validPhone(phone.current?.value ?? '')) next.phone = 'Введите номер в формате +7 (XXX) XXX-XX-XX.'
    setErrors(next)
    if (next.name || next.phone) {
      const firstInvalid = next.name ? name : phone
      firstInvalid.current?.focus()
      return
    }
    event.currentTarget.reset()
    setComplete(true)
  }

  return (
    <dialog ref={dialog} className="booking" aria-labelledby="booking-title" onClose={onClose}>
      <div className="booking-inner">
        <button className="icon-button dialog-close" type="button" aria-label="Закрыть форму" onClick={() => dialog.current?.close()}>×</button>
        {complete ? (
          <div className="confirmation">
            <span className="check" aria-hidden="true">✓</span>
            <h2 id="booking-title" tabIndex={-1} ref={confirmation}>Демонстрационная форма проверена</h2>
            <p>Данные не отправлены и не сохранены. В рабочей версии сайта заявка будет передана администратору клиники.</p>
            <button className="button primary" onClick={() => dialog.current?.close()}>Закрыть</button>
          </div>
        ) : (
          <>
            <h2 id="booking-title">Запись на приём</h2>
            <p className="muted">Демонстрационная форма. Данные не отправляются.</p>
            <form autoComplete="off" noValidate onSubmit={submit}>
              <label htmlFor="patient-name">Имя</label>
              <input id="patient-name" ref={name} required maxLength={100} placeholder="Например, Анна" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} onChange={() => errors.name && setErrors({ ...errors, name: undefined })} />
              {errors.name && <p role="alert" className="field-error" id="name-error">{errors.name}</p>}
              <label htmlFor="patient-phone">Телефон</label>
              <input id="patient-phone" ref={phone} type="tel" required maxLength={32} placeholder="+7 (___) ___-__-__" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} onChange={() => errors.phone && setErrors({ ...errors, phone: undefined })} />
              {errors.phone && <p role="alert" className="field-error" id="phone-error">{errors.phone}</p>}
              <label htmlFor="service-choice">Услуга <span>· необязательно</span></label>
              <select id="service-choice" defaultValue={selection.service ?? ''}>
                <option value="">Помогите выбрать</option>
                {bookingOptions.map(service => <option key={service.id} value={service.id}>{service.name}</option>)}
              </select>
              <label htmlFor="doctor-choice">Врач <span>· необязательно</span></label>
              <select id="doctor-choice" defaultValue={selection.doctor ?? ''}>
                <option value="">Любой врач</option>
                {doctors.map(doctor => <option key={doctor.id} value={doctor.id}>{doctor.name} — {doctor.specialty}</option>)}
              </select>
              <button className="button primary submit" type="submit">Проверить заявку <span aria-hidden="true">↗</span></button>
            </form>
          </>
        )}
      </div>
    </dialog>
  )
}
