import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Диагностика управленческих компетенций | Надежда Кудрявцева",
  description:
    "Рабочая симуляция, обратная связь и карта шести управленческих компетенций.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/diagnostics">
      <div className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap">
            <Link className="text-link" href="/services/for-leaders">
              Форматы для руководителей
            </Link>
            <h1>Диагностика управленческих компетенций</h1>

            <p className="preview-lead">
              Для управляющих собственников, топ-менеджеров и руководителей
              среднего звена, которые хотят увидеть, как управляют сейчас, и
              понять, какие навыки стоит развивать в первую очередь.
            </p>

            <p className="session-facts">
              1,5–2 часа · Онлайн или очно в Ижевске
            </p>

            <div className="actions">
              <a className="btn primary" href="#booking">
                Записаться на диагностику
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Как устроена диагностика</h2>

            <div
              className="preview-grid three process-grid"
              aria-label="Этапы диагностики и результат"
            >
              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  01
                </span>
                <h3>Как проходит встреча</h3>

                <p>
                  Проводим рабочую симуляцию методом ассессмент-центра. Вы
                  ведёте встречу в роли руководителя, я играю сотрудника вашей
                  команды. Затем разбираем ваши решения и действия в этой
                  ситуации.
                </p>

                <p>Работа проходит конфиденциально.</p>
              </article>

              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  02
                </span>
                <h3>Что оцениваем</h3>

                <p>
                  Шесть управленческих компетенций по тому, как вы действуете в
                  рабочих ситуациях. Например, как формулируете задачу,
                  уточняете понимание результата и договариваетесь о контроле.
                </p>
              </article>

              <article className="preview-card process-step">
                <span className="process-number" aria-hidden="true">
                  03
                </span>
                <h3>Что вы получите</h3>

                <ul className="service-list">
                  <li>
                    Структурированную обратную связь о сильных сторонах и зонах
                    развития.
                  </li>

                  <li>
                    Карту шести компетенций с пояснениями, через какие действия
                    они проявились.
                  </li>

                  <li>
                    Рекомендации, с каких навыков стоит начать с учётом ваших
                    управленческих задач.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="booking" className="section service-next">
          <div className="wrap service-next-card">
            <h2>Записаться на диагностику</h2>

            <p>
              Напишите мне в Telegram. Можно коротко рассказать о вашей роли и о
              том, что сейчас хочется понять в своей работе с командой.
            </p>

            <div className="actions">
              <a
                className="btn primary"
                href="https://t.me/powerexpert_stepbystep"
              >
                Написать в Telegram
              </a>
              <Link
                className="btn service-next-secondary"
                href="/programs/rukovoditel-lider"
              >
                Посмотреть программу обучения
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
