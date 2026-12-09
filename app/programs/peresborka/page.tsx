import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Итоги. Фокус. Стратегия | Надежда Кудрявцева",
  description:
    "Для точки перехода, когда прежний этап заканчивается или перестаёт устраивать, а следующий ещё не оформился.",
};

export default function Page() {
  return (
    <div id="focus-strategy" className="nk-home preview-page">
      <section className="section preview-intro">
        <div className="wrap">
          <Link className="text-link" href="/programs">
            Все программы
          </Link>
          <h1>Итоги. Фокус. Стратегия</h1>

          <p className="preview-lead">
            Для точки перехода, когда прежний этап заканчивается или перестаёт
            устраивать, а следующий ещё не оформился.
          </p>

          <div className="preview-grid three">
            <article className="preview-card">
              <h2>Итоги</h2>

              <p>
                Смотрим, что получилось, что оказалось важным, на что уходило
                слишком много сил и что хочется взять с собой дальше.
              </p>
            </article>

            <article className="preview-card">
              <h2>Фокус</h2>

              <p>
                Выбираем, что сейчас действительно главное и куда вы хотите
                направить силы.
              </p>
            </article>

            <article className="preview-card">
              <h2>Стратегия</h2>

              <p>
                Собираем личную или профессиональную стратегию следующего
                периода и определяем первые шаги.
              </p>
            </article>
          </div>

          <p className="preview-note">Обычно это 3–6 встреч.</p>

          <div className="actions">
            <Link className="btn primary" href="/contacts">
              Обсудить следующий этап
            </Link>
            <Link className="btn" href="/services/personal-growth">
              Все форматы личной работы
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
