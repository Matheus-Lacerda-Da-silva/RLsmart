import { ArrowRight } from "lucide-react";
import { services } from "../data/services";
import { getWhatsAppUrl } from "../utils/whatsapp";
import "./Services.css";



function Services() {
  return (
    <section className="services" id="servicos">
      <div className="container">

        <div className="services__heading">
          <span className="section-label">O QUE FAZEMOS</span>

          <h2>
            Nossos <span>Serviços</span>
          </h2>

          <p>
            Soluções completas para proteger sua casa,
            comércio ou empresa.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.title}>
                <div className="service-card__icon">
                  <Icon size={34} strokeWidth={1.8} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
                <a
                  href={getWhatsAppUrl(service.title)}
                  className="service-card__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pedir orçamento
                  <ArrowRight size={16} />
                </a>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Services;
