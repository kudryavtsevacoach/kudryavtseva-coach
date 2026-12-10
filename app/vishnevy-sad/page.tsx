import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Авторский проект «Заговори» | Надежда Кудрявцева",
  description:
    "Пространство интеллектуального и творческого досуга. Первое направление — «Друзья по досугу: читаем иначе».",
};

export default function VishnevySadPage() {
  return (
    <div className="site-view" data-route="/vishnevy-sad">
      <div className="nk-home preview-page">
        <section className="section preview-intro">
          <div className="wrap about-profile">
            <div>
              <h1>Авторский проект «Заговори»</h1>
              <p className="preview-lead">
                Искусство как способ замечать, познавать себя и других.
              </p>
              <p className="meaning-intro">
                Пространство, где можно узнавать себя, выражать то, что для вас
                важно, и давать форму своим замыслам.
              </p>
              <p>
                <strong>Любить. Творить. Играть.</strong>
              </p>
            </div>
            <div className="w-42 max-w-full self-center justify-self-start min-[701px]:w-60 min-[701px]:justify-self-center">
              <Image
                src="/photos/zagovori.webp"
                alt="Эмблема проекта «Заговори» с цветущей вишнёвой ветвью"
                width={640}
                height={640}
                sizes="(max-width: 700px) 168px, 240px"
              />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap editorial-split">
            <div>
              <p className="eyebrow">Первое направление проекта</p>
              <h2 id="reading-title">Друзья по досугу: читаем иначе</h2>
            </div>
            <article
              className="preview-card editorial-body"
              aria-labelledby="reading-title"
            >
              <div className="meaning-intro">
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
                  Можно знакомиться со всеми предложенными материалами или
                  выбирать те, которые вам интересны.
                </p>
                <p>
                  <em>В собственном ритме. Из собственного интереса.</em>
                </p>
                <p>Автор и куратор — Надежда Кудрявцева.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section service-next">
          <div className="wrap service-next-card">
            <h2>Будем друзьями по досугу?</h2>
            <div className="actions">
              <Link href="/contacts" className="btn primary">
                Узнать о ближайшей встрече
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
