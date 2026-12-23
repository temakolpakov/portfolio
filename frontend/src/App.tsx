import { useState } from 'react'
import { Figure } from './components/Figure'
import { Header } from './components/Header'
import { Motion } from './components/Motion'
import { ArrowDown, ArrowUpRight, MailIcon, TelegramIcon } from './components/Icons'
import { assemblies } from './data/assembly'
import { art, clients, contacts, skills, works } from './data/site'

export default function App() {
  const [workId, setWorkId] = useState(works[0].id)
  const [skillId, setSkillId] = useState<string>(skills[0].id)
  const currentWork = works.find((item) => item.id === workId) ?? works[0]

  return (
    <>
      <Header />
      <Motion />
      <main>
        <div className="track" id="about">
          <section className="section hero">
            <div className="hero__copy">
              <p className="kicker">[ Независимый программист ]</p>
              <h1>Разработка сайтов и приложений</h1>
              <p className="lead lead--desktop">
                Соединяю ваши сервисы, чтобы заявки не приходилось переносить вручную.
              </p>
              <p className="lead lead--mobile">
                Я программист. Соединяю ваши сервисы, чтобы заявки не приходилось переносить вручную.
              </p>
              <div className="actions actions--desktop">
                <a className="btn btn--primary" href="#contact">
                  Обсудить задачу
                  <ArrowUpRight />
                </a>
                <a className="btn btn--ghost" href="#works">
                  Смотреть работы
                  <ArrowDown />
                </a>
              </div>
            </div>
            <Figure
              assembly={assemblies.hero}
              alt={art.hero.alt}
              callouts={[
                { label: 'Сайт', side: 'left', top: '34%' },
                { label: 'Заявка', side: 'right', top: '26%' },
                { label: 'База', side: 'left', top: '74%' },
              ]}
            />
            <div className="actions actions--mobile">
              <a className="btn btn--primary" href="#contact">
                Обсудить задачу
                <ArrowUpRight />
              </a>
              <a className="btn btn--ghost" href="#works">
                Смотреть работы
                <ArrowDown />
              </a>
            </div>
          </section>
        </div>

        <div className="track" id="clients">
          <section className="section split">
            <div className="split__head">
              <p className="kicker">[ Клиенты ]</p>
              <h2>С кем работал</h2>
            </div>
            <Figure
              assembly={assemblies.clients}
              alt={art.clients.alt}
              callouts={[
                { label: '01', side: 'left', top: '48%' },
                { label: '02', side: 'right', top: '14%' },
                { label: '03', side: 'right', top: '54%' },
              ]}
            />
            <div className="split__body">
              <ol className="client-list">
                {clients.map((client) => (
                  <li key={client.id}>
                    <span>{client.id}</span>
                    <div>
                      <h3>{client.title}</h3>
                      <p>{client.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a className="btn btn--ghost" href="#works">
                Смотреть работы
                <ArrowDown />
              </a>
            </div>
          </section>
        </div>

        <div className="track" id="works">
          <section className="section split">
            <div className="split__head">
              <p className="kicker">[ Примеры работ ]</p>
              <h2>Что делал</h2>
              <div className="tabs" role="tablist" aria-label="Примеры работ">
                {works.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === currentWork.id}
                    className={item.id === currentWork.id ? 'is-active' : undefined}
                    onClick={() => setWorkId(item.id)}
                  >
                    {item.tab}
                  </button>
                ))}
              </div>
            </div>
            <Figure
              assembly={assemblies.works}
              alt={art.works.alt}
              callouts={[
                { label: 'Форма', side: 'left', top: '28%' },
                { label: 'Чат', side: 'left', top: '70%' },
                { label: 'Таблица', side: 'right', top: '56%' },
              ]}
            />
            <div className="split__body">
              <ol className="steps">
                <li>
                  <h3>Задача</h3>
                  <p>{currentWork.task}</p>
                </li>
                <li>
                  <h3>Работа</h3>
                  <p>{currentWork.work}</p>
                </li>
                <li>
                  <h3>Результат</h3>
                  <p>{currentWork.result}</p>
                </li>
              </ol>
            </div>
          </section>
        </div>

        <div className="track" id="skills">
          <section className="section split">
            <div className="split__head">
              <p className="kicker">[ Услуги ]</p>
              <h2>Что умею</h2>
            </div>
            <Figure
              assembly={assemblies.skills}
              alt={art.skills.alt}
              callouts={[
                { label: 'Вёрстка', side: 'left', top: '24%' },
                { label: 'Данные', side: 'left', top: '76%' },
                { label: 'Логика', side: 'right', top: '46%' },
              ]}
            />
            <div className="split__body">
              <div className="skills">
                {skills.map((skill) => {
                  const open = skill.id === skillId
                  return (
                    <div key={skill.id} className={open ? 'skill is-open' : 'skill'}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setSkillId(open ? '' : skill.id)}
                      >
                        <span>{skill.title}</span>
                        <span className="skill__mark" aria-hidden="true">
                          {open ? '−' : '+'}
                        </span>
                      </button>
                      {open ? <p>{skill.text}</p> : null}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        </div>

        <div className="track" id="contact">
          <section className="section split">
            <div className="split__head">
              <p className="kicker">[ Связаться ]</p>
              <h2>Контакты</h2>
              <p className="lead">
                Расскажите, что хотите сделать. Если есть макет, пришлите ссылку.
              </p>
            </div>
            <Figure
              assembly={assemblies.contact}
              alt={art.contact.alt}
              callouts={[
                { label: 'Почта', side: 'left', top: '20%' },
                { label: 'Чат', side: 'right', top: '48%' },
              ]}
            />
            <div className="split__body">
              <div className="contact-actions">
                <a className="btn btn--primary btn--wide" href={contacts.telegramHref}>
                  <TelegramIcon />
                  <span>{contacts.telegramLabel}</span>
                  <ArrowUpRight />
                </a>
                <a className="btn btn--ghost btn--wide" href={contacts.emailHref}>
                  <MailIcon />
                  <span>{contacts.emailLabel}</span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
