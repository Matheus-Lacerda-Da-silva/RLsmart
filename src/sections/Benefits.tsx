
import {
  Check,
  ShieldCheck,
  Clock,
  Headset,
  Award,
} from "lucide-react";

import "./Benefits.css";

const benefits = [
  "Atendimento personalizado",
  "Soluções para residências e empresas",
  "Configuração de acesso remoto",
  "Suporte e orientação ao cliente",
];

function Benefits() {
  return (
    <section className="benefits" id="diferenciais">
      <div className="container">

        <div className="benefits__container">

          <div className="benefits__content">
            <span className="section-label">
              POR QUE ESCOLHER A RLSMART?
            </span>

            <h2>
              Segurança e tranquilidade
              <span> para o que importa.</span>
            </h2>

            <p className="benefits__description">
              Cada projeto é pensado para atender às
              necessidades do cliente, oferecendo soluções
              de segurança eletrônica com qualidade e atenção
              em cada etapa.
            </p>

            <ul className="benefits__list">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span className="benefits__check">
                    <Check size={15} />
                  </span>

                  {benefit}
                </li>
              ))}
            </ul>

            <a href="#contato" className="benefits__button">
              Fale conosco
            </a>
          </div>

          <div className="benefits__visual">

            <div className="benefits__image-placeholder">
              <div className="benefits__image-icon">
                <ShieldCheck size={100} strokeWidth={1.2} />
              </div>

              <span>PROTEÇÃO E MONITORAMENTO</span>
            </div>

            <div className="benefits__floating-card">
              <div>
                <Clock size={23} />
              </div>

              <span>
                <strong>Mais tranquilidade</strong>
                <small>Proteção no dia a dia</small>
              </span>
            </div>

          </div>
        </div>

        <div className="benefits__highlights">
          <div>
            <ShieldCheck size={32} />
            <span>Mais proteção para você e sua família</span>
          </div>

          <div>
            <Award size={32} />
            <span>Atenção em cada detalhe</span>
          </div>

          <div>
            <Headset size={32} />
            <span>Suporte ao cliente</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Benefits;
