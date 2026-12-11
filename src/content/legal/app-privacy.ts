import type { Locale } from "@/i18n/config";
import type { ProductSlug } from "@/lib/products";

type AppPrivacySection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export const appPrivacy = {
  plenavia: {
    pt: [
      {
        id: "data",
        title: "Dados de saúde e finalidade",
        // TODO(leandro): revisar os campos coletados e o fluxo de consentimento específico no app.
        paragraphs: [
          "A Plenavia trata as observações de ciclo, os sinais de fertilidade e as anotações de saúde que você registra para organizar suas observações e exibir seu histórico. Essas informações são dados pessoais sensíveis. A base legal desse tratamento é o consentimento específico e destacado para essas finalidades, nos termos do art. 11, I, da LGPD.",
        ],
      },
      {
        id: "storage",
        title: "Armazenamento no dispositivo e iCloud",
        // TODO(leandro): revisar a implementação do CloudKit, os controles de sincronização, os backups e os SDKs incluídos.
        paragraphs: [
          "Os registros ficam no seu dispositivo. Se você habilitar a sincronização, os registros poderão ser sincronizados entre seus dispositivos por meio do iCloud da sua conta Apple (CloudKit). A Apple opera esse serviço conforme seus próprios termos e política de privacidade.",
          "A Plenavia não vende dados, não exibe publicidade e não rastreia você entre apps ou sites de outras empresas. O app não usa o App Tracking Transparency (ATT).",
        ],
      },
      {
        id: "deletion",
        title: "Retenção, exclusão e revogação",
        // TODO(leandro): revisar as opções de exclusão e o alcance da remoção em dispositivos sincronizados e backups.
        paragraphs: [
          "Os registros ficam no dispositivo até que você os exclua. Você pode gerenciar ou apagar seus registros pelo app. Se usou a sincronização, mantenha-a ativa até que as exclusões sejam propagadas aos demais dispositivos. Cópias em backups podem seguir o ciclo de retenção do respectivo serviço.",
          "Você pode revogar o consentimento pelo canal do encarregado indicado abaixo. Para interromper a sincronização, desative o acesso da Plenavia ao iCloud. A revogação vale para o tratamento futuro. Se quiser remover registros existentes, use também a opção de exclusão.",
        ],
      },
    ],
    en: [
      {
        id: "data",
        title: "Health data and purpose",
        paragraphs: [
          "Plenavia processes the cycle observations, fertility signs, and health notes you enter to organize your observations and display your history. This information is sensitive personal data. Under Article 11(I) of the LGPD, the legal basis is your specific, expressly presented consent for these purposes.",
        ],
      },
      {
        id: "storage",
        title: "On-device and iCloud storage",
        paragraphs: [
          "Records are stored on your device. If you enable syncing, records can sync across your devices using your Apple account’s iCloud (CloudKit). Apple operates that service under its own terms and privacy policy.",
          "Plenavia does not sell data, show advertising, or track you across other companies’ apps and websites. The app does not use App Tracking Transparency (ATT).",
        ],
      },
      {
        id: "deletion",
        title: "Retention, deletion and withdrawal",
        paragraphs: [
          "Records stay on your device until you delete them. You can manage or delete records in the app. If you used syncing, keep it enabled until deletions reach your other devices. Backup copies may follow the relevant service’s retention cycle.",
          "You can withdraw consent by contacting the DPO below. To stop syncing, disable Plenavia’s access to iCloud. Withdrawal applies to future processing. To remove existing records, also use the deletion option.",
        ],
      },
    ],
  },
  fendle: {
    pt: [
      {
        id: "data",
        title: "Dados de conta e conteúdo de carreira",
        // TODO(leandro): revisar os campos da conta, as categorias de conteúdo e os fluxos de tratamento no produto.
        paragraphs: [
          "O Fendle trata seu nome e endereço de e-mail para operar sua conta e responder a pedidos de suporte. Também trata o conteúdo de carreira que você envia, como seus objetivos, experiência profissional e respostas de prática, para fornecer as funcionalidades solicitadas, como preparação para entrevistas e planejamento de desenvolvimento.",
          "O tratamento necessário à prestação do serviço se baseia na execução do contrato ou de procedimentos preliminares solicitados por você (art. 7º, V, da LGPD). Quando aplicável, tratamos dados para cumprir obrigação legal (art. 7º, II) ou exercer direitos em processos (art. 7º, VI). Envie apenas as informações necessárias para o recurso que estiver usando.",
        ],
      },
      {
        id: "ai",
        title: "Processamento por inteligência artificial",
        // TODO(leandro): revisar os provedores, os dados encaminhados, as opções antitreinamento e a retenção desses subprocessadores.
        paragraphs: [
          "Quando você usa um recurso de IA, o Fendle pode enviar a provedores de IA, como subprocessadores, o conteúdo e o contexto necessários para gerar a resposta. Quando o provedor oferece essa opção, configuramos o serviço para que os dados enviados não sejam usados no treinamento de modelos de terceiros.",
          "O tratamento por prestadores pode ocorrer fora do Brasil. Quando houver transferência internacional, adotamos o mecanismo aplicável previsto no art. 33 da LGPD e na regulamentação da ANPD. Você pode solicitar ao encarregado informações sobre compartilhamento e garantias de transferência.",
        ],
      },
      {
        id: "deletion",
        title: "Retenção e exclusão de conta",
        // TODO(leandro): revisar o fluxo de exclusão no app, os prazos de retenção e a remoção de backups e cópias nos prestadores.
        paragraphs: [
          "Mantemos dados de conta e conteúdo de carreira pelo tempo necessário para prestar o serviço e atender às finalidades descritas. Você pode solicitar a exclusão da conta pelo app ou por e-mail ao encarregado indicado abaixo.",
          "Após a exclusão, eliminamos ou anonimizamos os dados associados, conforme o caso. Eventuais cópias de segurança expiram de acordo com seu ciclo de retenção. Podemos conservar dados quando necessário para cumprir obrigação legal ou exercer direitos, nos limites aplicáveis.",
        ],
      },
    ],
    en: [
      {
        id: "data",
        title: "Account data and career content",
        paragraphs: [
          "Fendle processes your name and email address to operate your account and handle support requests. It also processes career content you submit, such as goals, work experience, and practice answers, to deliver requested features such as interview preparation and development planning.",
          "Processing needed to deliver the service is based on performance of a contract or steps requested before entering one (Article 7(V) of the LGPD). Where applicable, we process data to comply with legal duties (Article 7(II)) or to exercise rights in proceedings (Article 7(VI)). Submit only the information needed for the feature you are using.",
        ],
      },
      {
        id: "ai",
        title: "AI processing",
        paragraphs: [
          "When you use an AI feature, Fendle may send the content and context needed to generate a response to AI providers acting as subprocessors. Where a provider offers that option, we configure the service so submitted data is not used to train third-party models.",
          "Providers may process data outside Brazil. For international transfers, we use the applicable mechanism under Article 33 of the LGPD and ANPD rules. You may ask the DPO about data sharing and transfer safeguards.",
        ],
      },
      {
        id: "deletion",
        title: "Retention and account deletion",
        paragraphs: [
          "We keep account data and career content for as long as needed to provide the service and fulfill the purposes described here. You can request account deletion through the app or by emailing the DPO below.",
          "After account deletion, we delete or anonymize associated data as appropriate. Backup copies expire according to their retention cycle. We may retain data when needed to comply with legal obligations or exercise rights, within applicable limits.",
        ],
      },
    ],
  },
} satisfies Record<ProductSlug, Record<Locale, AppPrivacySection[]>>;
