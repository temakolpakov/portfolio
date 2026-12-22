import heroCursor from '../assets/art/hero-cursor.png'
import clientsFigures from '../assets/art/clients-figures.png'
import worksStack from '../assets/art/works-stack.png'
import skillsCode from '../assets/art/skills-code.png'
import contactMail from '../assets/art/contact-mail.png'

export const contacts = {
  telegramLabel: 't.me/artem_kolpakov',
  telegramHref: 'https://t.me/artem_kolpakov',
  emailLabel: 'temakolpakov@gmail.com',
  emailHref: 'mailto:temakolpakov@gmail.com',
}

export const nav = [
  { href: '#skills', label: 'Услуги' },
  { href: '#works', label: 'Работы' },
  { href: '#about', label: 'Обо мне' },
  { href: '#contact', label: 'Связаться' },
] as const

export const clients = [
  {
    id: '01',
    title: 'Интернет-магазины',
    text: 'Каталоги и оформление заказов',
  },
  {
    id: '02',
    title: 'Компании в сфере услуг',
    text: 'Онлайн-запись и напоминания',
  },
  {
    id: '03',
    title: 'Веб-студии',
    text: 'Разработка сайтов по макетам',
  },
] as const

export type Work = {
  id: string
  tab: string
  task: string
  work: string
  result: string
}

export const works: Work[] = [
  {
    id: 'site-leads',
    tab: 'Заявки с сайта',
    task: 'Переносить заявки с сайта в таблицу без ручного ввода.',
    work: 'Связал форму на сайте с таблицей и настроил уведомления в чате.',
    result: 'Заявка сразу попадает в таблицу, а менеджер получает сообщение в чате.',
  },
  {
    id: 'booking',
    tab: 'Онлайн-запись',
    task: 'Принимать запись без звонков и ручного согласования времени.',
    work: 'Собрал форму записи и связал её с календарём и напоминанием.',
    result: 'Клиент сам выбирает время, а напоминание уходит без ручной отправки.',
  },
  {
    id: 'catalog',
    tab: 'Каталог',
    task: 'Показывать товары и принимать заказ без переписки в чате.',
    work: 'Собрал каталог и оформление заказа на сайте.',
    result: 'Заказ приходит сразу, без ручного переноса из переписки.',
  },
]

export const skills = [
  {
    id: 'sites',
    title: 'Разрабатывать сайты',
    text: 'Делаю лендинги и интернет-магазины. Адаптирую страницы под телефон.',
  },
  {
    id: 'apps',
    title: 'Создавать приложения',
    text: 'Собираю сервисы, которыми пользуются с телефона и из браузера.',
  },
  {
    id: 'connect',
    title: 'Связывать сервисы',
    text: 'Соединяю форму, таблицу и чат, чтобы данные не переносили руками.',
  },
  {
    id: 'automate',
    title: 'Автоматизировать задачи',
    text: 'Убираю повторяющиеся шаги, которые сейчас делают вручную.',
  },
] as const

export const art = {
  hero: {
    src: heroCursor,
    alt: 'Разобранный металлический курсор из четырёх слоёв: сайт, заявка и база',
  },
  clients: {
    src: clientsFigures,
    alt: 'Три металлические фигурки заказчиков на оранжевой пластине',
  },
  works: {
    src: worksStack,
    alt: 'Три пластины: форма, таблица и чат',
  },
  skills: {
    src: skillsCode,
    alt: 'Металлические скобки кода над оранжевой пластиной',
  },
  contact: {
    src: contactMail,
    alt: 'Металлический конверт и разобранный курсор',
  },
}
