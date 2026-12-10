/**
 * Configurações centrais da Lavis Bolos Caseiros.
 * Edite este arquivo para atualizar número de WhatsApp, mensagens padrão
 * e informações de contato quando estiverem disponíveis.
 */
export const SITE_CONFIG = {
  brandName: 'Lavis Bolos Caseiros',
  shortName: 'Lavis',
  tagline: 'Feito com carinho, pra você!',
  description:
    'Bolos, tortas e doces artesanais feitos com carinho, ingredientes selecionados e aquele sabor caseiro que transforma cada pedaço em um momento especial.',

  /**
   * Número de WhatsApp no formato internacional (apenas dígitos: DDI + DDD + número).
   * Exemplo: '5511999999999'. Deixe configurado antes de publicar.
   */
  whatsappNumber: '5511999999999',

  whatsappMessages: {
    default: 'Olá! Gostaria de saber mais sobre os bolos e doces disponíveis.',
    hero: 'Olá! Vim pelo site e gostaria de fazer um pedido com a Lavis.',
    specialOrder:
      'Olá! Tenho uma ocasião especial e gostaria de ajuda para escolher as delícias.',
    howToOrder: 'Olá! Gostaria de fazer meu pedido pelo WhatsApp.',
    productPrefix: 'Olá! Tenho interesse no produto:',
    productSuffix: 'Gostaria de consultar a disponibilidade e mais detalhes.',
  },

  /**
   * Campos opcionais preparados para configuração futura.
   * Só serão exibidos no site se preenchidos (strings não vazias).
   */
  contact: {
    instagramUrl: '',
    instagramHandle: '',
    email: '',
    address: '',
    hours: '',
  },

  copyrightYear: 2026,
};

/**
 * Gera URL oficial do WhatsApp com mensagem pré-preenchida.
 * @param {string} [message]
 * @returns {string}
 */
export function buildWhatsAppUrl(message = SITE_CONFIG.whatsappMessages.default) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

/**
 * Gera URL do WhatsApp específica para um produto.
 * @param {string} productName
 * @returns {string}
 */
export function buildProductWhatsAppUrl(productName) {
  const { productPrefix, productSuffix } = SITE_CONFIG.whatsappMessages;
  return buildWhatsAppUrl(`${productPrefix} ${productName}. ${productSuffix}`);
}
