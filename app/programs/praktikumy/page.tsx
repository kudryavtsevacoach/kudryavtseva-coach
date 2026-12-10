import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Авторские практикумы | Надежда Кудрявцева",
  description:
    "Тематические встречи и практикумы для тех, кто хочет разбираться в себе не в одиночку.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/programs/praktikumy">
      <div className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <h1>Авторские практикумы</h1>

            <p className="preview-lead">
              Тематические встречи и практикумы для тех, кто хочет разбираться в
              себе не в одиночку.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="wrap compact-state">
            <article className="direction preview-card">
              <h2>Расписание практикумов в разработке</h2>

              <p>
                Скоро здесь появится расписание ближайших встреч. Если хотите
                узнать о первом практикуме раньше остальных — напишите мне.
              </p>

              <div className="actions">
                <Link className="btn" href="/contacts">
                  Узнать о ближайшем практикуме
                </Link>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
