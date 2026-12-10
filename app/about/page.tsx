import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Обо мне | Надежда Кудрявцева",
  description:
    "Профессиональный опыт, подход к работе и публикации Надежды Кудрявцевой.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/about">
      <div id="about-page" className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap about-profile">
            <div>
              <h1>Надежда Кудрявцева</h1>

              <p className="preview-lead">
                Психолог · AQ-бизнес-коуч · Бизнес-тренер
              </p>

              <p>
                Меня зовут Надежда Кудрявцева. Я понимаю бизнес изнутри — с
                цифрами, процессами и людьми. За плечами 10 лет в экономике, 5
                лет в управлении IT-командами и 7 лет в обучении взрослых.
              </p>

              <p>
                Я пришла в коучинг и психологию не из теории. Я прошла через
                собственные точки переосмысления — и знаю, как это работает на
                практике.
              </p>

              <div className="actions">
                <a
                  className="btn primary"
                  href="https://www.b17.ru/nadiya_coach/#contact"
                >
                  Вопрос Надежде
                </a>
              </div>
            </div>

            <Image
              src="/photos/about/nadezhda-about.jpg"
              alt="Надежда Кудрявцева — AQ бизнес-коуч"
              width={800}
              height={1000}
              sizes="(max-width: 660px) 290px, 300px"
            />
          </div>
        </section>

        <section
          className="section preview-tint editorial-approach"
          id="approach"
        >
          <div className="wrap">
            <div className="approach-head">
              <p className="eyebrow">Как я работаю</p>

              <div className="approach-title">
                <h2>Реализация себя в жизни и деятельности</h2>

                <p className="approach-subtitle">
                  Внимание к человеку. Связь с практикой.
                </p>
              </div>

              <div className="meaning-intro">
                <p>
                  Бывает, что работа или бизнес развиваются, а вам хочется
                  заново понять, какое место они занимают в вашей жизни. Бывает
                  и так, что направление ясно, но для следующего шага нужны
                  другие способы управления и работы с командой. Тогда мы ищем,
                  как воплотить решение на практике — например, по-другому
                  распределить ответственность в команде.
                </p>

                <p>
                  В своей практике я соединяю психологию, коучинг,
                  профессиональное управление и обучение взрослых. Помогаю
                  понять, что для вас важно сейчас, выбрать направление и
                  освоить способы действия, которые помогут воплотить решение.
                </p>

                <p>
                  Сейчас я исследую, как психологическая безопасность влияет на
                  обучение взрослых и работу команд. В практике это означает
                  создавать условия, в которых можно задавать вопросы, пробовать
                  новое, обсуждать ошибки и разногласия с уважением друг к
                  другу, чтобы расти, получать результаты и менять качество
                  жизни.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section preview-tint">
          <div className="wrap">
            <h2>Практический опыт</h2>

            <dl className="about-stats">
              <div>
                <dt>лет в экономике и финансах</dt>

                <dd>10+</dd>
              </div>

              <div>
                <dt>лет в управлении IT</dt>

                <dd>5+</dd>
              </div>

              <div>
                <dt>лет в обучении взрослых</dt>

                <dd>7+</dd>
              </div>

              <div>
                <dt>
                  руководителей обучились на программе «Руководитель-лидер»
                </dt>

                <dd>100+</dd>
              </div>

              <div>
                <dt>
                  участников прошли оценку компетенций методом Ассессмент-центра
                </dt>

                <dd>200+</dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          className="section"
          aria-labelledby="about-credentials about-publications"
        >
          <div className="wrap about-credentials-grid">
            <div className="about-credentials">
              <h2 id="about-credentials">Образование и регалии</h2>

              <ul className="service-list">
                <li>Психолог-аналитик</li>

                <li>
                  Дипломированный AQ бизнес-коуч, Институт адаптивного
                  интеллекта
                </li>

                <li>
                  Тренер-наставник AGP, Академия профессионального управления
                  (Артём Губарец)
                </li>

                <li>Высшее экономическое и педагогическое образование</li>

                <li>
                  Профпереподготовка: бизнес-тренер, коуч, психолог-консультант
                </li>

                <li>
                  Призёр Всероссийского конкурса «Мастер бизнес-тренинга 2025»,
                  диплом 2 степени, от Ассоциации бизнес-тренеров РФ
                </li>

                <li>Авторизованный участник Союза РПЧ</li>

                <li>Финалист Международного Конкурса Мастер Спикер, 2026</li>
              </ul>
            </div>

            <div className="about-publications">
              <h2 id="about-publications">Публикации</h2>

              <div className="preview-grid">
                <article className="direction preview-card">
                  <h3>«Инсайты бизнеса. Вместо советов»</h3>

                  <p>
                    В сборнике 2025 года опубликована статья, которую я написала
                    в соавторстве.
                  </p>

                  <div className="actions">
                    <a
                      className="btn"
                      href="https://www.chitai-gorod.ru/product/insajty-biznesa-vmesto-sovetov-3147995"
                    >
                      Книга в «Читай-городе»
                    </a>{" "}
                    <a
                      className="btn"
                      href="https://www.ozon.ru/product/insayty-biznesa-5518442193/"
                    >
                      Книга на Ozon
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section preview-tint">
          <div className="wrap">
            <h2>Благодарю за доверие</h2>

            <div className="about-logos">
              <Image
                src="/photos/clients/federatsiya.png"
                alt="Федерация"
                width={419}
                height={120}
              />

              <Image
                src="/photos/clients/autolife-logistic.png"
                alt="AUTOLIFE logistic"
                width={292}
                height={117}
              />

              <Image
                src="/photos/clients/uds-oil.png"
                alt="UDS OIL"
                width={138}
                height={138}
              />

              <Image
                src="/photos/clients/poleznye-lyudi.png"
                alt="Полезные люди"
                width={135}
                height={127}
              />

              <Image
                src="/photos/clients/green-cosmetics.png"
                alt="Green Cosmetics"
                width={200}
                height={189}
              />

              <Image
                src="/photos/clients/it-opt18.png"
                alt="IT opt18"
                width={280}
                height={120}
              />
            </div>
          </div>
        </section>

        <section
          className="section about-formats"
          aria-labelledby="about-formats-heading"
        >
          <div className="wrap">
            <figure
              className="strategy-diagram"
              aria-labelledby="strategy-title"
            >
              <h2 id="strategy-title">Личная и профессиональная стратегия</h2>

              <div className="strategy-circles">
                <div className="strategy-circle strategy-personal">
                  <h3>Личная стратегия</h3>

                  <ul>
                    <li>Ценности</li>

                    <li>Потребности</li>

                    <li>Мотивы</li>

                    <li>Желания</li>

                    <li>Смыслы</li>
                  </ul>
                </div>

                <p className="strategy-overlap">Синхронизация</p>

                <div className="strategy-circle strategy-professional">
                  <h3>Профессиональная стратегия</h3>

                  <ul>
                    <li>Цели</li>

                    <li>Компетенции</li>

                    <li>Действия</li>
                  </ul>
                </div>
              </div>

              <figcaption>Реализация себя в жизни и деятельности</figcaption>
            </figure>

            <h2 id="about-formats-heading">Два формата работы</h2>

            <div className="preview-grid meaning-grid approach-routes">
              <article className="preview-card">
                <h3>Чего я хочу от следующего этапа жизни и работы?</h3>

                <p>
                  В формате «Итоги. Фокус. Стратегия» мы осмысляем пройденный
                  путь, сверяемся с вашими сегодняшними приоритетами и
                  определяем, куда двигаться дальше.
                </p>

                <div className="actions">
                  <Link className="btn " href="/programs/peresborka">
                    О формате работы
                  </Link>
                </div>
              </article>

              <article className="preview-card">
                <h3>
                  Что мне нужно развить как руководителю для задач, которые
                  передо мной стоят?
                </h3>

                <p>
                  Диагностика помогает увидеть, как вы действуете в
                  управленческих ситуациях, на какие навыки уже можете опереться
                  и какие стоит развивать в первую очередь.
                </p>

                <div className="actions">
                  <Link className="btn " href="/diagnostics">
                    О диагностике
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section service-next">
          <div className="wrap service-next-card">
            <h2>Обсудим ваш запрос?</h2>

            <p>
              Расскажите, с чем вы хотите разобраться. Вместе определим, с чего
              начать.
            </p>

            <div className="actions">
              <Link className="btn primary" href="/contacts">
                Обсудить запрос
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
