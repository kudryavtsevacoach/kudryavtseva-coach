import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Итоги. Фокус. Стратегия | Надежда Кудрявцева",
  description:
    "Для точки перехода, когда прежний этап заканчивается или перестаёт устраивать, а следующий ещё не оформился.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/programs/peresborka">
      <div id="focus-strategy" className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <Link className="text-link" href="/programs">
              Все программы
            </Link>
            <h1>Итоги. Фокус. Стратегия</h1>

            <p className="preview-lead">
              <strong>
                Индивидуальная работа для тех, кто хочет свериться с собой и
                выбрать направление на следующий этап жизни и работы.
              </strong>
            </p>

            <p className="meaning-intro">
              Цели, которые когда-то помогли вам вырасти, со временем могут
              потерять прежнее значение. При этом работа, карьера или бизнес
              продолжают двигаться по знакомой траектории. Возможность
              остановиться и посмотреть на пройденный путь помогает понять, что
              вам по-прежнему важно и чему вы хотите уделять больше внимания
              дальше.
            </p>
          </div>
        </section>

        <section className="section ">
          <div className="wrap editorial-split">
            <h2>С чем можно обратиться</h2>

            <div className="editorial-body">
              <ul className="service-list meaning-intro">
                <li>
                  Завершается жизненный или профессиональный этап, а следующий
                  пока неясен.
                </li>

                <li>
                  Многое из задуманного получилось, но прежние цели уже не
                  увлекают.
                </li>

                <li>
                  Есть несколько возможных направлений, и хочется понять, чему
                  отдать время и силы.
                </li>

                <li>
                  Хочется пересмотреть приоритеты, нагрузку или свою роль в
                  работе.
                </li>

                <li>
                  Бизнес развивается, а вы хотите понять, какое место он будет
                  занимать в вашей жизни дальше.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section preview-tint">
          <div className="wrap">
            <h2>Над чем работаем</h2>

            <div
              className="preview-grid three process-grid"
              aria-label="Три этапа работы"
            >
              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  01
                </span>
                <h3>Итоги</h3>

                <p>
                  Смотрим, что вы сделали, какой опыт приобрели, что изменилось
                  в вас и что из пройденного хочется взять с собой.
                </p>
              </article>

              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  02
                </span>
                <h3>Фокус</h3>

                <p>
                  Проясняем, что для вас сейчас важно, какие замыслы вам близки
                  и чему вы готовы отдавать время и силы.
                </p>
              </article>

              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  03
                </span>
                <h3>Стратегия</h3>

                <p>
                  Сопоставляем возможные направления, выбираем ориентиры и
                  намечаем первые шаги с учётом ваших обстоятельств.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section ">
          <div className="wrap editorial-split">
            <h2>К чему стремимся в работе</h2>

            <div className="editorial-body">
              <div className="meaning-intro">
                <p>
                  Яснее увидеть, где вы сейчас, чего хотите от следующего этапа
                  и какие изменения помогут приблизить работу или бизнес к тому,
                  как вам хочется жить. Иногда это новый профессиональный выбор,
                  иногда — пересмотр своей роли, нагрузки или приоритетов в уже
                  знакомом деле.
                </p>

                <p>
                  <strong>
                    На установочной встрече обсудим, сколько встреч может
                    понадобиться. Это зависит от вашей ситуации и запроса. По
                    моему опыту, обычно требуется от 3 до 10 встреч.
                  </strong>{" "}
                  Если после выбора направления вам понадобится поддержка в его
                  воплощении, можно обсудить индивидуальное сопровождение.
                </p>
              </div>

              <div className="actions">
                <Link className="btn primary" href="/contacts">
                  Обсудить следующий этап
                </Link>
                <Link className="btn " href="/services/personal-growth">
                  Все форматы личной работы
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
