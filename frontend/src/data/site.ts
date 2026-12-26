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
  'Сбер',
  'МТС',
  'КРОК',
  'ITFB',
  '2x2',
  'Casher',
  'АБЦ-ДЦ',
  'Broker Capital',
] as const

export type Work = {
  id: string
  title: string
  text: string
}

export const works: Work[] = [
  {
    id: 'analyses',
    title: 'Расшифровка анализов',
    text: 'Файлы, показатели, текст и PDF.',
  },
  {
    id: 'comics',
    title: 'Платформа комиксов',
    text: 'Каталог, главы, подписки и оплата.',
  },
  {
    id: 'znanie',
    title: 'Школа «Знание»',
    text: 'Расписание, счета, ученики. Эквайринг Т-Банка.',
  },
  {
    id: 'casher',
    title: 'Магазин одежды Casher',
    text: 'Заказы, склад, СДЭК и Почта России.',
  },
  {
    id: 'saas',
    title: 'SaaS описаний',
    text: 'Карточки для Wildberries и Ozon.',
  },
  {
    id: 'rosaville',
    title: 'Разбор контента Rosaville',
    text: 'Паттерны и рекомендации.',
  },
  {
    id: 'wallet',
    title: 'Криптокошелёк',
    text: 'Балансы на стороне сервиса и отдельная подпись.',
  },
  {
    id: 'mts',
    title: 'Именные новогодние видео для МТС',
    text: 'Backend роликов с именем.',
  },
  {
    id: 'croc',
    title: 'Бот «ИТ-каникулы» для КРОК',
    text: 'Квиз, промокод и розыгрыш.',
  },
  {
    id: 'itfb',
    title: 'Проверка резюме для ITFB',
    text: 'Резюме уходит в модель.',
  },
  {
    id: 'dc',
    title: 'Поддержка дата-центра',
    text: 'Обращения и доступ в ЦОД.',
  },
  {
    id: 'mcp',
    title: 'MCP-сервер к CRM',
    text: 'Агент ходит в CRM через этот сервер.',
  },
  {
    id: 'crm',
    title: 'Внутренняя CRM',
    text: 'Сотрудники, партнёры и территории.',
  },
  {
    id: 'configurator',
    title: 'Сайт с конфигуратором',
    text: 'Каталог и подбор для компании расходомеров.',
  },
  {
    id: 'education',
    title: 'Образовательная платформа',
    text: 'Курсы, уроки и задания.',
  },
  {
    id: 'exchange',
    title: 'Платёжный сервис обменника',
    text: 'Заказы, кошельки обмена и уведомления.',
  },
  {
    id: 'admin',
    title: 'Админка постов и рассылок',
    text: 'Посты и рассылки в одном кабинете.',
  },
  {
    id: 'parsing',
    title: 'Парсеры сайтов застройщиков',
    text: 'Сбор данных с сайтов.',
  },
  {
    id: 'reels',
    title: 'Бот генерации роликов',
    text: 'Сценарий, баланс и список роликов.',
  },
  {
    id: 'forecast',
    title: 'Бот прогнозов',
    text: 'Пользователь получает прогноз в чате.',
  },
  {
    id: 'influe',
    title: 'Платёжный бот сообщества',
    text: 'Тарифы, оплата и рассылки.',
  },
]

export type WorkPack = {
  id: string
  title: string
  items: Work[]
}

export const workPacks: WorkPack[] = [
  {
    id: 'shops',
    title: 'Магазины',
    items: [
      {
        id: 'casher-shop',
        title: 'Магазин одежды Casher',
        text: 'Заказы, склад и доставка.',
      },
      {
        id: 'flowers',
        title: 'Покупка и доставка букетов',
        text: 'Город, цена и дата.',
      },
    ],
  },
  {
    id: 'bots',
    title: 'Боты',
    items: [
      {
        id: 'sber-tomsk',
        title: 'Поощрение сотрудников Сбера, Томск',
        text: 'Баллы сотрудникам.',
      },
      {
        id: 'sber-altai',
        title: 'Поощрение сотрудников Сбера, Алтай',
        text: 'Баллы сотрудникам.',
      },
      {
        id: 'tables',
        title: 'Бронь столов',
        text: 'Выбор адреса и бронь в чате.',
      },
      {
        id: 'astro',
        title: 'Бот астрологии',
        text: 'Натальная карта, вопросы и оплата.',
      },
      {
        id: 'club',
        title: 'Оплата доступа в закрытый клуб',
        text: 'Оплата и вход в клуб.',
      },
      {
        id: 'volley',
        title: 'Запись на волейбол',
        text: 'Игры, оплата и свои записи.',
      },
      {
        id: 'tests',
        title: 'Тесты сотрудников Broker Capital',
        text: 'Две части и порог прохождения.',
      },
      {
        id: 'hacking',
        title: 'Образовательный бот к сериалу',
        text: 'Уроки и тексты эфира, 2x2.',
      },
      {
        id: 'dreamers',
        title: 'Бот и сервис Dreamers',
        text: 'Backend и бот.',
      },
      {
        id: 'coinup',
        title: 'Игровой бот CoinUp',
        text: 'Счета и история оплат.',
      },
    ],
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
    alt: 'Металлический курсор из четырёх слоёв: сайт, заявка и база собираются в одну стрелку',
  },
  clients: {
    alt: 'Три металлические фигурки заказчиков',
  },
  works: {
    alt: 'Металлическая рамка с двумя окнами: форма, таблица и чат',
  },
  skills: {
    alt: 'Металлические скобки кода',
  },
  contact: {
    alt: 'Металлический конверт и курсор поверх него',
  },
}
