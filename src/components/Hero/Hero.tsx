
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import heroCamera from "../../assets/images/hero-camera.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__container">

        <div className="hero__content">

          <span className="hero__eyebrow">
            <ShieldCheck size={17} />
            SOLUÇÕES EM SEGURANÇA ELETRÔNICA
          </span>

          <h1>
            Sua segurança
            <br />
            em <span>primeiro lugar.</span>
          </h1>

          <p className="hero__description">
            Proteja o que realmente importa com soluções completas
            em instalação e configuração de câmeras de segurança.
            Tecnologia, qualidade e atendimento especializado.
          </p>

          <div className="hero__actions">
            <a href="#contato" className="hero__button">
              Solicite um orçamento
              <ArrowRight size={19} />
            </a>
          </div>

          <div className="hero__trust">
            <CheckCircle2 size={19} />
            <span>Atendimento personalizado e confiável</span>
          </div>

          <div className="hero__highlights">
            <div className="hero__highlight">
              <ShieldCheck size={23} />
              <span>Mais proteção</span>
            </div>

            <div className="hero__highlight">
              <Camera size={23} />
              <span>Tecnologia e qualidade</span>
            </div>

            <div className="hero__highlight">
              <CheckCircle2 size={23} />
              <span>Suporte especializado</span>
            </div>
          </div>

        </div>

        <div className="hero__visual">

          <div className="hero__visual-glow" />

            <div className="hero__camera-card">
              <img
                src={heroCamera}
                alt="Câmera de segurança instalada em uma residência"
                className="hero__camera-image"
              />

              <span className="hero__camera-label">
                <span className="hero__status-dot" />
                SISTEMA DE SEGURANÇA
              </span>
            </div>
          <div className="hero__floating-card">
            <div className="hero__floating-icon">
              <ShieldCheck size={25} />
            </div>

            <div>
              <strong>Proteção inteligente</strong>
              <span>Segurança para seu patrimônio</span>
            </div>
          </div>

          <div className="hero__visual-decoration" />
        </div>

      </div>
    </section>
  );
}

export default Hero;
