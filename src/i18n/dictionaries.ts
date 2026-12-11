import type { Locale } from "./config";

const pt = {
  nav: { home: "Início", products: "Produtos", about: "Sobre", blog: "Blog", faq: "FAQ", contact: "Contato" },
  footer: {
    tagline: "Engenharia de software e produtos digitais feitos no Brasil.",
    company: "Empresa",
    legal: "Legal",
    support: "Suporte",
    feedback: "Feedback",
    privacy: "Política de Privacidade",
    terms: "Termos de Uso",
    cookies: "Política de Cookies",
    cookieSettings: "Preferências de cookies",
    rights: "Todos os direitos reservados.",
    cnpj: "CNPJ",
  },
  common: { learnMore: "Saiba mais", visitSite: "Visitar site", backHome: "Voltar ao início", lastUpdated: "Última atualização" },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  nav: { home: "Home", products: "Products", about: "About", blog: "Blog", faq: "FAQ", contact: "Contact" },
  footer: {
    tagline: "Software engineering and digital products made in Brazil.",
    company: "Company",
    legal: "Legal",
    support: "Support",
    feedback: "Feedback",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    cookies: "Cookie Policy",
    cookieSettings: "Cookie preferences",
    rights: "All rights reserved.",
    cnpj: "CNPJ (Brazilian company ID)",
  },
  common: { learnMore: "Learn more", visitSite: "Visit website", backHome: "Back to home", lastUpdated: "Last updated" },
};

export const getDictionary = (locale: Locale): Dictionary => (locale === "en" ? en : pt);
