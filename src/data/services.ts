import {
  Camera,
  Monitor,
  Settings,
  Headset,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "../utils/whatsapp";

export interface ServiceItem {
  icon: LucideIcon;
  title: Service;
  description: string;
}

export const services: ServiceItem[] = [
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