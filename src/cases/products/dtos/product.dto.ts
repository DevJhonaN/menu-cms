import type { CategoryDTO } from "@/cases/categories/dtos/category.dto";

export interface ProductDTO {
  id: string;
  name: string;
  active: boolean;
  description?: string;
  price: number;
  picture?: string;
  vegetarian: boolean;
  isNew: boolean;
  category: CategoryDTO | null;
}

export interface ProductFormDTO {
  name: string;
  description?: string;
  price: number;
  picture?: string;
  categoryId?: string;
  vegetarian: boolean;
  isNew: boolean;
  active?: boolean;
}
