
import { useState } from "react";
import { ClipboardList, Eye, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";

import { useGuestChecks } from "@/cases/guest-checks/hooks/use-guest-check";

import {
    useOrders,
    useUpdateOrderStatus
} from "@/cases/orders/hooks/use-order";

import {
    orderStatusLabels,
    orderStatusColors
} from "@/cases/orders/dtos/order.dto";

import type {
    OrderStatus
} from "@/cases/orders/dtos/order.dto";

function formatPrice(value: number | string) {

    return Number(value).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function formatDate(value: string) {

    return new Date(value).toLocaleString('pt-BR');
}

export function GuestCheckPage() {

    const {
        data: guestChecks = [],
        isLoading: loadingGuestChecks,
        isError: errorGuestChecks
    } = useGuestChecks();

    const {
        data: orders = [],
        isLoading: loadingOrders,
        isError: errorOrders
    } = useOrders();

    const updateStatus = useUpdateOrderStatus();

    const [selectedId, setSelectedId] =
        useState<string | null>(null);

    const openedGuestChecks = guestChecks.filter(
        guestCheck => guestCheck.status === 'OPENED'
    );

    const selectedGuestCheck = openedGuestChecks.find(
        guestCheck => guestCheck.id === selectedId
    );

    // Filtra os pedidos vinculados à comanda
    function getOrders(guestCheckId: string) {

        return orders.filter(
            order => order.guestCheck.id === guestCheckId
        );
    }

    function getTotal(guestCheckId: string) {

        return getOrders(guestCheckId).reduce(
            (total, order) => total + Number(order.total),
            0
        );
    }

    async function handleStatus(
        id: string,
        status: OrderStatus
    ) {

        try {

            await updateStatus.mutateAsync({
                id,
                status
            });

            toast.success('Status do pedido atualizado!');

        } catch {

            toast.error('Não foi possível alterar o status.');
        }
    }

    if (loadingGuestChecks || loadingOrders) {

        return (
            <p className="py-8 text-center">
                Carregando comandas e pedidos...
            </p>
        );
    }

    if (errorGuestChecks || errorOrders) {

        return (
            <p className="py-8 text-center text-red-600">
                Erro ao consultar comandas e pedidos.
            </p>
        );
    }

    return (

        <div className="space-y-6">

            <div>

                <h1 className="text-2xl font-bold text-[#193D2D]">
                    Comandas
                </h1>

                <p className="text-sm text-muted-foreground">
                    Acompanhe as comandas abertas do restaurante.
                </p>

            </div>

            {!selectedGuestCheck && (

                <Card className="bg-white">

                    <CardContent>

                        <Table>

                            <TableHeader>

                                <TableRow>

                                    <TableHead>Mesa</TableHead>
                                    <TableHead>Abertura</TableHead>
                                    <TableHead>Pedidos</TableHead>
                                    <TableHead>Valor total</TableHead>
                                    <TableHead>Situação</TableHead>

                                    <TableHead className="text-right">
                                        Ações
                                    </TableHead>

                                </TableRow>

                            </TableHeader>

                            <TableBody>

                                {openedGuestChecks.length === 0 && (

                                    <TableRow>

                                        <TableCell
                                            colSpan={6}
                                            className="py-8 text-center"
                                        >
                                            Nenhuma comanda aberta.
                                        </TableCell>

                                    </TableRow>

                                )}

                                {openedGuestChecks.map((guestCheck) => (

                                    <TableRow key={guestCheck.id}>

                                        <TableCell className="font-medium">

                                            <div className="flex items-center gap-2">

                                                <ClipboardList
                                                    size={20}
                                                    className="text-gray-400"
                                                />

                                                {guestCheck.spot?.name ?? 'Sem mesa'}

                                            </div>

                                        </TableCell>

                                        <TableCell>
                                            {formatDate(guestCheck.createdAt)}
                                        </TableCell>

                                        <TableCell>
                                            {getOrders(guestCheck.id).length}
                                        </TableCell>

                                        <TableCell className="font-medium">
                                            {formatPrice(getTotal(guestCheck.id))}
                                        </TableCell>

                                        <TableCell>

                                            <Badge className="bg-green-100 text-green-700">
                                                Aberta
                                            </Badge>

                                        </TableCell>

                                        <TableCell className="text-right">

                                            <Button
                                                variant="outline"
                                                onClick={() =>
                                                    setSelectedId(guestCheck.id)
                                                }
                                            >
                                                <Eye size={16} />
                                                Ver pedidos
                                            </Button>

                                        </TableCell>

                                    </TableRow>

                                ))}

                            </TableBody>

                        </Table>

                    </CardContent>

                </Card>

            )}

            {/* Detalhes da comanda selecionada */}
            {selectedGuestCheck && (

                <div className="space-y-4">

                    <Button
                        variant="outline"
                        onClick={() => setSelectedId(null)}
                    >
                        <ArrowLeft size={16} />
                        Voltar para comandas
                    </Button>

                    <Card className="bg-white">

                        <CardHeader>

                            <CardTitle>
                                {selectedGuestCheck.spot?.name ?? 'Sem mesa'}
                            </CardTitle>

                        </CardHeader>

                        <CardContent>

                            <div className="flex flex-wrap justify-between gap-4">

                                <div>

                                    <p className="text-sm text-muted-foreground">
                                        Data de abertura
                                    </p>

                                    <p className="font-medium">
                                        {formatDate(selectedGuestCheck.createdAt)}
                                    </p>

                                </div>

                                <div>

                                    <p className="text-sm text-muted-foreground">
                                        Total da comanda
                                    </p>

                                    <p className="text-xl font-bold text-[#193D2D]">
                                        {formatPrice(getTotal(selectedGuestCheck.id))}
                                    </p>

                                </div>

                            </div>

                        </CardContent>

                    </Card>

                    {getOrders(selectedGuestCheck.id).length === 0 && (

                        <Card className="bg-white">

                            <CardContent className="py-6 text-center">
                                Nenhum pedido nesta comanda.
                            </CardContent>

                        </Card>

                    )}

                    {getOrders(selectedGuestCheck.id).map((order, index) => (

                        <Card key={order.id} className="bg-white">

                            <CardHeader>

                                <div className="flex flex-wrap items-center justify-between gap-4">

                                    <div>

                                        <CardTitle>
                                            Pedido {index + 1}
                                        </CardTitle>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {formatDate(order.createdAt)}
                                        </p>

                                    </div>

                                    <Badge className={
                                        orderStatusColors[order.status]
                                    }>
                                        {orderStatusLabels[order.status]}
                                    </Badge>

                                </div>

                            </CardHeader>

                            <CardContent className="space-y-4">

                                <Table>

                                    <TableHeader>

                                        <TableRow>
                                            <TableHead>Produto</TableHead>
                                            <TableHead>Quantidade</TableHead>
                                            <TableHead>Preço unitário</TableHead>
                                            <TableHead>Subtotal</TableHead>
                                        </TableRow>

                                    </TableHeader>

                                    <TableBody>

                                        {order.items.length === 0 && (

                                            <TableRow>
                                                <TableCell
                                                    colSpan={4}
                                                    className="text-center"
                                                >
                                                    Nenhum item no pedido.
                                                </TableCell>
                                            </TableRow>

                                        )}

                                        {order.items.map((item) => (

                                            <TableRow key={item.id}>

                                                <TableCell>
                                                    {item.product?.name ?? 'Produto indisponível'}
                                                </TableCell>

                                                <TableCell>
                                                    {item.quantity}
                                                </TableCell>

                                                <TableCell>
                                                    {formatPrice(item.price)}
                                                </TableCell>

                                                <TableCell>
                                                    {formatPrice(item.subtotal)}
                                                </TableCell>

                                            </TableRow>

                                        ))}

                                    </TableBody>

                                </Table>

                                <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">

                                    <div className="flex items-center gap-3">

                                        <span className="text-sm">
                                            Alterar status:
                                        </span>

                                        <Select
                                            value={order.status}
                                            disabled={updateStatus.isPending}
                                            onValueChange={(value) => {

                                                if (value && value !== order.status) {

                                                    void handleStatus(
                                                        order.id,
                                                        value as OrderStatus
                                                    );
                                                }
                                            }}
                                        >

                                            <SelectTrigger className="w-44">

                                                <SelectValue>
                                                    {orderStatusLabels[order.status]}
                                                </SelectValue>

                                            </SelectTrigger>

                                            <SelectContent>

                                                <SelectItem value="NEW">
                                                    Novo
                                                </SelectItem>

                                                <SelectItem value="PREPARING">
                                                    Em preparação
                                                </SelectItem>

                                                <SelectItem value="READY">
                                                    Pronto
                                                </SelectItem>

                                                <SelectItem value="DELIVERED">
                                                    Entregue
                                                </SelectItem>

                                            </SelectContent>

                                        </Select>

                                    </div>

                                    <p className="font-bold text-[#193D2D]">
                                        Total: {formatPrice(order.total)}
                                    </p>

                                </div>

                            </CardContent>

                        </Card>

                    ))}

                </div>

            )}

        </div>
    );
}
