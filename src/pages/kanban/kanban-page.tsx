
import { useState } from "react";

import {
    DndContext,
    PointerSensor,
    KeyboardSensor,
    useSensor,
    useSensors,
    closestCenter
} from "@dnd-kit/core";

import type { DragEndEvent } from "@dnd-kit/core";

import { RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import { KanbanColumn } from "@/components/kanban/kanban-column";

import {
    useOrders,
    useUpdateOrderStatus
} from "@/cases/orders/hooks/use-order";

import {
    orderStatusLabels
} from "@/cases/orders/dtos/order.dto";

import type {
    OrderStatus
} from "@/cases/orders/dtos/order.dto";

const statuses: OrderStatus[] = [

    'NEW',
    'PREPARING',
    'READY',
    'DELIVERED'

];

export function KanbanPage() {

    const {
        data: orders = [],
        isLoading,
        isError,
        isFetching,
        refetch
    } = useOrders();

    const updateStatus = useUpdateOrderStatus();

    const [onlyOpened, setOnlyOpened] = useState(true);
    const [moving, setMoving] = useState(false);

    const sensors = useSensors(

        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5
            }
        }),

        useSensor(KeyboardSensor)

    );

    const visibleOrders = onlyOpened

        ? orders.filter(
            order => order.guestCheck.status === 'OPENED'
        )

        : orders;

    // Atualiza o status ao soltar o pedido em outra coluna
    async function handleDragEnd(event: DragEndEvent) {

        const { active, over } = event;

        if (!over || moving) return;

        const orderId = String(active.id);

        const newStatus = String(over.id) as OrderStatus;

        if (!statuses.includes(newStatus)) return;

        const order = orders.find(
            order => order.id === orderId
        );

        if (!order || order.status === newStatus) return;

        setMoving(true);

        try {

            await updateStatus.mutateAsync({
                id: orderId,
                status: newStatus
            });

            await refetch({ throwOnError: true });

            toast.success(
                `Pedido atualizado para ${orderStatusLabels[newStatus]}!`
            );

        } catch {

            toast.error(
                'Não foi possível concluir a atualização. Confira o status do pedido.'
            );

        } finally {

            setMoving(false);

        }
    }

    return (

        <div className="space-y-6">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-2xl font-bold text-[#193D2D]">
                        Kanban de pedidos
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Arraste os pedidos entre as colunas para alterar o status.
                    </p>

                </div>

                <Button
                    variant="outline"
                    disabled={isFetching || moving}
                    onClick={() => void refetch()}
                >

                    <RefreshCw
                        size={16}
                        className={isFetching ? 'animate-spin' : ''}
                    />

                    Atualizar

                </Button>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-white p-4">

                <div className="flex items-center gap-2">

                    <Checkbox
                        id="onlyOpened"
                        checked={onlyOpened}
                        disabled={moving}
                        onCheckedChange={(checked) =>
                            setOnlyOpened(checked === true)
                        }
                    />

                    <Label htmlFor="onlyOpened">
                        Exibir somente comandas abertas
                    </Label>

                </div>

                <p className="text-sm text-muted-foreground">

                    Total de pedidos: {visibleOrders.length}

                </p>

            </div>

            {isLoading && (

                <p className="py-8 text-center">
                    Carregando pedidos...
                </p>

            )}

            {isError && (

                <p className="py-8 text-center text-red-600">
                    Erro ao consultar os pedidos.
                </p>

            )}

            {!isLoading && !isError && (

                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

                        {statuses.map((status) => (

                            <KanbanColumn

                                key={status}

                                status={status}

                                orders={visibleOrders.filter(
                                    order => order.status === status
                                )}

                                disabled={moving}

                            />

                        ))}

                    </div>

                </DndContext>

            )}

        </div>
    );
}
