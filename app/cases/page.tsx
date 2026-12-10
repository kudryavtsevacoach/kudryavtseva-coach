import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Кейсы | Надежда Кудрявцева",
  description:
    "Кейсы работы с предпринимателями, руководителями и командами бизнеса.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/cases">
      <div className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <h1>Кейсы</h1>

            <p className="preview-lead">
              Истории работы с предпринимателями, руководителями и командами —
              что было, что изменилось, что получилось в результате.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="wrap compact-state">
            <article className="direction preview-card">
              <h2>Кейсы в разработке</h2>

              <p>
                Скоро здесь появятся истории клиентов с результатами до и после.
                А пока — приглашаю на диагностику, чтобы обсудить вашу ситуацию
                лично.
              </p>

              <div className="actions">
                <Link className="btn" href="/diagnostics">
                  Узнать о диагностике
                </Link>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
