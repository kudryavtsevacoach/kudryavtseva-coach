import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Личная работа | Надежда Кудрявцева",
  description:
    "Можно прийти с конкретной ситуацией, вопросом о следующем этапе или решением, которое пока трудно воплотить.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/services/personal-growth">
      <div id="personal-work" className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <Link className="text-link" href="/services#personal">
              Все услуги
            </Link>
            <h1>Личная работа</h1>

            <p className="preview-lead">
              Можно прийти с конкретной ситуацией, вопросом о следующем этапе
              или решением, которое пока трудно воплотить. Начнём с того, что
              происходит сейчас и что вам хотелось бы изменить.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Форматы личной работы</h2>

            <div className="preview-grid formats-grid">
              <article className="preview-card">
                <h2>
                  Индивидуальный коучинг и психологическая работа по запросу
                </h2>

                <p>
                  Если хочется понять, что с вами происходит в сложной ситуации,
                  почему вы реагируете привычным образом и на что можете
                  опереться. Формат работы выбираем вместе, исходя из вашего
                  запроса.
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
                  месяц возвращаюсь к этому вопросу».
                </p>

                <p>
                  Берём одну ситуацию. Смотрим, чего вы хотите, что затрудняет
                  выбор и какие возможности у вас сейчас есть. Определяем
                  ближайший шаг.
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
                  «Столько всего сделано. Что я хочу взять с собой дальше и на
                  чём сосредоточиться?»
                </p>

                <p>
                  Осмысляем пройденный этап, замечаем, что изменилось в вас и
                  обстоятельствах, и выбираем направление на следующий период
                  жизни и работы.
                </p>

                <div className="actions">
                  <Link className="btn" href="/programs/peresborka">
                    Подробнее о программе
                  </Link>
                </div>
              </article>

              <article className="preview-card">
                <h2>Сопровождение реализации стратегии</h2>

                <p>
                  «Я знаю, что хочу изменить. Но начинается обычная неделя, и
                  всё снова идёт по-старому».
                </p>

                <p>
                  Смотрим, как выбранное решение встречается с реальной
                  нагрузкой, привычками и договорённостями. Разбираем, что
                  получается, где нужно скорректировать план и какой шаг
                  возможен сейчас. О ритме встреч договариваемся индивидуально.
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
            <h2 id="personal-work-next">Обсудим ваш запрос?</h2>

            <p>
              Расскажите, что сейчас происходит и с чем вам хотелось бы
              разобраться. Вместе определим, с чего начать.
            </p>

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
    </div>
  );
}
