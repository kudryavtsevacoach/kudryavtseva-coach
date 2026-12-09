import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Личная работа | Надежда Кудрявцева",
  description:
    "Можно прийти с конкретной ситуацией, вопросом о следующем этапе или решением, которое пока трудно воплотить.",
};

export default function Page() {
  return (
    <div id="personal-work" className="nk-home preview-page">
      <section className="section preview-intro">
        <div className="wrap">
          <Link className="text-link" href="/services#personal">
            Услуги · Для личного развития
          </Link>
          <h1>Личная работа</h1>

          <p className="preview-lead">
            Можно прийти с конкретной ситуацией, вопросом о следующем этапе или
            решением, которое пока трудно воплотить.
          </p>

          <div className="preview-grid">
            <article className="preview-card">
              <h2>
                Индивидуальный коучинг и психологическая работа по запросу
              </h2>

              <p>
                Если вам важно разобраться в том, что происходит, понять свои
                реакции и найти опору. Начинаем с вашего запроса и подбираем
                подходящий формат работы.
              </p>

              <div className="actions">
                <Link className="btn" href="/contacts">
                  Обсудить запрос
                </Link>
              </div>
            </article>

            <article className="preview-card">
              <h2>Разобраться и выбрать действие</h2>

              <p>
                «Оставаться на этой работе или искать другую? Я уже не первый
                месяц хожу по кругу».
              </p>

              <p>
                Краткосрочная работа с исследованием адаптивного потенциала.
                Уточняем, чего вы хотите, что мешает и на что можно опереться,
                чтобы выбрать следующий шаг.
              </p>

              <div className="actions">
                <Link className="btn" href="/contacts">
                  Обсудить свою ситуацию
                </Link>
              </div>
            </article>

            <article className="preview-card">
              <h2>Итоги. Фокус. Стратегия</h2>

              <p>
                «Столько всего сделано. Что из этого я хочу взять с собой
                дальше?»
              </p>

              <p>
                Осмысляем пройденное, выбираем фокус и собираем личную или
                профессиональную стратегию следующего периода.
              </p>

              <div className="actions">
                <Link className="btn" href="/programs/peresborka">
                  Подробнее о программе
                </Link>
              </div>
            </article>

            <article className="preview-card">
              <h2>Внедрение стратегии</h2>

              <p>
                «Я знаю, что хочу изменить. Но начинается обычная неделя — и я
                снова делаю всё по-старому».
              </p>

              <p>
                Разбираем реальные шаги, препятствия и договорённости. О ритме
                встреч договариваемся индивидуально.
              </p>

              <div className="actions">
                <Link className="btn" href="/contacts">
                  Обсудить сопровождение
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="section service-next"
        aria-labelledby="personal-work-next"
      >
        <div className="wrap service-next-card">
          <h2 id="personal-work-next">Готовы начать разбираться в себе?</h2>

          <p>Напишите мне — обсудим ваш запрос и подберём подходящий формат.</p>

          <div className="actions">
            <Link className="btn primary" href="/contacts">
              Связаться со мной
            </Link>{" "}
            <Link className="btn service-next-secondary" href="/services">
              Все услуги
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
