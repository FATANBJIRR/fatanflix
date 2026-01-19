export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface Game {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string | null;
  products: Product[];
}
