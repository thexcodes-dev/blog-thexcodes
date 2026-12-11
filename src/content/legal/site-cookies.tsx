import Link from "next/link";

import { CookieSettingsButton } from "@/components/consent";
import type { LegalSection } from "@/components/legal/LegalPage";
import type { Locale } from "@/i18n/config";
import { company } from "@/lib/company";

export const cookiesTitle = { pt: "Política de Cookies", en: "Cookie Policy" };

export function siteCookies(locale: Locale): LegalSection[] {
  const en = locale === "en";
  const rows = [
    { name: "txc_consent", type: en ? "Necessary" : "Necessário", duration: en ? "180 days" : "180 dias", provider: "TheXCodes", purpose: en ? "Remembers your cookie preferences." : "Registra suas preferências de cookies." },
    { name: "_ga", type: en ? "Analytics" : "Analítico", duration: en ? "2 years" : "2 anos", provider: "Google", purpose: en ? "Distinguishes browsers for aggregate site measurement." : "Distingue navegadores para medir o uso do site de forma agregada." },
    { name: "_ga_<id>", type: en ? "Analytics" : "Analítico", duration: en ? "2 years" : "2 anos", provider: "Google", purpose: en ? "Persists session state for the Analytics property." : "Mantém o estado da sessão para a propriedade do Analytics." },
  ];

  return [
    { id: "about", title: en ? "How we use cookies" : "Como usamos cookies", content: en
      ? <p>Cookies are small records stored by your browser. We use a necessary cookie to remember your choice. Google Analytics runs only if it is configured on this site and you allow analytics. We use it to measure visits and interactions. Advertising consent settings are always denied.</p>
      : <p>Cookies são pequenos registros armazenados pelo navegador. Usamos um cookie necessário para lembrar sua escolha. O Google Analytics só é carregado quando está configurado no site e você permite o uso de analíticos. Ele mede visitas e interações. As permissões relacionadas a publicidade permanecem desativadas.</p> },
    { id: "inventory", title: en ? "Cookie inventory" : "Cookies utilizados", content: <>
      <div className="overflow-x-auto" role="region" tabIndex={0} aria-label={en ? "Cookie table" : "Tabela de cookies"}>
        <table>
          <thead>
            <tr>
              <th scope="col">Cookie</th>
              <th scope="col">{en ? "Category" : "Categoria"}</th>
              <th scope="col">{en ? "Lifetime" : "Duração"}</th>
              <th scope="col">{en ? "Provider" : "Fornecedor"}</th>
              <th scope="col">{en ? "Purpose" : "Finalidade"}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ name, type, duration, provider, purpose }) => (
              <tr key={name}>
                <th scope="row"><code>{name}</code></th>
                <td>{type}</td>
                <td>{duration}</td>
                <td>{provider}</td>
                <td>{purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>{en ? "Analytics lifetimes reflect Google’s defaults. Your browser may apply a shorter limit." : "Os prazos dos cookies analíticos seguem os padrões do Google. Seu navegador pode aplicar um limite menor."}{" "}
        <a href="https://support.google.com/analytics/answer/11397207">{en ? "Google Analytics cookie documentation" : "Documentação de cookies do Google Analytics"}</a>.
      </p>
    </> },
    { id: "manage", title: en ? "Managing your preferences" : "Como gerenciar suas preferências", content: <>
      <p>{en
        ? "You can accept or reject analytics in the banner or change your choice at any time below or in the footer. Withdrawing consent stops Analytics collection on the site and removes its cookies for this site. Withdrawal applies going forward."
        : "Você pode aceitar ou rejeitar cookies analíticos no banner ou alterar sua escolha a qualquer momento abaixo ou no rodapé. A revogação interrompe a coleta pelo Analytics no site e remove seus cookies neste site. A revogação produz efeitos a partir da alteração."}</p>
      <CookieSettingsButton label={en ? "Cookie preferences" : "Preferências de cookies"} />
      <p>{en
        ? "You can also block or delete cookies in your browser’s privacy settings. If you delete or block the preference cookie, the site may ask for your choice again."
        : "Você também pode bloquear ou excluir cookies nas configurações de privacidade do navegador. Se excluir ou bloquear o cookie de preferências, o site poderá solicitar sua escolha novamente."}</p>
    </> },
    { id: "contact", title: en ? "Privacy and contact" : "Privacidade e contato", content:
      <p>{en ? "For information about your data and rights, see our " : "Para informações sobre seus dados e direitos, consulte nossa "}
        <Link href={`/${locale}/privacy`}>{en ? "Website Privacy Policy" : "Política de Privacidade do Site"}</Link>.{" "}
        {en ? "Contact us at " : "Fale conosco em "}<a href={`mailto:${company.email}`}>{company.email}</a>.
      </p> },
  ];
}
