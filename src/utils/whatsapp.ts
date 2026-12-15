const PHONE = "+5519989588144";

export type Service =
  | "Instalação de câmeras"
  | "Monitoramento remoto"
  | "Configuração de equipamentos"
  | "Manutenção e suporte";

export function getWhatsAppUrl(service?: Service): string {
  const message = service
    ? `Olá! Gostaria de um orçamento para: ${service}.`
    : "Olá! Gostaria de solicitar um orçamento.";

  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}