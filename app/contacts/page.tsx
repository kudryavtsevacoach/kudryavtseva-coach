import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты | Надежда Кудрявцева",
  description:
    "Telegram, B17, vc.ru, ВКонтакте и Дзен. Онлайн и офлайн в Ижевске.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/contacts">
      <div className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <h1>Контакты</h1>

            <p className="preview-lead">
              Пишите или звоните — отвечаю лично. Работаю онлайн и офлайн (г.
              Ижевск).
            </p>

            <div className="actions">
              <a
                className="btn primary"
                href="https://t.me/powerexpert_stepbystep"
              >
                Написать в Telegram
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="preview-grid contacts-platforms">
              <article className="direction preview-card">
                <h2>B17</h2>

                <p>
                  Профиль на площадке психологов и коучей — отзывы, публикации и
                  форма записи.
                </p>

                <div className="actions">
                  <a className="btn" href="https://www.b17.ru/nadiya_coach/">
                    Открыть профиль на B17
                  </a>
                </div>
              </article>

              <article className="direction preview-card">
                <h2>vc.ru</h2>

                <p>Статьи об управлении, делегировании и развитии команд.</p>

                <div className="actions">
                  <a className="btn" href="https://vc.ru/nadiya_coach">
                    Читать статьи на vc.ru
                  </a>
                </div>
              </article>

              <article className="direction preview-card">
                <h2>ВКонтакте</h2>

                <p>Новости, анонсы программ и мероприятий, живое общение.</p>

                <div className="actions">
                  <a className="btn" href="https://vk.ru/nadiya_coach">
                    Перейти в ВКонтакте
                  </a>
                </div>
              </article>

              <article className="direction preview-card">
                <h2>Дзен</h2>

                <p>
                  Статьи и размышления об осознанном лидерстве и управлении.
                </p>

                <div className="actions">
                  <a className="btn" href="https://dzen.ru/nadiya_coach">
                    Читать на Дзен
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
