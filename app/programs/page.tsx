import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Программы | Надежда Кудрявцева",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/programs">
      <div id="programs" className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <h1>Программы</h1>

            <div className="actions">
              <Link className="btn" href="/programs#avtorskie">
                Авторские программы
              </Link>{" "}
              <Link className="btn" href="/programs#partnerskie">
                Партнёрские программы
              </Link>
            </div>
          </div>
        </section>

        <section id="avtorskie" className="section">
          <div className="wrap">
            <h2>Авторские программы</h2>

            <div className="preview-grid">
              <article className="preview-card">
                <h3>Итоги. Фокус. Стратегия</h3>

                <p>
                  Индивидуальная работа для тех, кто завершает один этап и
                  выбирает, на чём сосредоточиться дальше.
                </p>

                <div className="actions">
                  <Link className="btn" href="/programs/peresborka">
                    Подробнее о программе
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="partnerskie" className="section preview-tint">
          <div className="wrap">
            <h2>Партнёрские программы</h2>

            <div className="preview-grid">
              <article className="preview-card">
                <p className="eyebrow">AGPromotion</p>

                <h3>Руководитель-лидер</h3>

                <p>
                  Обучение руководителей профессиональному управлению командой и
                  системному делегированию.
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
      </div>
    </div>
  );
}
