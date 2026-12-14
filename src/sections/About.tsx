
import {
  ArrowRight,
  Camera,
  Home,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import aboutCamera from "../assets/images/about-camera.jpg";

import "./About.css";

const specialties = [
  {
    icon: Camera,
    title: "CFTV",
    description: "Soluções em câmeras e monitoramento.",
  },
  {
    icon: Home,
    title: "Automação residencial",
    description: "Tecnologia para facilitar o dia a dia.",
  },
  {
    icon: Wifi,
    title: "Conectividade",
    description: "Equipamentos integrados e conectados.",
  },
];

function About() {
  return (
    <section className="about" id="sobre">
      <div className="container">

        <div className="about__container">

          <div className="about__visual">
            <div className="about__visual-main">
              <div className="about__visual-icon">
                <ShieldCheck size={90} strokeWidth={1.3} />
              </div>

              <span className="about__visual-caption">
                CFTV E AUTOMAÇÃO RESIDENCIAL
              </span>
            </div>

            <div className="about__visual-decoration" />

            <div className="about__floating-card">
              <Camera size={25} />

              <div>
                <strong>Segurança inteligente</strong>
                <span>Tecnologia e proteção</span>
              </div>
            </div>
          </div>

          <div className="about__content">

            <span className="section-label">
              CONHEÇA A RLSMART
            </span>

            <h2>
              Tecnologia e segurança
              <span> para sua tranquilidade.</span>
            </h2>

            <p className="about__description">
              A RLSmart oferece soluções em CFTV e automação
              residencial, buscando unir tecnologia,
              praticidade e segurança para residências
              e ambientes comerciais.
            </p>

            <p className="about__description">
              Nosso objetivo é ajudar cada cliente a encontrar
              soluções adequadas às suas necessidades,
              proporcionando mais tranquilidade e facilidade
              no dia a dia.
            </p>

            <div className="about__specialties">
              {specialties.map((specialty) => {
                const Icon = specialty.icon;

                return (
                  <div
                    className="about__specialty"
                    key={specialty.title}
                  >
                    <div className="about__specialty-icon">
                      <Icon size={23} />
                    </div>

                    <div>
                      <strong>{specialty.title}</strong>
                      <span>{specialty.description}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <a href="#contato" className="about__button">
              Conheça nossas soluções
              <ArrowRight size={18} />
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
