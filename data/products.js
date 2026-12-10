/**
 * Catálogo de produtos da Lavis Bolos Caseiros.
 * Categorias: 'bolos', 'tortas', 'doces'
 * Observação: Não cadastrar preços fictícios; usar apenas o texto de disponibilidade.
 */
export const PRODUCT_CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'bolos', label: 'Bolos' },
  { id: 'tortas', label: 'Tortas' },
  { id: 'doces', label: 'Doces' },
];

export const PRODUCTS = [
  // BOLOS
  {
    id: 'bolo-chocolate',
    name: 'Bolo de Chocolate',
    category: 'bolos',
    categoryLabel: 'Bolos',
    description:
      'Massa fofinha de cacau com cobertura cremosa de chocolate artesanal que derrete na boca.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/bolo-chocolate.png',
    alt: 'Bolo de Chocolate artesanal com cobertura cremosa e raspas de chocolate',
    featured: true,
  },
  {
    id: 'bolo-cenoura-chocolate',
    name: 'Bolo de Cenoura com Chocolate',
    category: 'bolos',
    categoryLabel: 'Bolos',
    description:
      'O clássico caseiro com massa dourada e macia, finalizado com calda brilhante de brigadeiro.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/bolo-cenoura.jpg',
    alt: 'Bolo de Cenoura caseiro com cobertura generosa de chocolate',
    featured: true,
  },
  {
    id: 'bolo-fuba-cremoso',
    name: 'Bolo de Fubá Cremoso',
    category: 'bolos',
    categoryLabel: 'Bolos',
    description:
      'Receita tradicional com textura delicada, centro cremoso e aquele aroma irresistível de café da tarde.',
    availabilityText: 'Consulte pelo WhatsApp',
    image: 'assets/images/products/bolo-fuba.jpg',
    alt: 'Bolo de Fubá Cremoso dourado servido em prato de cerâmica',
  },
  {
    id: 'bolo-coco',
    name: 'Bolo de Coco',
    category: 'bolos',
    categoryLabel: 'Bolos',
    description:
      'Massa leve e úmida envolvida em calda suave de leite de coco e coco ralado fresco.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/doce-beijinho.jpg',
    alt: 'Bolo e doces artesanais com coco ralado fresco',
  },
  {
    id: 'bolo-laranja',
    name: 'Bolo de Laranja',
    category: 'bolos',
    categoryLabel: 'Bolos',
    description:
      'Feito com suco natural de laranja, massa cítrica equilibrada e casquinha dourada perfumada.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/bolo-laranja.png',
    alt: 'Bolo de Laranja caseiro dourado decorado com fatia de laranja fresca',
  },
  {
    id: 'bolo-milho',
    name: 'Bolo de Milho',
    category: 'bolos',
    categoryLabel: 'Bolos',
    description:
      'Sabor autêntico da roça, macio por dentro e levemente dourado por fora, perfeito para compartilhar.',
    availabilityText: 'Consulte pelo WhatsApp',
    image: 'assets/images/products/bolo-fuba.jpg',
    alt: 'Bolo de Milho caseiro dourado em prato branco artesanal',
  },

  // TORTAS
  {
    id: 'torta-limao',
    name: 'Torta de Limão',
    category: 'tortas',
    categoryLabel: 'Tortas',
    description:
      'Base crocante amanteigada, recheio cremoso cítrico de limão e cobertura de merengue levemente tostado.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/torta-limao.jpg',
    alt: 'Torta de Limão artesanal com picos de merengue tostado e raspas de limão',
    featured: true,
  },
  {
    id: 'torta-chocolate',
    name: 'Torta de Chocolate',
    category: 'tortas',
    categoryLabel: 'Tortas',
    description:
      'Massa delicada de cacau recheada com ganache aveludada de chocolate selecionado.',
    availabilityText: 'Consulte pelo WhatsApp',
    image: 'assets/images/hero-cake.jpg',
    alt: 'Torta e bolo de chocolate artesanal com ganache brilhante',
  },
  {
    id: 'torta-morango',
    name: 'Torta de Morango',
    category: 'tortas',
    categoryLabel: 'Tortas',
    description:
      'Creme confeiteiro artesanal de baunilha combinado com morangos frescos selecionados.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/doce-mini-sobremesas.png',
    alt: 'Sobremesa artesanal com creme de baunilha e morangos frescos',
  },
  {
    id: 'torta-maracuja',
    name: 'Torta de Maracujá',
    category: 'tortas',
    categoryLabel: 'Tortas',
    description:
      'Combinação equilibrada entre mousse aerada de maracujá, base crocante e toque cítrico suave.',
    availabilityText: 'Consulte pelo WhatsApp',
    image: 'assets/images/products/torta-limao.jpg',
    alt: 'Torta cítrica artesanal com cobertura aerada e toque fresco',
  },

  // DOCES
  {
    id: 'brigadeiro',
    name: 'Brigadeiro',
    category: 'doces',
    categoryLabel: 'Doces',
    description:
      'Feito no ponto perfeito de maciez com chocolate de qualidade e granulado selecionado.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/doce-brigadeiro.jpg',
    alt: 'Brigadeiros artesanais em forminhas delicadas sobre bandeja rosa',
  },
  {
    id: 'beijinho',
    name: 'Beijinho',
    category: 'doces',
    categoryLabel: 'Doces',
    description:
      'Docinho cremoso de coco fresco com sabor suave e finalização clássica cheia de carinho.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/doce-beijinho.jpg',
    alt: 'Beijinhos artesanais passados no coco ralado em prato de porcelana',
  },
  {
    id: 'docinhos-festas',
    name: 'Docinhos para Festas',
    category: 'doces',
    categoryLabel: 'Doces',
    description:
      'Caixas e seleções personalizadas de docinhos artesanais para aniversários, encontros e celebrações.',
    availabilityText: 'Consulte pelo WhatsApp',
    image: 'assets/images/products/doce-brigadeiro.jpg',
    alt: 'Seleção de docinhos artesanais para festas e comemorações',
  },
  {
    id: 'mini-sobremesas',
    name: 'Mini Sobremesas',
    category: 'doces',
    categoryLabel: 'Doces',
    description:
      'Porções individuais em camadas generosas de bolo fofinho, cremes artesanais e frutas ou chocolate.',
    availabilityText: 'Consulte disponibilidade',
    image: 'assets/images/products/doce-mini-sobremesas.png',
    alt: 'Mini sobremesa artesanal em camadas com creme, bolo e morangos frescos',
  },
];
