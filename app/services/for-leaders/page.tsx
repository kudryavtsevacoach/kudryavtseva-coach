import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Собственникам и руководителям | Надежда Кудрявцева",
  description:
    "Обучаю собственников и руководителей профессиональному управлению командой и системному делегированию.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/services/for-leaders">
      <div id="leaders" className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <Link className="text-link" href="/services/business">
              Все услуги для бизнеса
            </Link>
            <h1>Собственникам и руководителям</h1>

            <p className="preview-lead">
              Обучаю профессиональному управлению командой и системному
              делегированию. Помогаю разобрать конкретную управленческую
              ситуацию, определить, какие навыки пора развивать, и перенести
              новые способы работы в практику.
            </p>
          </div>
        </section>

        <section className="section ">
          <div className="wrap">
            <h2>Управление как профессия</h2>

            <div className="meaning-intro">
              <p>
                Опыт, который помог вам вырастить команду или бизнес, остаётся
                опорой. С новыми задачами меняется и ваша роль. Например, когда
                у руководителей направлений появляются полномочия, важно
                договориться, какие решения они могут принимать сами, а где
                по-прежнему нужно ваше участие.
              </p>

              <p>В обучении и наставничестве я работаю с четырьмя задачами.</p>
            </div>

            <div
              className="preview-grid meaning-grid process-grid"
              aria-label="Четыре задачи управленческого развития"
            >
              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  01
                </span>
                <h3>Знать</h3>

                <p>
                  Понимать управленческие принципы и инструменты, например
                  способы постановки задач и делегирования.
                </p>
              </article>

              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  02
                </span>
                <h3>Уметь</h3>

                <p>
                  Пробовать их в тренировках и симуляциях, получая обратную
                  связь на свои действия.
                </p>
              </article>

              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  03
                </span>
                <h3>Выбирать</h3>

                <p>
                  Оценивать ситуацию и решать, какой способ управления здесь
                  уместен. Где достаточно договориться о результате, а где
                  сотруднику нужна поддержка или промежуточная сверка.
                </p>
              </article>

              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  04
                </span>
                <h3>Внедрять</h3>

                <p>
                  Применять выбранный способ в работе, смотреть, что меняется, и
                  корректировать свои решения.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section preview-tint">
          <div className="wrap">
            <h2>Форматы работы</h2>

            <div className="preview-grid three formats-grid">
              <article className="preview-card">
                <h3>
                  Индивидуальный коучинг и психологическая работа для
                  собственников и топ-менеджеров
                </h3>

                <p>
                  Можно прийти с конкретной ситуацией, например если сложный
                  разговор откладывается, решения снова замыкаются на вас или
                  меняется ваша роль в компании. Разбираем, что происходит и
                  какой шаг вы готовы сделать.
                </p>

                <div className="actions">
                  <Link className="btn" href="/contacts">
                    Обсудить запрос
                  </Link>
                </div>
              </article>

              <article className="preview-card">
                <h3>Диагностика управленческих компетенций</h3>

                <p>
                  Рабочая симуляция, в которой можно увидеть себя в роли
                  руководителя. По её итогам вы получаете обратную связь, карту
                  шести компетенций и рекомендации по развитию.
                </p>

                <div className="actions">
                  <Link className="btn" href="/diagnostics">
                    Подробнее о диагностике
                  </Link>
                </div>
              </article>

              <article className="preview-card">
                <h3>
                  «Руководитель-лидер» · Партнёрская программа AGPromotion
                </h3>

                <p>
                  Программа развития навыков управления командой и системного
                  делегирования. Я веду обучение как партнёр AGPromotion.
                </p>

                <div className="actions">
                  <Link className="btn" href="/programs/rukovoditel-lider">
                    Подробнее о программе
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="section service-next"
          aria-labelledby="leaders-next"
        >
          <div className="wrap service-next-card">
            <h2 id="leaders-next">
              Когда хочется пересмотреть свою роль в бизнесе
            </h2>

            <p>
              Если вопрос шире конкретной управленческой задачи и вам важно
              понять, каким вы хотите видеть следующий этап жизни и работы, с
              этим можно прийти в индивидуальный формат «Итоги. Фокус.
              Стратегия».
            </p>

            <div className="actions">
              <Link
                className="btn service-next-secondary"
                href="/programs/peresborka"
              >
                О формате «Итоги. Фокус. Стратегия»
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
