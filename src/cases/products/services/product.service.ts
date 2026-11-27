import { api } from "@/lib/axios";
import type {
    ProductDTO,
    ProductFormDTO
} from "../dtos/product.dto";

const ENDPOINT = '/products';

export const ProductService = {

    async listAll(categoryId?: string): Promise<ProductDTO[]> {

        // Exibe também os produtos inativos no CMS
        const result = await api.get<ProductDTO[]>(ENDPOINT, {
            params: {
                categoryId,
                includeInactive: true
            }
        });

        return result.data;
    },

    async create(dto: ProductFormDTO): Promise<ProductDTO> {

        const result = await api.post<ProductDTO>(
            ENDPOINT,
            dto
        );

        return result.data;
    },

    async update(
        id: string,
        dto: ProductFormDTO
    ): Promise<ProductDTO> {

        const result = await api.patch<ProductDTO>(
            `${ENDPOINT}/${id}`,
            dto
        );

        return result.data;
    },

    async remove(id: string): Promise<void> {

        await api.delete(`${ENDPOINT}/${id}`);
    }

}