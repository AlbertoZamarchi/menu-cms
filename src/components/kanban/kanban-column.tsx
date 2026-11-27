
import { useDroppable } from "@dnd-kit/core";

import { OrderCard } from "./order-card";

import type {
    OrderDTO,
    OrderStatus
} from "@/cases/orders/dtos/order.dto";

import {
    orderStatusLabels
} from "@/cases/orders/dtos/order.dto";

interface KanbanColumnProps {

    status: OrderStatus;
    orders: OrderDTO[];
    disabled?: boolean;

}

const columnColors: Record<OrderStatus, string> = {

    NEW: 'bg-blue-100 border-blue-200',
    PREPARING: 'bg-orange-100 border-orange-200',
    READY: 'bg-green-100 border-green-200',
    DELIVERED: 'bg-gray-200 border-gray-300'

};

const titleColors: Record<OrderStatus, string> = {

    NEW: 'text-blue-700',
    PREPARING: 'text-orange-700',
    READY: 'text-green-700',
    DELIVERED: 'text-gray-700'

};

export function KanbanColumn({
    status,
    orders,
    disabled = false
}: KanbanColumnProps) {

    // Área que recebe os cartões
    const { setNodeRef, isOver } = useDroppable({
        id: status,
        disabled
    });

    return (

        <div
            ref={setNodeRef}
            className={`min-h-112.5 min-w-0 rounded-xl border p-3
                ${columnColors[status]}
                ${isOver ? 'ring-2 ring-[#193D2D]' : ''}
            `}
        >

            <div className="mb-4 flex items-center justify-between gap-2">

                <h2 className={`font-bold ${titleColors[status]}`}>

                    {orderStatusLabels[status]}

                </h2>

                <span className="rounded-full bg-white px-2 py-1 text-xs font-semibold">

                    {orders.length}

                </span>

            </div>

            <div className="space-y-3">

                {orders.length === 0 && (

                    <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center">

                        <p className="text-sm text-gray-500">
                            Nenhum pedido
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                            Arraste pedidos aqui
                        </p>

                    </div>

                )}

                {orders.map((order) => (

                    <OrderCard
                        key={order.id}
                        order={order}
                        disabled={disabled}
                    />

                ))}

            </div>

        </div>
    );
}
