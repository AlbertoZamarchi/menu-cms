
import { useDraggable } from "@dnd-kit/core";
import { GripVertical, Clock } from "lucide-react";

import {
    Card,
    CardContent
} from "@/components/ui/card";

import type { OrderDTO } from "@/cases/orders/dtos/order.dto";

interface OrderCardProps {
    order: OrderDTO;
    disabled?: boolean;
}

export function OrderCard({
    order,
    disabled = false
}: OrderCardProps) {

    // Configuração para movimentar o pedido
    const {
        attributes,
        listeners,
        setNodeRef,
        setActivatorNodeRef,
        transform,
        isDragging
    } = useDraggable({
        id: order.id,
        disabled
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        position: 'relative' as const,
        zIndex: 50
    } : undefined;

    return (

        <div
            ref={setNodeRef}
            style={style}
            className={isDragging ? 'opacity-80' : ''}
        >

            <Card className="bg-white shadow-sm">

                <CardContent className="space-y-3 p-4">

                    <div className="flex items-center justify-between">

                        <h3 className="font-bold text-[#193D2D]">
                            {order.guestCheck.spot?.name ?? 'Sem mesa'}
                        </h3>

                        <button
                            ref={setActivatorNodeRef}
                            type="button"
                            disabled={disabled}
                            className="cursor-grab touch-none text-gray-400 active:cursor-grabbing"
                            title="Arrastar pedido"
                            aria-label="Arrastar pedido"
                            {...listeners}
                            {...attributes}
                        >
                            <GripVertical size={20} />
                        </button>

                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-500">

                        <Clock size={14} />

                        {new Date(order.createdAt).toLocaleString('pt-BR')}

                    </div>

                    <div className="border-t pt-3">

                        {order.items.map((item) => (

                            <div
                                key={item.id}
                                className="flex justify-between gap-2 py-1 text-sm"
                            >

                                <span>
                                    {item.quantity}x {item.product?.name ?? 'Produto indisponível'}
                                </span>

                            </div>

                        ))}

                    </div>

                    <div className="border-t pt-3">

                        <p className="text-xs text-gray-500">
                            Valor do pedido
                        </p>

                        <p className="text-lg font-bold text-[#193D2D]">

                            {Number(order.total).toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            })}

                        </p>

                    </div>

                </CardContent>

            </Card>

        </div>
    );
}
