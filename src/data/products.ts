export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
}

export const products: Product[] = [
  { id: 1, title: 'Клавиатура', price: 4990, description: 'Механическая, 87 клавиш.' },
  { id: 2, title: 'Мышь', price: 1990, description: 'Беспроводная, 4000 dpi.' },
  { id: 3, title: 'Монитор', price: 18990, description: '27 дюймов, 2560x1440.' },
];

export const findProduct = (id: number) => products.find((p) => p.id === id);
