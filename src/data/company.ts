export interface Company {
  name: string;
  phone: string;
  email: string;
  location: string;
}

export const company: Company = {
  name: "RLSmart",
  phone: "(19) 00000-0000",
  email: "contato@rlsmart.com.br",
  location: "Campinas/SP e região",
};

export interface navLink {
  label: string;
  href: string;
}

export const navLinks: navLink[] = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];