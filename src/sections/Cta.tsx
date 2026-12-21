import { ArrowRight, CalendarCheck, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "../utils/whatsapp";
import "./Cta.css";

function Cta() {
  return (
    <section className="cta" id="contato">
      <div className="container">
        <div className="cta__card">
          <div className="cta__icon">
            <CalendarCheck size={40} strokeWidth={1.6} />
          </div>

          <div className="cta__text">
            <h2>Solicite um orçamento</h2>
            <p>
              Estamos prontos para atender você! Clique no botão ao lado e
              fale com a gente pelo WhatsApp.
            </p>
          </div>

          <a
            href={getWhatsAppUrl()}
            className="cta__button"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} />
            Falar no WhatsApp
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Cta;