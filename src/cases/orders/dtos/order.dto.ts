import type { ProductDTO } from "@/cases/products/dtos/product.dto";
import type { GuestCheckDTO } from "@/cases/guest-checks/dtos/guest-check.dto";

export type OrderStatus =
    | 'NEW'
    | 'PREPARING'
    | 'READY'
    | 'DELIVERED';

export interface OrderItemDTO {

    id: string;
    product: ProductDTO;
    quantity: number;
    price: number | string;
    subtotal: number | string;

}

export interface OrderDTO {

    id: string;
    createdAt: string;
    guestCheck: GuestCheckDTO;
    total: number | string;
    status: OrderStatus;
    items: OrderItemDTO[];

}

// Descrição dos status para exibição na tela
export const orderStatusLabels: Record<OrderStatus, string> = {

    NEW: 'Novo',
    PREPARING: 'Em preparação',
    READY: 'Pronto',
    DELIVERED: 'Entregue'

};

export const orderStatusColors: Record<OrderStatus, string> = {

    NEW: 'bg-blue-100 text-blue-700',
    PREPARING: 'bg-orange-100 text-orange-700',
    READY: 'bg-green-100 text-green-700',
    DELIVERED: 'bg-gray-200 text-gray-700'

};