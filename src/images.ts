export type Photo = { src: string; small: string; alt: string; width: number; height: number }

function photo(key: string, alt: string, width = 1440, height = 1080): Photo {
  return { src: import.meta.env.BASE_URL + 'images/' + key + '.webp', small: import.meta.env.BASE_URL + 'images/' + key + '-small.webp', alt, width, height }
}

export const images = {
  referenceHero: photo('hero-reference', 'Иллюстративный портрет стоматолога в зелёной форме в кабинете', 918, 835),
  hero: photo('hero', 'Иллюстративный портрет врача в светлом стоматологическом кабинете'),
  editorial: photo('hero-editorial', 'Иллюстративный портрет стоматолога в светлом жакете за столом для консультаций'),
  whiteCoat: photo('clinic-white-coat', 'Иллюстративный портрет стоматолога в белом халате рядом со стоматологическим креслом', 1280, 853),
  signature: photo('hero-signature', 'Иллюстративный портрет стоматолога в зелёной форме в кабинете'),
  hygiene: photo('hygiene', 'Иллюстрация приёма: гигиенист рядом с пациентом в стоматологическом кресле'),
  reception: photo('reception', 'Иллюстрация зоны ожидания с ресепшеном из светлого дуба и шалфейной обивкой'),
  operatory: photo('operatory', 'Иллюстрация светлого кабинета со стоматологической установкой и смотровой лампой'),
  detail: photo('detail', 'Иллюстрация деталей интерьера: дуб, рифлёное стекло и травертин', 1080, 1440),
  family: photo('family', 'Иллюстрация консультации: врач беседует с ребёнком и родителем'),
  anna: import.meta.env.BASE_URL + 'images/anna-portrait.webp',
  maxim: import.meta.env.BASE_URL + 'images/maxim-portrait.webp',
  maria: import.meta.env.BASE_URL + 'images/maria-portrait.webp',
  elena: import.meta.env.BASE_URL + 'images/elena-portrait.webp',
  ilya: import.meta.env.BASE_URL + 'images/ilya-portrait.webp',
}
