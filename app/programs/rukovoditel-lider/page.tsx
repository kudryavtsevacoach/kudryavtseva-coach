import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Руководитель-лидер | Надежда Кудрявцева",
  description:
    "Я веду обучение как партнёр AGPromotion и использую методику программы полностью. На встречах мы тренируем управленческие разговоры на рабочих ситуациях и разбираем, что получилось применить с командой.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/programs/rukovoditel-lider">
      <div id="leader-program" className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <Link className="text-link" href="/programs">
              Все программы
            </Link>
            <p className="eyebrow">Партнёрская программа AGPromotion</p>

            <h1>Руководитель-лидер</h1>

            <p className="preview-lead">
              Я веду обучение как партнёр AGPromotion и использую методику
              программы полностью. На встречах мы тренируем управленческие
              разговоры на рабочих ситуациях и разбираем, что получилось
              применить с командой.
            </p>

            <div className="actions">
              <Link className="btn primary" href="/contacts">
                Обсудить обучение
              </Link>
              <Link className="btn" href="/diagnostics">
                О диагностике компетенций
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Что развиваем на программе</h2>

            <div className="preview-grid three">
              <article className="preview-card">
                <h3>AQ-мышление</h3>

                <p>
                  Способность гибко реагировать на изменения, сохраняя опору.
                </p>
              </article>

              <article className="preview-card">
                <h3>Системное делегирование</h3>

                <p>
                  Умение передавать полномочия и договариваться с командой об
                  ответственности за результат.
                </p>
              </article>

              <article className="preview-card">
                <h3>Лидерские компетенции</h3>

                <p>
                  Практика постановки задач, обратной связи и работы с
                  сопротивлением.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section service-next">
          <div className="wrap service-next-card">
            <h2>С чего начать развитие управленческих навыков?</h2>

            <p>
              Диагностика покажет, какие компетенции стоит развивать в первую
              очередь.
            </p>

            <div className="actions">
              <Link className="btn primary" href="/diagnostics">
                Узнать о диагностике
              </Link>
              <Link
                className="btn service-next-secondary"
                href="/services/for-leaders"
              >
                Все форматы для руководителей
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
