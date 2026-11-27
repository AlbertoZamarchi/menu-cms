export interface CategoryDTO {

    id: string;
    name: string;
    icon: string | null;
    displayOrder: number;
    active: boolean;

}

// Dados utilizados no cadastro e edição
export interface CategoryFormDTO {

    name: string;
    icon: string | null;
    displayOrder: number;
    active: boolean;

}