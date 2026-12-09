import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Услуги | Надежда Кудрявцева",
  description:
    "Что для вас сейчас важнее — развить свои управленческие навыки, наладить совместную работу команды или понять, куда двигаться дальше в жизни и профессии?",
};

export default function Page() {
  return (
    <div id="services" className="nk-home preview-page">
      <section className="section preview-intro service-heading">
        <div className="wrap">
          <h1>Услуги</h1>

          <p className="preview-lead">
            Что для вас сейчас важнее — развить свои управленческие навыки,
            наладить совместную работу команды или понять, куда двигаться дальше
            в жизни и профессии?
          </p>
        </div>
      </section>

      <section
        className="section services-catalog"
        aria-label="Направления работы"
      >
        <div className="wrap">
          <div className="preview-grid three">
            <article className="direction preview-card" id="personal">
              <h2>Для частных клиентов</h2>

              <p>
                Для тех, кто проходит жизненный или профессиональный переход,
                пересматривает прежние цели и ищет новые смыслы.
              </p>

              <ul className="service-list">
                <li>
                  Индивидуальный коучинг и психологическая работа по запросу
                </li>

                <li>«Разобраться и выбрать действие» по ситуации</li>

                <li>Программа «Итоги. Фокус. Стратегия»</li>

                <li>Внедрение стратегии</li>
              </ul>

              <div className="actions">
                <Link
                  className="btn"
                  href="/services/personal-growth"
                  aria-label="Узнать подробнее: для частных клиентов"
                >
                  Узнать подробнее
                </Link>
              </div>
            </article>

            <article className="direction preview-card" id="business">
              <h2>Для собственников и руководителей</h2>

              <p>
                Сопровождаю первых лиц компании. Обучаю руководителей
                профессиональному управлению командой и системному
                делегированию.
              </p>

              <ul className="service-list">
                <li>
                  Индивидуальный коучинг и психологическая работа для
                  собственников и топ-менеджеров по запросу
                </li>

                <li>Диагностика управленческих компетенций</li>

                <li>
                  Образовательная программа по делегированию
                  «Руководитель-лидер» по методике AGPromotion
                </li>
              </ul>

              <div className="actions">
                <Link
                  className="btn"
                  href="/services/for-leaders"
                  aria-label="Узнать подробнее: для собственников и руководителей"
                >
                  Узнать подробнее
                </Link>
              </div>
            </article>

            <article className="direction preview-card" id="team-services">
              <h2>
                Для команд бизнеса, HRD и руководителей по корпоративному
                обучению
              </h2>

              <p>
                Провожу оценку компетенций, разрабатываю матрицы компетенций и
                программы развития руководителей под задачи компании.
              </p>

              <ul className="service-list">
                <li>
                  Оценка управленческих компетенций методом ассессмент-центра
                </li>

                <li>Разработка матрицы компетенций под задачи компании</li>

                <li>Практикумы и деловые игры</li>

                <li>
                  Образовательная программа по делегированию
                  «Руководитель-лидер» по методике AGPromotion
                </li>
              </ul>

              <div className="actions">
                <Link
                  className="btn"
                  href="/services/for-teams"
                  aria-label="Узнать подробнее: для команд бизнеса, hrd и руководителей по корпоративному обучению"
                >
                  Узнать подробнее
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section contact">
        <div className="wrap contact-grid">
          <div>
            <h2>Не уверены, какой формат подойдёт?</h2>

            <p>
              Расскажите, что хочется изменить и в чём сейчас трудно
              разобраться. Вместе подберём, с чего начать.
            </p>

            <div className="actions">
              <Link className="btn" href="/contacts">
                Связаться со мной
              </Link>
              <Link className="btn" href="/diagnostics">
                Узнать о диагностике
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
