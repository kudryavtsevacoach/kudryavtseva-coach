import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Обо мне | Надежда Кудрявцева",
  description: "Психолог · AQ-бизнес-коуч · Бизнес-тренер",
};

export default function Page() {
  return (
    <div id="about-page" className="nk-home preview-page">
      <section className="section preview-intro">
        <div className="wrap about-profile">
          <div>
            <h1>Надежда Кудрявцева</h1>

            <p className="preview-lead">
              Психолог · AQ-бизнес-коуч · Бизнес-тренер
            </p>

            <p>
              Меня зовут Надежда Кудрявцева. Я понимаю бизнес изнутри — с
              цифрами, процессами и людьми. За плечами 10 лет в экономике, 5 лет
              в управлении IT-командами и 7 лет в обучении взрослых.
            </p>

            <p>
              Я пришла в коучинг и психологию не из теории. Я прошла через
              собственные точки переосмысления — и знаю, как это работает на
              практике.
            </p>

            <p>
              В личной работе я помогаю разобраться, куда двигаться дальше,
              когда в жизни или работе прежние ориентиры уже не подходят. Иногда
              нужно принять решение. Иногда решение уже есть, и нужна поддержка,
              чтобы воплотить его.
            </p>

            <p>
              В работе с бизнесом я сопровождаю собственников и руководителей.
              Помогаю им яснее ставить задачи, передавать ответственность и
              вести сложные разговоры. С командами работаю над тем, как
              договариваться и действовать самостоятельнее.
            </p>

            <div className="actions">
              <a
                className="btn primary"
                href="https://www.b17.ru/nadiya_coach/#contact"
              >
                Вопрос Надежде
              </a>
            </div>
          </div>

          <Image
            src="https://kudryavtseva-coach.vercel.app/photos/about/nadezhda-about.jpg"
            alt="Надежда Кудрявцева — AQ бизнес-коуч"
            width={800}
            height={1000}
            loading="lazy"
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap about-research">
          <h2>Внимание к человеку. Связь с практикой.</h2>

          <p>
            Я исследую, какую роль психологическая безопасность играет в
            обучении взрослых и в работе команд. Мне интересно, что помогает
            человеку задать вопрос, когда он чего-то не понял, сказать о
            трудности, пока её ещё можно решить, или попробовать новый способ
            действия и попросить обратную связь.
          </p>

          <p>
            Этот вопрос я учитываю и в своей практике: как устроить обучение,
            чтобы взрослые могли пробовать новое, и как помочь руководителям
            обсуждать с командой ошибки и разногласия, сохраняя уважение друг к
            другу.
          </p>
        </div>
      </section>

      <section className="section preview-tint">
        <div className="wrap">
          <h2>Практический опыт</h2>

          <dl className="about-stats">
            <div>
              <dt>лет в экономике и финансах</dt>

              <dd>10+</dd>
            </div>

            <div>
              <dt>лет в управлении IT</dt>

              <dd>5+</dd>
            </div>

            <div>
              <dt>лет в обучении взрослых</dt>

              <dd>7+</dd>
            </div>

            <div>
              <dt>руководителей обучились на программе «Руководитель-лидер»</dt>

              <dd>100+</dd>
            </div>

            <div>
              <dt>
                участников прошли оценку компетенций методом Ассессмент-центра
              </dt>

              <dd>200+</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Образование и регалии</h2>

          <ul className="service-list">
            <li>Психолог-аналитик</li>

            <li>
              Дипломированный AQ бизнес-коуч, Институт адаптивного интеллекта
            </li>

            <li>
              Тренер-наставник AGP, Академия профессионального управления (Артём
              Губарец)
            </li>

            <li>Высшее экономическое и педагогическое образование</li>

            <li>
              Профпереподготовка: бизнес-тренер, коуч, психолог-консультант
            </li>

            <li>
              Призёр Всероссийского конкурса «Мастер бизнес-тренинга 2025»,
              диплом 2 степени, от Ассоциации бизнес-тренеров РФ
            </li>

            <li>
              Автор статей, публикация в сборнике «Инсайты Бизнеса Вместо
              Советов» (2025)
            </li>

            <li>Авторизованный участник Союза РПЧ</li>

            <li>Финалист Международного Конкурса Мастер Спикер, 2026</li>
          </ul>
        </div>
      </section>

      <section className="section preview-tint">
        <div className="wrap">
          <h2>Благодарю за доверие</h2>

          <div className="about-logos">
            <Image
              src="https://kudryavtseva-coach.vercel.app/photos/clients/federatsiya.png"
              alt="Федерация"
              width={419}
              height={120}
              loading="lazy"
            />

            <Image
              src="https://kudryavtseva-coach.vercel.app/photos/clients/autolife-logistic.png"
              alt="AUTOLIFE logistic"
              width={292}
              height={117}
              loading="lazy"
            />

            <Image
              src="https://kudryavtseva-coach.vercel.app/photos/clients/uds-oil.png"
              alt="UDS OIL"
              width={138}
              height={138}
              loading="lazy"
            />

            <Image
              src="https://kudryavtseva-coach.vercel.app/photos/clients/poleznye-lyudi.png"
              alt="Полезные люди"
              width={135}
              height={127}
              loading="lazy"
            />

            <Image
              src="https://kudryavtseva-coach.vercel.app/photos/clients/green-cosmetics.png"
              alt="Green Cosmetics"
              width={200}
              height={189}
              loading="lazy"
            />

            <Image
              src="https://kudryavtseva-coach.vercel.app/photos/clients/it-opt18.png"
              alt="IT opt18"
              width={280}
              height={120}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section service-next">
        <div className="wrap service-next-card">
          <h2>Инвестируйте в человеческий капитал.</h2>

          <p>
            Счастливые люди делают сильный бизнес. Это не просто красивая фраза
            — это то, что я вижу в работе каждый день. Приходите — разберёмся,
            как это работает у вас.
          </p>

          <div className="actions">
            <Link className="btn primary" href="/diagnostics">
              Пройти диагностику
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
