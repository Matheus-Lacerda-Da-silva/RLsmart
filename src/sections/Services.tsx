
import {
  Camera,
  Monitor,
  Settings,
  Headset,
} from "lucide-react";

import "./Services.css";

const services = [
  {
    icon: Camera,
    title: "Instalação de Câmeras",
    description:
      "Instalação de sistemas de monitoramento para residências, comércios e empresas.",
  },
  {
    icon: Monitor,
    title: "Monitoramento Remoto",
    description:
      "Acesso às imagens das câmeras diretamente pelo celular ou computador.",
  },
  {
    icon: Settings,
    title: "Configuração de Equipamentos",
    description:
      "Configuração de câmeras, gravadores DVR/NVR e aplicativos de monitoramento.",
  },
  {
    icon: Headset,
    title: "Manutenção e Suporte",
    description:
      "Auxílio técnico, manutenção e suporte para manter seu sistema funcionando.",
  },
];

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
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Services;
