import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { SpotService } from "../services/spot.service";

import type {
    CreateSpotDTO,
    UpdateSpotDTO
} from "../dtos/spot.dto";

export function useSpots() {

    return useQuery({
        queryKey: ['spots'],
        queryFn: () => SpotService.listAll()
    });
}

export function useCreateSpot() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (dto: CreateSpotDTO) =>
            SpotService.create(dto),

        // Atualiza as mesas após o cadastro
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['spots']
            });
        }

    });
}

export function useUpdateSpot() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: ({ id, dto }: {
            id: string;
            dto: UpdateSpotDTO;
        }) => SpotService.update(id, dto),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['spots']
            });

            queryClient.invalidateQueries({
                queryKey: ['guest-checks']
            });

            queryClient.invalidateQueries({
                queryKey: ['orders']
            });
        }

    });
}

export function useDeleteSpot() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (id: string) =>
            SpotService.remove(id),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['spots']
            });

            queryClient.invalidateQueries({
                queryKey: ['guest-checks']
            });

            queryClient.invalidateQueries({
                queryKey: ['orders']
            });
        }

    });
}