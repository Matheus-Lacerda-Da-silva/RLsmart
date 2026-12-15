import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import heroCamera from "../../assets/images/hero-camera.png";
import "./Hero.css";
import { getWhatsAppUrl } from "../../utils/whatsapp";


function Hero() {
  return (
    <section className="hero" id="inicio">
      <img
        src={heroCamera}
        alt="Câmera de segurança instalada em uma residência"
        className="hero__background"
      />

      <div className="hero__container">
        <div className="hero__content">
          <h1>
            Sua segurança
            <br />
            em <span>primeiro lugar</span>
          </h1>

          <p className="hero__description">
            Instalação e configuração de câmeras de segurança com tecnologia
            de qualidade, suporte especializado e atendimento personalizado.
          </p>

          <a
            href={getWhatsAppUrl()}
            className="hero__button"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} />
            Solicite um orçamento
            <ArrowRight size={19} />
          </a>

          <div className="hero__trust">
            <CheckCircle2 size={19} />
            <span>Atendimento rápido e confiável</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;