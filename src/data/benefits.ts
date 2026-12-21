import { Award, Headset, ShieldCheck, type LucideIcon } from "lucide-react";

export const benefits: string[] = [
  "Atendimento personalizado",
  "Soluções para residências e empresas",
  "Configuração de acesso remoto",
  "Suporte e orientação ao cliente",
];

export interface Highlight {
  icon: LucideIcon;
  text: string;
}

export const highlights: Highlight[] = [
  { icon: ShieldCheck, text: "Mais proteção para você e sua família" },
  { icon: Award, text: "Atenção em cada detalhe" },
  { icon: Headset, text: "Suporte ao cliente" },
];