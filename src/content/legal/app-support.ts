import type { Locale } from "@/i18n/config";
import type { ProductSlug } from "@/lib/products";

type Question = { question: string; answer: string };

export const appSupport = {
  plenavia: {
    pt: [
      { question: "Como registro uma observação?", answer: "Abra o registro diário, selecione a data e salve a observação. Consulte o gráfico do ciclo para ver seu histórico." },
      { question: "Preciso de iCloud para usar a Plenavia?", answer: "O app guarda os registros no dispositivo. A sincronização pelo iCloud é opcional e usa sua conta Apple." },
      { question: "Como apago meus registros?", answer: "Use as opções de exclusão no app. Se usa iCloud, deixe a sincronização concluir para propagar a exclusão aos demais dispositivos." },
      { question: "O app substitui acompanhamento profissional?", answer: "A Plenavia é uma ferramenta de registro e educação. Para orientação individual sobre saúde ou sobre o Método Billings, consulte um profissional qualificado." },
    ],
    en: [
      { question: "How do I record an observation?", answer: "Open the daily log, choose a date, and save your observation. Check the cycle chart to view your history." },
      { question: "Do I need iCloud to use Plenavia?", answer: "The app stores records on your device. iCloud sync is optional and uses your Apple account." },
      { question: "How do I delete my records?", answer: "Use the deletion controls in the app. If you use iCloud, let sync finish so the deletion reaches your other devices." },
      { question: "Does the app replace professional guidance?", answer: "Plenavia is a tracking and educational tool. For individual health or Billings Method guidance, consult a qualified professional." },
    ],
  },
  fendle: {
    pt: [
      { question: "Como posso praticar para uma entrevista?", answer: "Use o recurso de preparação para entrevistas. Inclua a área, o cargo ou o tipo de entrevista para orientar a prática." },
      { question: "Como corrigir uma resposta da IA?", answer: "Confira as informações e peça uma nova resposta com mais contexto ou restrições mais claras." },
      { question: "Como excluo minha conta?", answer: "Solicite a exclusão no app ou por e-mail, de preferência a partir do endereço associado à conta." },
      { question: "Como resolvo uma cobrança da App Store?", answer: "Consulte o histórico de compras da sua conta Apple. Para pedir reembolso de uma compra da App Store, acesse reportaproblem.apple.com." },
    ],
    en: [
      { question: "How can I practice for an interview?", answer: "Use the interview preparation feature. Include the field, role, or interview type to guide the practice session." },
      { question: "How do I correct an AI response?", answer: "Check the information and ask for another response with more context or clearer constraints." },
      { question: "How do I delete my account?", answer: "Request deletion in the app or by email, preferably from the address associated with your account." },
      { question: "How do I resolve an App Store charge?", answer: "Check your Apple account’s purchase history. To request a refund for an App Store purchase, visit reportaproblem.apple.com." },
    ],
  },
} satisfies Record<ProductSlug, Record<Locale, Question[]>>;
