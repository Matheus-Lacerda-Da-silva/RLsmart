import { ArrowRight, Camera } from "lucide-react";
import { specialties } from "../data/about";
import aboutCamera from "../assets/images/about-camera.jpg";
import "./About.css";

function About() {
  return (
    <section className="about" id="sobre">
      <div className="container">
        <div className="about__container">
          <div className="about__visual">
            <div className="about__visual-main">
              <img
                src={aboutCamera}
                alt="Câmera de segurança instalada em ambiente residencial"
                className="about__image"
              />
            </div>

            <div className="about__floating-card">
              <Camera size={25} />
              <div>
                <strong>Segurança inteligente</strong>
                <span>Tecnologia e proteção</span>
              </div>
            </div>
          </div>

          <div className="about__content">
            <span className="section-label">CONHEÇA A RLSMART</span>

            <h2>
              Tecnologia e segurança
              <span> para sua tranquilidade.</span>
            </h2>

            <p className="about__description">
              A RLSmart oferece soluções em CFTV e automação residencial,
              buscando unir tecnologia, praticidade e segurança para
              residências e ambientes comerciais.
            </p>

            <p className="about__description">
              Nosso objetivo é ajudar cada cliente a encontrar soluções
              adequadas às suas necessidades, proporcionando mais
              tranquilidade e facilidade no dia a dia.
            </p>

            <div className="about__specialties">
              {specialties.map(({ icon: Icon, title, description }) => (
                <div className="about__specialty" key={title}>
                  <div className="about__specialty-icon">
                    <Icon size={23} />
                  </div>
                  <div>
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </div>
                </div>
              ))}
            </div>

            <a href="#servicos" className="about__button">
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