export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  category: string;
  rating?: number;
  createdAt?: Date;
}

export interface Category {
  id: number;
  name: string;
  image?: string;
}