import Link from "next/link";

import type { LegalSection } from "@/components/legal/LegalPage";
import type { Locale } from "@/i18n/config";
import { company, fullAddress } from "@/lib/company";
import { products } from "@/lib/products";

export const privacyTitle = { pt: "Política de Privacidade do Site", en: "Website Privacy Policy" };

const lgpd = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm";
const anpd = "https://www.gov.br/anpd/pt-br";
const email = <a href={`mailto:${company.email}`}>{company.email}</a>;

export function sitePrivacy(locale: Locale): LegalSection[] {
  const appPolicies = (
    <ul>
      {products.map(({ slug, name }) => (
        <li key={slug}><Link href={`/${locale}/products/${slug}/privacy`}>{name}</Link></li>
      ))}
    </ul>
  );

  if (locale === "en") return [
    { id: "scope", title: "Scope and controller", content: <>
      <p>This policy applies to the TheXCodes institutional website. The controller is {company.legalName}, registered in Brazil under CNPJ {company.cnpj}, with its address at {fullAddress}. Contact our data protection officer (DPO) at {email}.</p>
      <p>Each app has its own privacy policy covering personal data processed in connection with that app.</p>
      {appPolicies}
    </> },
    { id: "data", title: "Data, purposes and legal bases", content: <>
      <p>We process personal data under the <a href={lgpd}>Brazilian General Data Protection Law (LGPD), Law No. 13,709/2018</a>. The applicable basis under Article 7 depends on the purpose.</p>
      <ul>
        <li><strong>Technical browsing data.</strong> Hosting may record IP addresses, request times, requested URLs, and browser or device details. We use them to deliver pages, diagnose faults and protect the website from abuse, based on legitimate interest (Art. 7, IX), subject to necessity and consideration of visitors’ rights.</li>
        <li><strong>Cookie preferences.</strong> A first-party cookie stores your choice so we can honor it, based on our legitimate interest in managing your preferences (Art. 7, IX).</li>
        <li><strong>Analytics.</strong> If you consent (Art. 7, I), Google Analytics may receive cookie identifiers, pages visited, interactions, device and browser details, and approximate location derived from the connection. We use this information to measure usage and improve the site. You can withdraw consent at any time through <Link href="/en/cookies">Cookie Policy</Link> or the footer.</li>
        <li><strong>Voluntary email correspondence.</strong> We process your email address, any name you provide, and the message and attachments you choose to send. We use these to respond and follow up, based on legitimate interest (Art. 7, IX) or to take steps at your request before entering a contract or to perform it (Art. 7, V). Where applicable, we also process data to comply with legal obligations (Art. 7, II) or exercise rights in proceedings (Art. 7, VI).</li>
      </ul>
    </> },
    { id: "providers", title: "Service providers and disclosures", content: <>
      <p>Vercel hosts and delivers the website and may process technical request data. Google provides Analytics when you authorize it. Hygraph is the content management system used to publish blog content. The website fetches published content from Hygraph. We may also disclose data to competent authorities when legally required.</p>
    </> },
    { id: "transfers", title: "International transfers", content: <>
      <p>Service providers may process data outside Brazil. Where an international transfer occurs, we use the applicable mechanism under Article 33 of the LGPD and ANPD rules, such as an applicable adequacy decision or ANPD standard contractual clauses. Contact the DPO to ask about the safeguards applicable to a transfer.</p>
    </> },
    { id: "retention", title: "Retention", content: <>
      <p>We keep technical records for the time needed for operations, security and any applicable legal retention requirements. We keep correspondence for as long as needed to handle the request and, when applicable, to comply with legal duties or exercise rights. We then delete or anonymize the data where appropriate. The <Link href="/en/cookies">Cookie Policy</Link> lists browser cookie lifetimes. Analytics records held by the service are subject to the property’s retention settings.</p>
    </> },
    { id: "rights", title: "Your rights and how to exercise them", content: <>
      <p>Under Article 18 of the LGPD, you may request confirmation of processing and access to your data, correction of incomplete, inaccurate or outdated data, anonymization, blocking or deletion of unnecessary or excessive data or data processed unlawfully, and portability subject to applicable rules and trade and industrial secrets.</p>
      <p>You may also request deletion of data processed with consent, subject to Article 16 exceptions, information about public and private entities with which we share data, and information about refusal of consent and its consequences. You may withdraw consent free of charge, object to processing carried out without consent that fails to comply with the LGPD, and petition the <a href={anpd}>Brazilian data protection authority (ANPD)</a> or applicable consumer protection bodies.</p>
      <p>Send your request to the DPO at {email}. Include enough information for us to locate your records. We may ask for proportionate identity verification and will respond within applicable statutory deadlines.</p>
    </> },
    { id: "security", title: "Security", content: <p>We use technical and organizational safeguards appropriate to the risks, including encrypted connections and restricted access to administrative tools. If an incident triggers notice duties under the LGPD, we will notify the ANPD and affected individuals as required.</p> },
    { id: "minors", title: "Children and adolescents", content: <p>The site is intended for a general audience and does not solicit personal data from children or adolescents. If you are a parent or guardian and believe a minor sent us personal data, contact the DPO. Where applicable, we handle such data in the minor’s best interests and in accordance with Article 14 of the LGPD.</p> },
    { id: "changes", title: "Changes and contact", content: <p>We publish updates here with a new date. When required, we provide additional notice or seek fresh consent. For questions or requests, contact {email}.</p> },
  ];

  return [
    { id: "scope", title: "Escopo e controladora", content: <>
      <p>Esta política se aplica ao site institucional da TheXCodes. A controladora é {company.legalName}, CNPJ {company.cnpj}, com endereço em {fullAddress}. O canal de contato do encarregado de dados (DPO) é {email}.</p>
      <p>Cada aplicativo possui política própria, que descreve o tratamento de dados pessoais relacionado ao respectivo app.</p>
      {appPolicies}
    </> },
    { id: "data", title: "Dados, finalidades e bases legais", content: <>
      <p>Tratamos dados pessoais conforme a <a href={lgpd}>Lei Geral de Proteção de Dados Pessoais (LGPD), Lei nº 13.709/2018</a>. A base legal do art. 7º depende da finalidade do tratamento.</p>
      <ul>
        <li><strong>Dados técnicos de navegação.</strong> A hospedagem pode registrar endereço IP, horários das requisições, URLs acessadas e informações sobre o navegador ou dispositivo. Usamos esses dados para entregar as páginas, diagnosticar falhas e proteger o site contra abusos, com base no legítimo interesse (art. 7º, IX), observadas a necessidade e a proteção dos direitos dos visitantes.</li>
        <li><strong>Preferências de cookies.</strong> Um cookie próprio guarda sua escolha para que possamos respeitá-la, com base no legítimo interesse de gerenciar suas preferências (art. 7º, IX).</li>
        <li><strong>Análise de navegação.</strong> Com seu consentimento (art. 7º, I), o Google Analytics pode receber identificadores de cookies, páginas visitadas, interações, informações sobre o navegador e dispositivo e localização aproximada derivada da conexão. Usamos essas informações para medir o uso e melhorar o site. Você pode revogar o consentimento a qualquer momento pela <Link href="/pt/cookies">Política de Cookies</Link> ou pelo rodapé.</li>
        <li><strong>E-mails enviados voluntariamente.</strong> Tratamos seu endereço eletrônico, o nome que você informar e a mensagem e os anexos enviados. Usamos esses dados para responder e acompanhar o pedido, com base no legítimo interesse (art. 7º, IX) ou para executar contrato ou procedimentos preliminares solicitados por você (art. 7º, V). Quando aplicável, também tratamos dados para cumprir obrigação legal (art. 7º, II) ou exercer direitos em processos (art. 7º, VI).</li>
      </ul>
    </> },
    { id: "providers", title: "Prestadores e compartilhamento", content: <>
      <p>A Vercel hospeda e entrega o site e pode tratar dados técnicos das requisições. O Google fornece o Analytics quando você autoriza. O Hygraph é o sistema de gestão de conteúdo usado na publicação do blog. O site consulta o conteúdo publicado no Hygraph. Também podemos compartilhar dados com autoridades competentes quando houver obrigação legal.</p>
    </> },
    { id: "transfers", title: "Transferências internacionais", content: <>
      <p>Prestadores podem tratar dados fora do Brasil. Quando houver transferência internacional, adotamos o mecanismo aplicável previsto no art. 33 da LGPD e na regulamentação da ANPD, como decisão de adequação aplicável ou cláusulas-padrão contratuais da ANPD. Consulte o encarregado para saber quais garantias se aplicam a uma transferência.</p>
    </> },
    { id: "retention", title: "Retenção", content: <>
      <p>Mantemos registros técnicos pelo tempo necessário à operação, à segurança e ao cumprimento de prazos legais aplicáveis. Conservamos comunicações pelo tempo necessário para atender à solicitação e, quando aplicável, cumprir deveres legais ou exercer direitos. Após esse período, eliminamos ou anonimizamos os dados conforme o caso. A <Link href="/pt/cookies">Política de Cookies</Link> informa a duração dos cookies no navegador. Os registros mantidos no Analytics seguem as configurações de retenção da propriedade.</p>
    </> },
    { id: "rights", title: "Direitos do titular e como exercê-los", content: <>
      <p>Nos termos do art. 18 da LGPD, você pode solicitar confirmação do tratamento, acesso aos dados, correção de dados incompletos, inexatos ou desatualizados, anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei, e portabilidade, observadas as regras aplicáveis e os segredos comercial e industrial.</p>
      <p>Você também pode solicitar a eliminação de dados tratados com consentimento, observadas as exceções do art. 16, informações sobre entidades públicas e privadas com as quais compartilhamos dados e sobre a possibilidade de negar consentimento e suas consequências. Você pode revogar o consentimento gratuitamente, opor-se a tratamento dispensado de consentimento que descumpra a LGPD e peticionar perante a <a href={anpd}>Autoridade Nacional de Proteção de Dados (ANPD)</a> ou os órgãos de defesa do consumidor competentes.</p>
      <p>Envie a solicitação ao encarregado pelo e-mail {email}. Informe o necessário para identificarmos o pedido. Podemos solicitar verificação proporcional da sua identidade e responderemos nos prazos legais aplicáveis.</p>
    </> },
    { id: "security", title: "Segurança", content: <p>Adotamos medidas técnicas e administrativas proporcionais aos riscos, incluindo conexões criptografadas e acesso restrito a ferramentas administrativas. Em caso de incidente sujeito a comunicação pela LGPD, notificaremos a ANPD e os titulares afetados conforme a regulamentação aplicável.</p> },
    { id: "minors", title: "Crianças e adolescentes", content: <p>O site é voltado ao público geral e não solicita dados pessoais de crianças ou adolescentes. Se você for responsável e acreditar que um menor enviou dados pessoais, entre em contato com o encarregado. Quando aplicável, tratamos esses dados de acordo com o melhor interesse do menor e o art. 14 da LGPD.</p> },
    { id: "changes", title: "Alterações e contato", content: <p>Publicamos alterações nesta página com a nova data. Quando exigido, comunicaremos a mudança por meio adicional ou solicitaremos novo consentimento. Para dúvidas ou pedidos, escreva para {email}.</p> },
  ];
}
