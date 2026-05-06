import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphone',
    price: 9499.00,
    description: 'O iPhone mais poderoso de todos os tempos, com acabamento em Titânio aeroespacial e o chip A17 Pro revolucionário.',
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
    specs: ['Chip A17 Pro', 'Câmera de 48MP', 'Tela Super Retina XDR de 6.7"', 'Titânio'],
    shippingInfo: 'Entrega expressa em até 3 dias úteis para todo o Brasil. Frete grátis para compras acima de R$ 5.000.'
  },
  {
    id: 'p2',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphone',
    price: 8999.00,
    description: 'A nova era da Inteligência Artificial. Zoom espacial de 100x e processamento ultra rápido.',
    image: 'https://images.unsplash.com/photo-1707204969790-2646f7ea8940?auto=format&fit=crop&q=80&w=800',
    specs: ['Galaxy AI', 'S Pen Inclusa', 'Câmera de 200MP', 'Snapdragon 8 Gen 3'],
    shippingInfo: 'Envio imediato após confirmação do pagamento. Tracking em tempo real disponível.'
  },
  {
    id: 'p3',
    name: 'PlayStation 5 Slim',
    category: 'Console',
    price: 3799.00,
    description: 'Experimente carregamento ultra-rápido com um SSD de velocidade ultra-alta e uma imersão mais profunda.',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800',
    specs: ['SSD 1TB', '4K 120 FPS', 'DualSense Haptic Feedback', 'Ray Tracing'],
    shippingInfo: 'Embalagem reforçada para garantir a integridade do produto. Seguro contra roubos e danos inclusos.'
  },
  {
    id: 'p4',
    name: 'Nintendo Switch OLED',
    category: 'Console',
    price: 2299.00,
    description: 'Aproveite imagens vibrantes em uma tela OLED de 7 polegadas enquanto joga onde quiser.',
    image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&q=80&w=800',
    specs: ['Tela OLED 7"', '64GB Armazenamento', 'Modo Portátil e TV', 'Suporte Ajustável'],
    shippingInfo: 'Postagem em até 24 horas. Opção de retirada em mãos disponível em São Paulo.'
  },
  {
    id: 'p5',
    name: 'Elden Ring: Shadow of the Erdtree',
    category: 'Game',
    price: 199.00,
    description: 'A expansão massiva do Jogo do Ano de 2022. Explore um novo mundo sombrio e misterioso.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    specs: ['Expansão Digital', 'Novos Chefes', 'Novas Armas', 'Mapa Gigante'],
    shippingInfo: 'Entrega digital via código por e-mail em até 1 hora após a compra.'
  },
  {
    id: 'p6',
    name: 'The Last of Us Part II Remastered',
    category: 'Game',
    price: 249.00,
    description: 'Reviva a história emocionante de Ellie e Abby com gráficos aprimorados e novos modos de jogo.',
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=800',
    specs: ['4K Nativo', 'Modo Sem Volta', 'Comentários do Diretor', 'Gráficos Remasterizados'],
    shippingInfo: 'Envio físico via Correios ou transportadora privada. Prazo médio de 5 dias úteis.'
  }
];
