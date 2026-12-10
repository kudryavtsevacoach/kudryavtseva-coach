import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Форматы работы с бизнесом | Надежда Кудрявцева",
  description:
    "Усиливаю бизнес через людей. Сопровождаю первых лиц и их команды к результату.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/services/business">
      <div id="business-work" className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <Link className="text-link" href="/services">
              Все услуги
            </Link>
            <h1>Форматы работы с бизнесом</h1>

            <p className="preview-lead">
              Усиливаю бизнес через людей. Сопровождаю первых лиц и их команды к
              результату.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="preview-grid three">
              <article className="direction preview-card">
                <h2>Для собственников и руководителей</h2>

                <p>
                  Индивидуальная работа, диагностика и развитие управленческих
                  навыков.
                </p>

                <div className="actions">
                  <Link className="btn" href="/services/for-leaders">
                    Форматы для руководителей
                  </Link>
                </div>
              </article>

              <article className="direction preview-card">
                <h2>Для команд и HR</h2>

                <p>
                  Оценка компетенций, корпоративное обучение и практикумы под
                  задачи компании.
                </p>

                <div className="actions">
                  <Link className="btn" href="/services/for-teams">
                    Форматы для команд
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
