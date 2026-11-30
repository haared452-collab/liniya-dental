import { images } from './images'

export const clinic = {
  name: 'LINIYA DENTAL',
  hours: 'Пн–Вс, 09:00–20:00',
  address: 'Адрес добавит клиника',
  route: { label: 'Построить маршрут', href: '' },
  phone: { label: 'Позвонить в клинику', href: '' },
  messenger: { label: 'Написать в мессенджер', href: '' },
}

export const hygieneId = 'hygiene'

export const services = [
  { id: 'treatment', name: 'Лечение зубов', description: 'Осмотр, диагностика и лечение кариеса с обсуждением каждого этапа.', photo: images.operatory },
  { id: hygieneId, name: 'Профессиональная гигиена', description: 'Удаление налёта и зубного камня. Рекомендации по домашнему уходу.', photo: images.hygiene },
  { id: 'children', name: 'Детский приём', description: 'Знакомство с врачом, осмотр и план дальнейших визитов для ребёнка.', photo: images.family },
  { id: 'orthodontics', name: 'Ортодонтия', description: 'Оценка прикуса у детей и взрослых и обсуждение вариантов коррекции.', photo: images.signature },
  { id: 'prosthetics', name: 'Ортопедия', description: 'Консультация по восстановлению формы и функции зубов.', photo: images.whiteCoat },
]

export const doctors = [
  { id: 'anna', name: 'Анна Воронцова', specialty: 'Стоматолог-терапевт', image: images.anna, description: 'Проводит первичный осмотр и обсуждает варианты лечения зубов.' },
  { id: 'maria', name: 'Мария Лебедева', specialty: 'Стоматолог-гигиенист', image: images.maria, description: 'Проводит профессиональную гигиену и объясняет, как подобрать домашний уход.' },
  { id: 'elena', name: 'Елена Миронова', specialty: 'Детский стоматолог', image: images.elena, description: 'Знакомит ребёнка с кабинетом и объясняет родителю, как пройдёт осмотр.' },
  { id: 'maxim', name: 'Максим Лавров', specialty: 'Стоматолог-ортодонт', image: images.maxim, description: 'Оценивает прикус и обсуждает варианты коррекции с детьми и взрослыми.' },
  { id: 'ilya', name: 'Илья Соколов', specialty: 'Стоматолог-ортопед', image: images.ilya, description: 'Обсуждает варианты восстановления зубов и этапы ортопедического лечения.' },
]

export const prices = {
  consultation: { id: 'consultation', name: 'Первичная консультация', amount: '1 500 ₽', unit: 'за приём' },
  hygiene: { id: hygieneId, name: 'Профессиональная гигиена', amount: '6 500 ₽', unit: 'за приём' },
  orthodontics: { id: 'ortho-consultation', name: 'Консультация ортодонта', amount: '2 000 ₽', unit: 'за приём' },
}

export const priceGroups = [
  { name: 'Терапия', items: [prices.consultation, { id: 'caries', name: 'Лечение кариеса', amount: 'от 5 500 ₽', unit: 'за зуб' }, { id: 'restoration', name: 'Восстановление пломбой', amount: 'от 6 800 ₽', unit: 'за зуб' }] },
  { name: 'Гигиена', items: [prices.hygiene, { id: 'hygiene-check', name: 'Консультация гигиениста', amount: '1 500 ₽', unit: 'за приём' }, { id: 'home-care', name: 'Подбор средств домашнего ухода', amount: '1 200 ₽', unit: 'за приём' }] },
  { name: 'Детский приём', items: [{ id: 'children-consultation', name: 'Консультация детского стоматолога', amount: '1 800 ₽', unit: 'за приём' }, { id: 'children-hygiene', name: 'Детская профессиональная гигиена', amount: 'от 3 500 ₽', unit: 'за приём' }, { id: 'children-caries', name: 'Лечение кариеса молочного зуба', amount: 'от 4 500 ₽', unit: 'за зуб' }] },
  { name: 'Ортодонтия', items: [prices.orthodontics, { id: 'ortho-check', name: 'Диагностический приём', amount: 'от 4 000 ₽', unit: 'за приём' }, { id: 'ortho-follow-up', name: 'Контрольный приём', amount: 'от 2 800 ₽', unit: 'за приём' }] },
  { name: 'Ортопедия', items: [{ id: 'prosthetics-consultation', name: 'Консультация ортопеда', amount: '2 000 ₽', unit: 'за приём' }, { id: 'temporary-crown', name: 'Временная коронка', amount: 'от 5 000 ₽', unit: 'за коронку' }, { id: 'ceramic-crown', name: 'Керамическая коронка', amount: 'от 29 000 ₽', unit: 'за коронку' }] },
]

export const bookingOptions = [
  { id: prices.consultation.id, name: prices.consultation.name },
  ...services,
  ...priceGroups.flatMap(group => group.items).filter(item => item.id !== prices.consultation.id && !services.some(service => service.id === item.id)),
]

export const firstVisit = [
  ['Запись', 'Выберите консультацию, направление или конкретного врача.'],
  ['Знакомство', 'Расскажите, что вас беспокоит и чего вы ждёте от визита.'],
  ['Осмотр и план', 'Врач проведёт осмотр и объяснит, какие шаги предлагает.'],
  ['Согласование', 'Обсудите стоимость и выберите удобный порядок визитов.'],
]

export const spaces = [
  { title: 'Ресепшен и зона ожидания', photo: images.reception },
  { title: 'Кабинет и оборудование', photo: images.operatory },
  { title: 'Материалы и детали', photo: images.detail },
]

export const reviewExamples = [
  'На консультации смогла задать все вопросы. План и стоимость обсудили до того, как назначили следующий визит.',
  'Сначала ребёнку показали кабинет и объяснили, что будет на осмотре. Нам дали время освоиться.',
  'После гигиены врач объяснила, как подобрать щётку и на что обратить внимание при обычном уходе.',
]

export const homeFaq = [
  ['Как проходит первый приём?', 'Врач выслушает вас, проведёт осмотр и обсудит дальнейшие шаги. План и стоимость можно уточнить до начала лечения.'],
  ['Нужно ли записываться заранее?', 'Да. При записи можно выбрать направление или врача и обсудить удобное время визита.'],
  ['Как узнать стоимость лечения?', 'В разделе «Цены» собраны примеры. Окончательную стоимость врач определяет после осмотра и обсуждения плана.'],
  ['Можно ли прийти с ребёнком?', 'Да. Выберите детский приём. Если это первое знакомство со стоматологом, скажите об этом при записи.'],
  ['Как подготовиться к консультации?', 'Вспомните вопросы, которые хотите обсудить. Если есть снимки или выписки, возьмите их с собой.'],
  ['Что делать, если я боюсь стоматологов?', 'Расскажите об этом при записи или в начале консультации. С врачом можно заранее договориться о темпе и паузах.'],
  ['Как записаться к конкретному врачу?', 'Откройте карточку специалиста и нажмите кнопку записи. Имя врача подставится в форму.'],
  ['Можно ли перенести запись?', 'В рабочей версии изменить время поможет администратор по контактам клиники.'],
]
