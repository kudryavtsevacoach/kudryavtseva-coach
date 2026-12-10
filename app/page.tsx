import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import OwnerArticle from "@/components/OwnerArticle";

export const metadata: Metadata = {
  title: "Надежда Кудрявцева — психолог и AQ-бизнес-коуч",
  description:
    "Личные и профессиональные переходы, развитие руководителей и команд.",
};

export default function Page() {
  return (
    <div className="site-view" data-route="/">
      <div id="home-page" className="nk-home">
        <section className="hero home-intro">
          <div className="wrap hero-grid">
            <div className="home-intro-copy">
              <p className="home-intro-name">Надежда Кудрявцева</p>

              <p className="home-intro-roles">
                Психолог · AQ-бизнес-коуч · Бизнес-тренер
              </p>

              <h1>Реализация себя в жизни и деятельности</h1>

              <p className="home-intro-lead">
                Помогаю найти новое направление, когда прежние ориентиры в жизни
                или работе уже не подходят. Обучаю собственников и руководителей
                делегированию и помогаю командам выстраивать совместную работу.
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
                sizes="(max-width: 760px) 90vw, 440px"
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
              <article className="direction preview-card refined-card">
                <h3>Для частных клиентов</h3>

                <p className="situation">
                  «Многое из задуманного уже получилось. А чего я хочу дальше,
                  пока не понимаю.»
                </p>

                <p>
                  С этим можно прийти, если меняется работа, привычная роль или
                  жизненный этап. Помогу осмыслить опыт, выбрать следующий шаг
                  или воплотить решение, которое вы уже приняли.
                </p>

                <ul className="service-list">
                  <li>Индивидуальный коучинг и психологическая работа</li>

                  <li>«Разобраться и выбрать действие»</li>

                  <li>Программа «Итоги. Фокус. Стратегия»</li>

                  <li>Внедрение стратегии</li>
                </ul>

                <div className="actions">
                  <Link className="btn" href="/services/personal-growth">
                    Форматы личной работы
                  </Link>
                </div>
              </article>

              <article className="direction preview-card refined-card">
                <h3>Для собственников и руководителей</h3>

                <p className="situation">
                  «Команда растёт, а моя управленческая нагрузка не
                  уменьшается.»
                </p>

                <p className="situation">
                  «Я недавно возглавил отдел. Как выстроить работу команды и
                  договориться об ответственности?»
                </p>

                <p>
                  Помогаю разбирать управленческие ситуации и развивать навыки
                  работы с командой. Например, как передавать задачи вместе с
                  полномочиями, договариваться о результате и давать обратную
                  связь.
                </p>

                <ul className="service-list">
                  <li>
                    Коучинг и психологическая работа для собственников и
                    топ-менеджеров
                  </li>

                  <li>Диагностика управленческих компетенций</li>

                  <li>«Руководитель-лидер» · AGPromotion</li>
                </ul>

                <div className="actions">
                  <Link className="btn" href="/services/for-leaders">
                    Форматы для руководителей
                  </Link>
                </div>
              </article>

              <article className="direction preview-card refined-card">
                <h3>Для команд и HR</h3>

                <p className="situation">
                  «Нужно понять, какие компетенции руководителей развивать под
                  задачи компании.»
                </p>

                <p>
                  Помогаю HR-директорам и руководителям корпоративного обучения
                  оценивать управленческие компетенции, составлять их матрицы и
                  проектировать программы развития.
                </p>

                <ul className="service-list">
                  <li>Оценка управленческих компетенций</li>

                  <li>Матрицы компетенций</li>

                  <li>Практикумы и деловые игры</li>

                  <li>«Руководитель-лидер» · AGPromotion</li>
                </ul>

                <div className="actions">
                  <Link className="btn" href="/services/for-teams">
                    Форматы для команд
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="culture" className="section culture">
          <div className="wrap culture-grid">
            <div className="culture-mark">
              <div className="culture-project">
                <h2 className="word">Авторский проект «ЗАГОВОРИ»</h2>

                <Image
                  src="/photos/zagovori.webp"
                  alt="Эмблема проекта «Заговори»: цветущая ветвь, отсылка к «Вишнёвому саду»"
                  width={640}
                  height={640}
                />

                <p className="culture-subtitle">
                  Искусство как способ замечать, познавать себя и других
                </p>

                <p>
                  Пространство, где можно узнавать себя, выражать то, что для
                  вас важно, и давать форму своим замыслам.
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
                вдумчивого чтения, интересных разговоров и бережного
                саморазвития.
              </p>

              <p>
                Я приглашаю замечать собственный отклик, слушать другие взгляды
                и формулировать свои мысли. Через чтение и разговор — расширять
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
                Мы обсудим, подходит ли моя работа для вашей задачи, и
                договоримся о формате и условиях.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
