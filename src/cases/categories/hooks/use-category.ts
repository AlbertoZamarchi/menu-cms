import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { CategoryService } from "../services/category.service";
import type { CategoryFormDTO } from "../dtos/category.dto";

export function useCategories() {

    return useQuery({
        queryKey: ['categories'],
        queryFn: () => CategoryService.listAll()
    });
}

export function useCreateCategory() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (dto: CategoryFormDTO) =>
            CategoryService.create(dto),

        // Atualiza a lista após cadastrar
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['categories']
            });
        }

    });
}

export function useUpdateCategory() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: ({ id, dto }: {
            id: string;
            dto: CategoryFormDTO;
        }) => CategoryService.update(id, dto),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['categories']
            });

            queryClient.invalidateQueries({
                queryKey: ['products']
            });
        }

    });
}

export function useDeleteCategory() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (id: string) =>
            CategoryService.remove(id),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['categories']
            });

            queryClient.invalidateQueries({
                queryKey: ['products']
            });
        }

    });
}