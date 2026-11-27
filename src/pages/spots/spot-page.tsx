
import { useState } from "react";
import type { FormEvent } from "react";

import { Plus, Pencil, Trash2, Armchair } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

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
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogCancel
} from "@/components/alert-dialog";

import {
    useSpots,
    useCreateSpot,
    useUpdateSpot,
    useDeleteSpot
} from "@/cases/spots/hooks/use-spot";

import type { SpotDTO } from "@/cases/spots/dtos/spot.dto";

export function SpotPage() {

    const {
        data: spots = [],
        isLoading,
        isError
    } = useSpots();

    const createSpot = useCreateSpot();
    const updateSpot = useUpdateSpot();
    const deleteSpot = useDeleteSpot();

    const [name, setName] = useState('');
    const [active, setActive] = useState(true);

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] =
        useState<string | null>(null);

    const [selectedSpot, setSelectedSpot] =
        useState<SpotDTO | null>(null);

    const saving =
        createSpot.isPending || updateSpot.isPending;

    function clearForm() {

        setName('');
        setActive(true);
        setEditingId(null);
        setShowForm(false);
    }

    function handleNew() {

        setName('');
        setActive(true);
        setEditingId(null);
        setShowForm(true);
    }

    function handleEdit(spot: SpotDTO) {

        setName(spot.name);
        setActive(spot.active);
        setEditingId(spot.id);
        setShowForm(true);
    }

    // Cadastro e edição das mesas
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        if (!name.trim()) {

            toast.error('Informe o nome da mesa.');
            return;
        }

        try {

            if (editingId) {

                await updateSpot.mutateAsync({
                    id: editingId,
                    dto: {
                        name: name.trim(),
                        active
                    }
                });

                toast.success('Mesa atualizada!');

            } else {

                await createSpot.mutateAsync({
                    name: name.trim()
                });

                toast.success('Mesa cadastrada!');
            }

            clearForm();

        } catch {

            toast.error('Não foi possível salvar a mesa.');
        }
    }

    async function handleDelete() {

        if (!selectedSpot) return;

        try {

            await deleteSpot.mutateAsync(selectedSpot.id);

            toast.success('Mesa excluída!');

            if (editingId === selectedSpot.id) {
                clearForm();
            }

            setSelectedSpot(null);

        } catch {

            toast.error(
                'Não foi possível excluir a mesa. Verifique se existem comandas vinculadas.'
            );
        }
    }

    return (

        <div className="space-y-6">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-2xl font-bold text-[#193D2D]">
                        Mesas
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Gerencie as mesas do restaurante.
                    </p>

                </div>

                <Button
                    onClick={handleNew}
                    className="bg-[#193D2D] text-white hover:bg-[#26563F]"
                >
                    <Plus size={18} />
                    Nova mesa
                </Button>

            </div>

            {/* Formulário */}
            {showForm && (

                <Card className="bg-white">

                    <CardHeader>

                        <CardTitle>
                            {editingId
                                ? 'Editar mesa'
                                : 'Cadastrar mesa'}
                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >

                            <div className="space-y-2">

                                <Label htmlFor="name">
                                    Nome da mesa
                                </Label>

                                <Input
                                    id="name"
                                    value={name}
                                    placeholder="Ex.: Mesa 02"
                                    maxLength={60}
                                    required
                                    onChange={(e) =>
                                        setName(e.target.value)
                                    }
                                />

                            </div>

                            {editingId ? (

                                <div className="flex items-center gap-2">

                                    <Checkbox
                                        id="active"
                                        checked={active}
                                        onCheckedChange={(checked) =>
                                            setActive(checked === true)
                                        }
                                    />

                                    <Label htmlFor="active">
                                        Mesa ativa
                                    </Label>

                                </div>

                            ) : (

                                <p className="text-sm text-muted-foreground">
                                    A mesa será cadastrada como ativa.
                                </p>

                            )}

                            <div className="flex justify-end gap-2">

                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={saving}
                                    onClick={clearForm}
                                >
                                    Cancelar
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={saving}
                                    className="bg-[#193D2D] text-white"
                                >
                                    {saving ? 'Salvando...' : 'Salvar'}
                                </Button>

                            </div>

                        </form>

                    </CardContent>

                </Card>

            )}

            {/* Listagem das mesas */}
            <Card className="bg-white">

                <CardContent>

                    {isLoading && (

                        <p className="py-8 text-center">
                            Carregando mesas...
                        </p>

                    )}

                    {isError && (

                        <p className="py-8 text-center text-red-600">
                            Erro ao consultar as mesas.
                        </p>

                    )}

                    {!isLoading && !isError && (

                        <Table>

                            <TableHeader>

                                <TableRow>

                                    <TableHead>Mesa</TableHead>
                                    <TableHead>Nome</TableHead>
                                    <TableHead>Situação</TableHead>

                                    <TableHead className="text-right">
                                        Ações
                                    </TableHead>

                                </TableRow>

                            </TableHeader>

                            <TableBody>

                                {spots.length === 0 && (

                                    <TableRow>

                                        <TableCell
                                            colSpan={4}
                                            className="py-8 text-center"
                                        >
                                            Nenhuma mesa cadastrada.
                                        </TableCell>

                                    </TableRow>

                                )}

                                {spots.map((spot) => (

                                    <TableRow key={spot.id}>

                                        <TableCell>

                                            <Armchair
                                                size={26}
                                                className="text-gray-400"
                                            />

                                        </TableCell>

                                        <TableCell className="font-medium">
                                            {spot.name}
                                        </TableCell>

                                        <TableCell>

                                            <Badge className={
                                                spot.active
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-200 text-gray-700'
                                            }>
                                                {spot.active
                                                    ? 'Ativa'
                                                    : 'Inativa'}
                                            </Badge>

                                        </TableCell>

                                        <TableCell>

                                            <div className="flex justify-end gap-2">

                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    title="Editar"
                                                    onClick={() =>
                                                        handleEdit(spot)
                                                    }
                                                >
                                                    <Pencil size={16} />
                                                </Button>

                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    title="Excluir"
                                                    className="text-red-600"
                                                    onClick={() =>
                                                        setSelectedSpot(spot)
                                                    }
                                                >
                                                    <Trash2 size={16} />
                                                </Button>

                                            </div>

                                        </TableCell>

                                    </TableRow>

                                ))}

                            </TableBody>

                        </Table>

                    )}

                </CardContent>

            </Card>

            {/* Confirmação antes de excluir */}
            <AlertDialog
                open={selectedSpot !== null}
                onOpenChange={(open) => {
                    if (!open && !deleteSpot.isPending) {
                        setSelectedSpot(null);
                    }
                }}
            >

                <AlertDialogContent>

                    <AlertDialogHeader>

                        <AlertDialogTitle>
                            Excluir mesa?
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            Deseja realmente excluir a mesa
                            {' '}{selectedSpot?.name}?
                            Essa ação não pode ser desfeita.
                        </AlertDialogDescription>

                    </AlertDialogHeader>

                    <AlertDialogFooter>

                        <AlertDialogCancel
                            disabled={deleteSpot.isPending}
                        >
                            Cancelar
                        </AlertDialogCancel>

                        <Button
                            variant="destructive"
                            disabled={deleteSpot.isPending}
                            onClick={handleDelete}
                        >
                            {deleteSpot.isPending
                                ? 'Excluindo...'
                                : 'Excluir'}
                        </Button>

                    </AlertDialogFooter>

                </AlertDialogContent>

            </AlertDialog>

        </div>
    );
}
