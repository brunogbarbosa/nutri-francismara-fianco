export const site = {
  name: "Francismara Fianco",
  profession: "Nutricionista",
  title: "Francismara Fianco | Nutricionista em Vitória/ES",
  // TODO: confirmar o WhatsApp de agendamento com a Francismara. O link público da
  // bio do Instagram é um agregador (bio.site) e o número não estava exposto
  // nas fontes públicas consultadas; não inventar número. Ao confirmar,
  // preencha `phone` (formato internacional, só dígitos) e `displayPhone`.
  phone: "",
  displayPhone: "Link de contato da bio",
  contactUrl: "http://bio.site/francismarafianco",
  instagram: "https://www.instagram.com/francismarafianco/",
  instagramHandle: "@francismarafianco",
  description:
    "Francismara Fianco, nutricionista em Vitória/ES, pós-graduada em Nutrição Clínica Funcional (VP). Emagrecimento sem terrorismo nutricional, com atendimento personalizado. Agendamento pelo link de contato.",
};

export function whatsappLink(
  message = "Olá, Francismara! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
