export const site = {
  name: "Артём Колпаков",
  role: "Backend Python Программист",
  title: "Артём Колпаков",
  telegramLabel: "t.me/artem_kolpakov",
  telegramHref: "https://t.me/artem_kolpakov",
  email: "temakolpakov@gmail.com",
  emailHref: "mailto:temakolpakov@gmail.com",
  year: 2026,
} as const;

export const aboutPoints = [
  "Меня зовут Артём Колпаков, я программист",
  "Мой опыт — 6 лет, в моем портфолио более 50 проектов разной сложности",
  "Пишу на Python: создаю telegram-ботов и занимаюсь backend-разработкой.",
] as const;

export const aboutLong = [
  "Привет! Меня зовут Артём Колпаков, я программист-фрилансер. Основное направление моей деятельности — разработка программного обеспечения на языке Python. Более пяти лет я занимаюсь созданием Telegram-ботов и backend-разработкой.",
  "Мой опыт включает в себя работу над более чем 50 проектами разной сложности. Я увлечен созданием инновационных решений, которые помогают автоматизировать процессы, повышать эффективность и улучшать пользовательский опыт.",
  "Я стремлюсь к качественному и профессиональному подходу к каждому проекту, обеспечивая надежность, функциональность и безопасность создаваемых приложений.",
  "Буду рад воплотить в жизнь ваши идеи и помочь в реализации ваших проектов. Свяжитесь со мной, и давайте вместе создадим нечто удивительное!",
] as const;

export const services = [
  {
    title: "Разработка ботов в Телеграм",
    text: "Я разрабатываю ботов для телеграма любой сложности",
    example: "Запись на волейбол",
    projectSlug: "volleyball",
  },
  {
    title: "Backend разработка",
    text: "Я разрабатываю backend для ваших проектов",
    example: "Интернет-магазин Casher",
    projectSlug: "casher",
  },
  {
    title: "Админ-панели",
    text: "Я разрабатываю админ-панели для ваших проектов",
    example: "Веб-панель для управления контентом",
    projectSlug: "content-panel",
  },
] as const;

export const stack = [
  { name: "Python", note: "Мой язык программирования", logo: "/logos/python_logo.png" },
  { name: "Aiogram", note: "Библиотека", logo: "/logos/aiogram_logo.png" },
  { name: "Django", note: "Web framework", logo: "/logos/django_logo.png" },
  { name: "Flask", note: "Web framework", logo: "/logos/flask_logo.png" },
  { name: "FastAPI", note: "Web framework", logo: "/logos/fastapi_logo.svg" },
  { name: "SQL", note: "Базы данных", logo: "/logos/sql_logo.png" },
  { name: "Docker", note: "Система развертывания", logo: "/logos/docker_logo.png" },
  { name: "Git", note: "Хранилище кода", logo: "/logos/git_logo.png" },
  { name: "HTML/CSS/JS", note: "Веб-разработка", logo: "/logos/html_css_logo.png" },
] as const;
