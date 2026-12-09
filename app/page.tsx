import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import OwnerArticle from "@/components/OwnerArticle";

export const metadata: Metadata = {
  title: "Надежда Кудрявцева — психолог и AQ-бизнес-коуч",
  description:
    "Индивидуальная работа в жизненных и профессиональных переходах, развитие руководителей и команд.",
};

export default function Page() {
  return (
    <div id="home-page" className="nk-home">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1 className="name">Надежда Кудрявцева</h1>

            <p className="roles">Психолог · AQ-бизнес-коуч · Бизнес-тренер</p>

            <h2 className="direction-heading">
              Личные и профессиональные переходы
            </h2>

            <p>
              Помогаю понять, куда двигаться дальше, когда в жизни или работе
              прежние ориентиры уже не подходят.
            </p>

            <h2 className="direction-heading">
              Управление и работа с командой
            </h2>

            <p>
              Обучаю собственников и руководителей профессиональному управлению
              командой и системному делегированию.
            </p>

            <p>
              Сопровождаю лидера и команды, когда они хотят изменить то, как
              работают вместе, чтобы достигать результатов в период
              неопределённости.
            </p>

            <div className="actions">
              <a className="btn primary" href="#directions">
                С чем можно обратиться
              </a>
              <Link className="btn" href="/about">
                Обо мне
              </Link>
            </div>
          </div>

          <div className="portrait">
            <Image
              src="/photos/hero/nadezhda-hero.jpg"
              alt="Надежда Кудрявцева"
              fill
              preload
              sizes="(max-width: 760px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="section directions" id="directions">
        <div className="wrap">
          <div className="section-head">
            <h2>С чем можно обратиться</h2>
          </div>

          <div className="three directions-grid">
            <article className="direction preview-card">
              <h3>Для частных клиентов</h3>

              <p>
                Для тех, кто проходит жизненный или профессиональный переход,
                пересматривает прежние цели и ищет новые смыслы.
              </p>

              <ul className="service-list">
                <li>
                  Индивидуальный коучинг и психологическая работа по запросу
                </li>

                <li>«Разобраться и выбрать действие» по ситуации</li>

                <li>Программа «Итоги. Фокус. Стратегия»</li>

                <li>Внедрение стратегии</li>
              </ul>

              <div className="actions">
                <Link className="btn" href="/services/personal-growth">
                  Форматы личной работы
                </Link>
              </div>
            </article>

            <article className="direction preview-card">
              <h3>Для собственников и руководителей</h3>

              <p>
                Сопровождаю первых лиц компании. Обучаю руководителей
                профессиональному управлению командой и системному
                делегированию.
              </p>

              <ul className="service-list">
                <li>
                  Индивидуальный коучинг и психологическая работа для
                  собственников и топ-менеджеров по запросу
                </li>

                <li>Диагностика управленческих компетенций</li>

                <li>
                  Образовательная программа по делегированию
                  «Руководитель-лидер» по методике AGPromotion
                </li>
              </ul>

              <div className="actions">
                <Link
                  className="btn"
                  href="/services/for-leaders"
                  aria-label="Форматы работы с бизнесом: для собственников и руководителей"
                >
                  Форматы работы с бизнесом
                </Link>
              </div>
            </article>

            <article className="direction preview-card">
              <h3>
                Для команд бизнеса, HRD и руководителей по корпоративному
                обучению
              </h3>

              <p>
                Провожу оценку компетенций, разрабатываю матрицы компетенций и
                программы развития руководителей под задачи компании.
              </p>

              <ul className="service-list">
                <li>
                  Оценка управленческих компетенций методом ассессмент-центра
                </li>

                <li>Разработка матрицы компетенций под задачи компании</li>

                <li>Практикумы и деловые игры</li>

                <li>
                  Образовательная программа по делегированию
                  «Руководитель-лидер» по методике AGPromotion
                </li>
              </ul>

              <div className="actions">
                <Link
                  className="btn"
                  href="/services/for-teams"
                  aria-label="Форматы работы с бизнесом: для команд бизнеса, hrd и руководителей по корпоративному обучению"
                >
                  Форматы работы с бизнесом
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="approach" className="section approach">
        <div className="wrap approach-grid">
          <div>
            <p className="eyebrow">Как я работаю</p>

            <h2>
              Находить ориентиры и опору.
              <br />
              <span className="warm">Воплощать решения в своём ритме.</span>
              <br />
              Замечать и праздновать то, что получилось.
            </h2>
          </div>

          <div className="principles">
            <div>
              <h3>Разобраться в ситуации</h3>

              <p>
                Посмотреть, что происходит, что уже пробовали, где есть
                ограничения и на что можно опереться.
              </p>
            </div>

            <div>
              <h3>Выбрать своё направление</h3>

              <p>
                Уточнить, что действительно важно сейчас. Соотнести желания,
                возможности и цену разных решений.
              </p>
            </div>

            <div>
              <h3>Пересматривать и экспериментировать</h3>

              <p>
                Замечать, что получается в реальной жизни, где возвращаются
                привычные способы действия и что стоит изменить.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="culture" className="section culture">
        <div className="wrap culture-grid">
          <div className="culture-mark">
            <div className="culture-project">
              <h2 className="word">Авторский проект «ЗАГОВОРИ»</h2>

              <Image
                className="culture-artwork"
                src="/photos/zagovori.webp"
                width={640}
                height={640}
                alt="Эмблема проекта «Заговори»: цветущая ветвь, отсылка к «Вишнёвому саду»"
                loading="lazy"
              />

              <p className="culture-subtitle">
                Искусство как способ замечать, познавать себя и других
              </p>

              <p>
                Пространство, где можно узнавать себя, выражать то, что для вас
                важно, и давать форму своим замыслам.
              </p>

              <p>
                <strong>Любить. Творить. Играть.</strong>
              </p>

              <div className="actions">
                <Link className="btn primary" href="/vishnevy-sad">
                  О проекте «Заговори»
                </Link>
              </div>
            </div>
          </div>

          <div className="culture-copy">
            <p className="eyebrow culture-relationship">
              Направление проекта «Заговори»
            </p>

            <h3>Друзья по досугу: читаем иначе</h3>

            <p>
              <strong>
                Читаем, разговариваем, открываем новые смыслы — в книгах и
                собственной жизни.
              </strong>
            </p>

            <p>
              Групповой проект для тех, кому хочется находить время для
              вдумчивого чтения, интересных разговоров и бережного саморазвития.
            </p>

            <p>
              Я приглашаю замечать собственный отклик, слушать другие взгляды и
              формулировать свои мысли. Через чтение и разговор — расширять
              представления о себе, людях и мире.
            </p>

            <p>
              <em>В собственном ритме. Из собственного интереса.</em>
            </p>

            <p>Автор и куратор — Надежда Кудрявцева.</p>
          </div>
        </div>
      </section>

      <section id="journal" className="section journal">
        <div className="wrap border-t border-slate-200 pt-10">
          <OwnerArticle featured />
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Начать разговор</p>

            <h2>
              Можно начать с того, <br /> что происходит сейчас.
            </h2>

            <p>
              Необязательно заранее знать название услуги или точно
              формулировать запрос. Расскажите, что хочется изменить и в чём
              сейчас трудно разобраться.
            </p>

            <div className="actions">
              <Link className="btn" href="/contacts">
                Обсудить запрос
              </Link>
            </div>
          </div>

          <div className="contact-note">
            <h3>Что можно написать</h3>

            <p>
              «Сейчас у меня…» <br /> «Мне хотелось бы…» <br /> «Пока не
              получается…»
            </p>

            <p>
              Мы обсудим, подходит ли моя работа для вашей задачи, и договоримся
              о формате и условиях.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
