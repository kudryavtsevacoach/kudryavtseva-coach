import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Командам и HR | Надежда Кудрявцева",
  description:
    "Сопровождаю лидера и команды, когда они хотят изменить то, как работают вместе, чтобы достигать результатов в период неопределённости.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/services/for-teams">
      <div id="teams" className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <Link className="text-link" href="/services/business">
              Все услуги для бизнеса
            </Link>
            <h1>Командам и HR</h1>

            <p className="preview-lead">
              Сопровождаю лидера и команды, когда они хотят изменить то, как
              работают вместе, чтобы достигать результатов в период
              неопределённости.
            </p>

            <div className="preview-grid">
              <article className="preview-card">
                <h2>
                  Оценка управленческих компетенций методом ассессмент-центра
                </h2>

                <p>
                  По рабочим упражнениям и управленческим диалогам оцениваю, как
                  руководители действуют в типичных ситуациях.
                </p>

                <p>
                  <strong>Результат.</strong> Индивидуальные профили компетенций
                  и объективная база для решений о развитии команды.
                </p>
              </article>

              <article className="preview-card">
                <h2>Разработка матрицы компетенций под задачи компании</h2>

                <p>
                  Определяем, какие навыки нужны руководителям в разных ролях и
                  по каким признакам можно оценить их развитие.
                </p>
              </article>

              <article className="preview-card">
                <h2>Практикумы и деловые игры</h2>

                <p>
                  Отрабатываем управленческие навыки на ситуациях, близких к
                  задачам вашей команды.
                </p>
              </article>

              <article className="preview-card">
                <h2>Программа «Руководитель-лидер»</h2>

                <p>
                  Обучение системному делегированию по методике AGPromotion.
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

        <section className="section service-next" aria-labelledby="teams-next">
          <div className="wrap service-next-card">
            <h2 id="teams-next">Обсудим задачи вашей команды?</h2>

            <p>
              Расскажите о ситуации в команде — предложу формат диагностики и
              программу под ваш запрос.
            </p>

            <div className="actions">
              <Link className="btn primary" href="/contacts">
                Обсудить проект
              </Link>{" "}
              <Link className="btn service-next-secondary" href="/services">
                Все услуги
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
