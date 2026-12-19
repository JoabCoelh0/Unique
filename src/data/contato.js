export const contato = {
  whatsappExibicao: "(85) 99128-7359",
  whatsappNumero: "5585991287359",
  instagram: "@unique_inove",
  instagramUrl: "https://www.instagram.com/unique_inove/",
};
export function linkWhatsApp(mensagem) {
  return `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}
