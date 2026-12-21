export type Project = {
  slug: string;
  name: string;
  summary: string;
  features: string[];
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "mts",
    name: "Новогодний проект для МТС",
    summary: "Бэкенд сервиса с именными поздравлениями детей с Новым годом.",
    features: ["Именные поздравления", "Просмотр своего поздравления"],
    cover: "/images/mts_title.png",
    coverAlt: "Обложка новогоднего проекта для МТС",
    gallery: [],
  },
  {
    slug: "sber",
    name: "Система поощрения сотрудников СБЕР",
    summary: "Сотрудники читают новости компании и получают награды за достижения.",
    features: [
      "Просмотр новостей компании",
      "Поощрение сотрудников за активность и достижения",
      "Просмотр своих достижений",
      "Рейтинг сотрудников",
    ],
    cover: "/images/sber_title.jpg",
    coverAlt: "Обложка системы поощрения сотрудников СБЕР",
    gallery: [],
  },
  {
    slug: "volleyball",
    name: "Запись на волейбол",
    summary: "В Telegram-боте можно выбрать тренировку, записаться и оплатить участие.",
    features: [
      "Запись на тренировки",
      "Оплата тренировок",
      "Просмотр расписания тренировок",
      "Просмотр своих записей",
      "Отмена записи",
    ],
    cover: "/images/volleyball_title.jpg",
    coverAlt: "Обложка бота записи на волейбол",
    gallery: [
      { src: "/images/volleyball_1.PNG", alt: "Экран бота: подтверждение записи на игру" },
      { src: "/images/volleyball_2.PNG", alt: "Экран бота: список созданных игр" },
    ],
  },
  {
    slug: "dreamers",
    name: "Web3 проект Dreamers",
    summary: "Web3-платформа с игровой механикой для аудитории более 200 тысяч человек.",
    features: ["Геймификация действий пользователей", "Раскрутка новых продуктов"],
    cover: "/images/dreamers_title.jpeg",
    coverAlt: "Обложка проекта Dreamers",
    gallery: [],
  },
  {
    slug: "2x2",
    name: "Проект для мультсериала 2x2",
    summary: "Telegram-бот с тестами для зрителей мультсериала.",
    features: [
      "Развлекательные тесты",
      "Просмотр рейтинга",
      "Просмотр своих результатов",
      "Повышение вовлеченности пользователей",
    ],
    cover: "/images/2x2_title.jpg",
    coverAlt: "Обложка проекта для мультсериала 2x2",
    gallery: [],
  },
  {
    slug: "casher",
    name: "Интернет-магазин Casher",
    summary: "Бэкенд интернет-магазина одежды cashercollection.com.",
    features: [
      "Продажа товаров бренда",
      "Полноценная админ-панель",
      "Интеграция с МойСклад, СДЭК, Почтой России и amoCRM",
    ],
    cover: "/images/casher_title.svg",
    coverAlt: "Логотип интернет-магазина Casher",
    gallery: [],
  },
  {
    slug: "krok",
    name: "ИТ-каникулы с КРОК",
    summary: "Бот для розыгрыша купонов и скидок на мероприятии КРОК.",
    features: ["Розыгрыш промокодов", "Запись на спартакиаду", "Информация о мероприятии"],
    cover: "/images/krok_title.jpg",
    coverAlt: "Обложка бота ИТ-каникулы с КРОК",
    gallery: [],
  },
  {
    slug: "lina-dianova",
    name: "Телеграм-канал Лины Диановой",
    summary: "Telegram-бот для покупки доступа к каналу блогера.",
    features: ["Оплата доступа", "Просмотр контента", "Просмотр своих покупок", "Рассылки"],
    cover: "/images/linadianova_title.jpg",
    coverAlt: "Обложка бота доступа в канал Лины Диановой",
    gallery: [],
  },
  {
    slug: "content-panel",
    name: "Веб-панель для управления контентом",
    summary: "Админ-панель для работы с публикациями и статистикой.",
    features: [
      "Просмотр статистики",
      "Управление контентом",
      "Просмотр пользователей",
      "Просмотр контента",
    ],
    cover: "/images/admin_title.png",
    coverAlt: "Обложка веб-панели управления контентом",
    gallery: [],
  },
  {
    slug: "astrology",
    name: "Астрологические услуги",
    summary: "Telegram-бот для связи с астрологом.",
    features: [
      "Задать вопрос астрологу лично",
      "Создание натальной карты",
      "Проверка совместимости",
      "Гороскоп",
    ],
    cover: "/images/astrology_title.jpg",
    coverAlt: "Обложка бота астрологических услуг",
    gallery: [],
  },
  {
    slug: "flowers",
    name: "Покупка цветов",
    summary: "Telegram-бот для заказа цветов с доставкой.",
    features: [
      "Просмотр каталога",
      "Оплата заказа",
      "Просмотр своих заказов",
      "Отслеживание заказа",
    ],
    cover: "/images/tgflower_title.jpg",
    coverAlt: "Обложка бота покупки цветов",
    gallery: [],
  },
  {
    slug: "diets",
    name: "Подбор рациона питания",
    summary: "Telegram-бот подбирает рацион и рецепты на каждый день.",
    features: [
      "Подбор индивидуального рациона питания",
      "Просмотр своего рациона",
      "Простые рецепты на каждый день",
    ],
    cover: "/images/diets_title.jpg",
    coverAlt: "Обложка бота подбора рациона питания",
    gallery: [],
  },
  {
    slug: "staff-tests",
    name: "Система оценки знаний сотрудников",
    summary: "Оценка знаний сотрудников риелтерской компании.",
    features: ["Прохождение тестов", "Просмотр своих результатов", "Повышение квалификации"],
    cover: "/images/tests_title.jpg",
    coverAlt: "Обложка системы оценки знаний сотрудников",
    gallery: [],
  },
  {
    slug: "civil",
    name: "Бронирование столов в ресторане",
    summary: "Telegram-бот показывает свободные столики и принимает бронирования.",
    features: [
      "Просмотр свободных столиков",
      "Бронирование столика",
      "Просмотр своих бронирований",
      "Отмена бронирования",
      "Выбор конкретного столика",
    ],
    cover: "/images/civil_title.jpg",
    coverAlt: "Обложка бота бронирования столов Civil",
    gallery: [],
  },
  {
    slug: "schedule",
    name: "Расписание",
    summary: "Telegram-бот с расписанием занятий в университете.",
    features: ["Просмотр расписания", "Уведомления об изменениях", "Напоминания о занятиях"],
    cover: "/images/nstu_title.png",
    coverAlt: "Обложка бота расписания",
    gallery: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
