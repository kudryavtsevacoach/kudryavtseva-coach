import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Собственникам и руководителям | Надежда Кудрявцева",
  description:
    "Обучаю собственников и руководителей профессиональному управлению командой и системному делегированию.",
};

export default function Page() {
  return (
    <div id="leaders" className="nk-home preview-page">
      <section className="section preview-intro">
        <div className="wrap">
          <Link className="text-link" href="/services/business">
            Все услуги для бизнеса
          </Link>
          <h1>Собственникам и руководителям</h1>

          <p className="preview-lead">
            Обучаю собственников и руководителей профессиональному управлению
            командой и системному делегированию.
          </p>

          <div className="preview-grid three">
            <article className="preview-card">
              <h2>
                Индивидуальный коучинг и психологическая работа для
                собственников и топ-менеджеров по запросу
              </h2>

              <p>
                Для собственников и топ-менеджеров, которые хотят разобрать
                конкретную управленческую ситуацию и выбрать, что делать дальше.
              </p>

              <div className="actions">
                <Link className="btn" href="/contacts">
                  Обсудить запрос
                </Link>
              </div>
            </article>

            <article className="preview-card">
              <h2>Диагностика управленческих компетенций</h2>

              <p>
                Рабочая симуляция, обратная связь и карта шести управленческих
                компетенций с рекомендациями по развитию.
              </p>

              <div className="actions">
                <Link className="btn" href="/diagnostics">
                  Подробнее о диагностике
                </Link>
              </div>
            </article>

            <article className="preview-card">
              <h2>Руководитель-лидер</h2>

              <p>
                Партнёрская программа AGPromotion для развития навыков
                управления командой.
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

      <section className="section service-next" aria-labelledby="leaders-next">
        <div className="wrap service-next-card">
          <h2 id="leaders-next">Готовы действовать из системы и смысла?</h2>

          <p>
            Начните с диагностики управленческого стиля — за 1,5–2 часа вы
            получите чёткое понимание, какие инструменты помогут вам и вашей
            команде выйти на новый уровень.
          </p>

          <div className="actions">
            <Link className="btn primary" href="/diagnostics">
              Узнать о диагностике
            </Link>{" "}
            <Link className="btn service-next-secondary" href="/contacts">
              Связаться со мной
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
