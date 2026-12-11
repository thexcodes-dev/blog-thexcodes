// Dados oficiais conforme Cartão CNPJ — manter exatamente como na Receita Federal.
export const company = {
  legalName: "THE XCODES PRESTACAO DE SERVICOS LTDA",
  tradeName: "The XCodes Tecnologia",
  brand: "TheXCodes",
  cnpj: "23.369.758/0001-05",
  foundedAt: "2015-09-29",
  address: {
    street: "Rua Vera Lúcia Pereira, 166",
    district: "Goiânia",
    city: "Belo Horizonte",
    state: "MG",
    zip: "31950-060",
    country: "Brasil",
  },
  email: "leandro@thexcodes.com",
  phone: "+55 (31) 3488-6575",
  site: "https://www.thexcodes.com",
  instagram: "https://www.instagram.com/thexcodes/",
} as const;

export const fullAddress = `${company.address.street} – ${company.address.district}, ${company.address.city} – ${company.address.state}, CEP ${company.address.zip}, ${company.address.country}`;

export function mailto(subject: string, body = "") {
  const params = new URLSearchParams({ subject, ...(body ? { body } : {}) });
  return `mailto:${company.email}?${params.toString().replace(/\+/g, "%20")}`;
}
