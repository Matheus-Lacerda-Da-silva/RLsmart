import { Camera, Home, Wifi, type LucideIcon } from "lucide-react";

export interface Specialty {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const specialties: Specialty[] = [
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