export const site = {
  name: "Francismara Fianco",
  profession: "Nutricionista",
  title: "Francismara Fianco | Nutricionista em Vitória/ES",
  phone: "5527999514131",
  displayPhone: "+55 (27) 99951-4131",
  contactUrl: "https://wa.me/5527999514131",
  instagram: "https://www.instagram.com/francismarafianco/",
  instagramHandle: "@francismarafianco",
  description:
    "Francismara Fianco, nutricionista em Vitória/ES, pós-graduada em Nutrição Clínica Funcional (VP). Emagrecimento sem terrorismo nutricional, com atendimento personalizado. Agendamento pelo WhatsApp.",
};

export function whatsappLink(
  message = "Olá, Francismara! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
