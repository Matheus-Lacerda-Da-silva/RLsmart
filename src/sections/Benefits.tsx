import { Check, Clock, MessageCircle } from "lucide-react";
import { benefits, highlights } from "../data/benefits";
import { getWhatsAppUrl } from "../utils/whatsapp";
import monitoringImage from "../assets/images/smart-monitoring.jpg";
import "./Benefits.css";

function Benefits() {
  return (
    <section className="benefits" id="diferenciais">
      <div className="container">
        <div className="benefits__container">
          <div className="benefits__content">
            <span className="section-label">POR QUE ESCOLHER A RLSMART?</span>

            <h2>
              Segurança e tranquilidade
              <span> para o que importa.</span>
            </h2>

            <p className="benefits__description">
              Cada projeto é pensado para atender às necessidades do cliente,
              oferecendo soluções de segurança eletrônica com qualidade e
              atenção em cada etapa.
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

            <a
              href={getWhatsAppUrl()}
              className="benefits__button"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              Fale conosco
            </a>
          </div>
          <div className="benefits__visual">
            <div className="benefits__image-wrapper">
              <img
                src={monitoringImage}
                alt="Monitoramento das câmeras pelo celular"
                className="benefits__image"
              />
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
          {highlights.map(({ icon: Icon, text }) => (
            <div key={text}>
              <Icon size={32} />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;