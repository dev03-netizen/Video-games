export interface Product {
  id: string;
  name: string;
  category: 'Smartphone' | 'Console' | 'Game';
  price: number;
  description: string;
  image: string;
  specs: string[];
  shippingInfo: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}
