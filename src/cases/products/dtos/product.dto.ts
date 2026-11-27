import type { CategoryDTO } from "@/cases/categories/dtos/category.dto";

export interface ProductDTO {

    id: string;
    name: string;
    description: string | null;
    price: number | string;
    picture: string | null;
    active: boolean;
    vegetarian: boolean;
    isNew: boolean;
    category: CategoryDTO | null;

}

// Dados do formulário
export interface ProductFormDTO {

    name: string;
    description: string | null;
    price: number;
    picture: string | null;
    categoryId: string | null;
    active: boolean;
    vegetarian: boolean;
    isNew: boolean;

}