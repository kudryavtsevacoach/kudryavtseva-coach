import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Форматы работы с бизнесом | Надежда Кудрявцева",
  description:
    "Усиливаю бизнес через людей. Сопровождаю первых лиц и их команды к результату.",
};

export default function Page() {
  return (
    <div id="business-work" className="nk-home preview-page">
      <section className="section preview-intro">
        <div className="wrap">
          <Link className="text-link" href="/services">
            Все услуги
          </Link>
          <h1>Форматы работы с бизнесом</h1>

          <p className="preview-lead">
            Усиливаю бизнес через людей. Сопровождаю первых лиц и их команды к
            результату.
          </p>
        </div>
      </section>

      <section id="business-leaders" className="section">
        <div className="wrap">
          <h2>Для собственников и руководителей</h2>

          <p>
            Сопровождаю первых лиц компании. Обучаю руководителей
            профессиональному управлению командой и системному делегированию.
          </p>

          <ul className="service-list">
            <li>
              Индивидуальный коучинг и психологическая работа для собственников
              и топ-менеджеров по запросу
            </li>

            <li>Диагностика управленческих компетенций</li>

            <li>
              Образовательная программа по делегированию «Руководитель-лидер» по
              методике AGPromotion
            </li>
          </ul>

          <div className="actions">
            <Link className="btn" href="/services/for-leaders">
              Подробнее о форматах для руководителей
            </Link>
          </div>
        </div>
      </section>

      <section id="business-teams" className="section preview-tint">
        <div className="wrap">
          <h2>
            Для команд бизнеса, HRD и руководителей по корпоративному обучению
          </h2>

          <p>
            Провожу оценку компетенций, разрабатываю матрицы компетенций и
            программы развития руководителей под задачи компании.
          </p>

          <ul className="service-list">
            <li>Оценка управленческих компетенций методом ассессмент-центра</li>

            <li>Разработка матрицы компетенций под задачи компании</li>

            <li>Практикумы и деловые игры</li>

            <li>
              Образовательная программа по делегированию «Руководитель-лидер» по
              методике AGPromotion
            </li>
          </ul>

          <div className="actions">
            <Link className="btn" href="/services/for-teams">
              Подробнее о форматах для команд
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
