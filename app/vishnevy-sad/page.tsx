import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Авторский проект «Заговори» | Надежда Кудрявцева",
  description:
    "Авторский проект «Заговори» — пространство встреч на стыке психологии и искусства.",
};

export default function VishnevySadPage() {
  return (
    <div className="nk-home preview-page">
      <section className="section preview-intro">
        <div className="wrap">
          <h1>Авторский проект «Заговори»</h1>
          <p className="preview-lead">
            Пространство встреч на стыке психологии и искусства — там, где
            личное развитие говорит на языке литературы, кино и живого
            разговора.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap compact-state">
          <div className="preview-card">
            <h2>Друзья по досугу: читаем иначе</h2>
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
              <p>В собственном ритме. Из собственного интереса.</p>
              <p>Автор и куратор — Надежда Кудрявцева.</p>
            </div>
            <div className="actions">
              <Link href="/contacts" className="btn">
                Узнать о ближайшей встрече
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
