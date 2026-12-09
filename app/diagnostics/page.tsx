import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Диагностика управленческих компетенций | Надежда Кудрявцева",
  description:
    "Рабочая симуляция, обратная связь и карта шести управленческих компетенций.",
};

export default function DiagnosticsPage() {
  return (
    <div className="nk-home preview-page">
      <section className="section preview-intro">
        <div className="wrap">
          <Link className="text-link" href="/services/for-leaders">
            Форматы для руководителей
          </Link>
          <h1>Диагностика управленческих компетенций</h1>
          <p className="preview-lead">
            Для управляющих собственников, топ-менеджеров и руководителей
            среднего звена, которые хотят понять, какие навыки стоит развивать в
            первую очередь.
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
          <div className="preview-grid three">
            <article className="preview-card">
              <h2>Как проходит встреча</h2>
              <p>
                Проводим рабочую симуляцию методом ассессмент-центра. Вы ведёте
                встречу в роли руководителя, я играю сотрудника вашей команды.
              </p>
              <p>Работаем конфиденциально. Встреча занимает 1,5–2 часа.</p>
            </article>
            <article className="preview-card">
              <h2>Что оцениваем</h2>
              <p>
                Шесть управленческих компетенций по тому, как вы действуете в
                рабочих ситуациях. Например, как ставите задачу и
                договариваетесь о контроле.
              </p>
            </article>
            <article className="preview-card">
              <h2>Что вы получите</h2>
              <p>
                Структурированную обратную связь о сильных сторонах и зонах
                развития, карту компетенций с индикаторами поведения и
                рекомендации, с чего начать.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="booking" className="section service-next">
        <div className="wrap service-next-card">
          <h2>Записаться на диагностику</h2>
          <p>Работаю онлайн и очно в Ижевске.</p>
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
  );
}
