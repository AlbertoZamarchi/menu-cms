import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { OrderService } from "../services/order.service";
import type { OrderStatus } from "../dtos/order.dto";

export function useOrders() {

    return useQuery({
        queryKey: ['orders'],
        queryFn: () => OrderService.listAll()
    });
}

export function useOrder(id: string) {

    return useQuery({
        queryKey: ['orders', id],
        queryFn: () => OrderService.findOne(id),
        enabled: !!id
    });
}

export function useUpdateOrderStatus() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: ({ id, status }: {
            id: string;
            status: OrderStatus;
        }) => OrderService.updateStatus(id, status),

        // Atualiza os pedidos e as comandas após a alteração
        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['orders']
            });

            queryClient.invalidateQueries({
                queryKey: ['guest-checks']
            });
        }

    });
}