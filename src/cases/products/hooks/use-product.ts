import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { ProductService } from "../services/product.service";
import type { ProductFormDTO } from "../dtos/product.dto";

export function useProducts(categoryId?: string) {

    return useQuery({
        queryKey: ['products', categoryId],
        queryFn: () => ProductService.listAll(categoryId)
    });
}

export function useCreateProduct() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (dto: ProductFormDTO) =>
            ProductService.create(dto),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['products']
            });
        }

    });
}

export function useUpdateProduct() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: ({ id, dto }: {
            id: string;
            dto: ProductFormDTO;
        }) => ProductService.update(id, dto),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['products']
            });

            queryClient.invalidateQueries({
                queryKey: ['orders']
            });
        }

    });
}

export function useDeleteProduct() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (id: string) =>
            ProductService.remove(id),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['products']
            });

            queryClient.invalidateQueries({
                queryKey: ['orders']
            });
        }

    });
}