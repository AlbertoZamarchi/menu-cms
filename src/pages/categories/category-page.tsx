
import { useState } from "react";
import type { FormEvent } from "react";

import { Plus, Pencil, Trash2, LayoutGrid } from "lucide-react";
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
    useCategories,
    useCreateCategory,
    useUpdateCategory,
    useDeleteCategory
} from "@/cases/categories/hooks/use-category";

import type {
    CategoryDTO,
    CategoryFormDTO
} from "@/cases/categories/dtos/category.dto";

const initialForm: CategoryFormDTO = {
    name: '',
    icon: '',
    displayOrder: 0,
    active: true
};

export function CategoryPage() {

    const { data: categories = [], isLoading, isError } =
        useCategories();

    const createCategory = useCreateCategory();
    const updateCategory = useUpdateCategory();
    const deleteCategory = useDeleteCategory();

    const [form, setForm] = useState<CategoryFormDTO>(initialForm);

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState<string | null>(null);

    const [selectedCategory, setSelectedCategory] =
        useState<CategoryDTO | null>(null);

    const saving =
        createCategory.isPending || updateCategory.isPending;

    function clearForm() {

        setForm(initialForm);
        setEditingId(null);
        setShowForm(false);
    }

    function handleNew() {

        setForm(initialForm);
        setEditingId(null);
        setShowForm(true);
    }

    function handleEdit(category: CategoryDTO) {

        setEditingId(category.id);

        setForm({
            name: category.name,
            icon: category.icon ?? '',
            displayOrder: category.displayOrder,
            active: category.active
        });

        setShowForm(true);
    }

    // Mesmo formulário para cadastro e edição
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        if (!form.name.trim()) {
            toast.error('Informe o nome da categoria.');
            return;
        }

        if (
            !Number.isInteger(form.displayOrder) ||
            form.displayOrder < 0
        ) {
            toast.error('Informe uma ordem válida.');
            return;
        }

        const dto: CategoryFormDTO = {
            ...form,
            name: form.name.trim(),
            icon: form.icon?.trim() || null
        };

        try {

            if (editingId) {

                await updateCategory.mutateAsync({
                    id: editingId,
                    dto
                });

                toast.success('Categoria atualizada!');

            } else {

                await createCategory.mutateAsync(dto);

                toast.success('Categoria cadastrada!');
            }

            clearForm();

        } catch {

            toast.error('Não foi possível salvar a categoria.');
        }
    }

    async function handleDelete() {

        if (!selectedCategory) return;

        try {

            await deleteCategory.mutateAsync(selectedCategory.id);

            toast.success('Categoria excluída!');

            if (editingId === selectedCategory.id) {
                clearForm();
            }

            setSelectedCategory(null);

        } catch {

            toast.error('Não foi possível excluir a categoria.');
        }
    }

    return (

        <div className="space-y-6">

            <div className="flex items-center justify-between">

                <div>
                    <h1 className="text-2xl font-bold text-[#193D2D]">
                        Categorias
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Gerencie as categorias do cardápio.
                    </p>
                </div>

                <Button
                    onClick={handleNew}
                    className="bg-[#193D2D] text-white hover:bg-[#26563F]"
                >
                    <Plus size={18} />
                    Nova categoria
                </Button>

            </div>

            {/* Formulário de categorias */}
            {showForm && (

                <Card className="bg-white">

                    <CardHeader>
                        <CardTitle>
                            {editingId
                                ? 'Editar categoria'
                                : 'Cadastrar categoria'}
                        </CardTitle>
                    </CardHeader>

                    <CardContent>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                <div className="space-y-2">

                                    <Label htmlFor="name">
                                        Nome da categoria
                                    </Label>

                                    <Input
                                        id="name"
                                        value={form.name}
                                        maxLength={60}
                                        required
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                name: e.target.value
                                            })
                                        }
                                    />

                                </div>

                                <div className="space-y-2">

                                    <Label htmlFor="icon">
                                        URL do ícone
                                    </Label>

                                    <Input
                                        id="icon"
                                        type="url"
                                        value={form.icon ?? ''}
                                        placeholder="https://..."
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                icon: e.target.value
                                            })
                                        }
                                    />

                                </div>

                                <div className="space-y-2">

                                    <Label htmlFor="displayOrder">
                                        Ordem de exibição
                                    </Label>

                                    <Input
                                        id="displayOrder"
                                        type="number"
                                        min={0}
                                        step={1}
                                        required
                                        value={form.displayOrder}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                displayOrder: Number(e.target.value)
                                            })
                                        }
                                    />

                                </div>

                                <div className="flex items-center gap-2 pt-6">

                                    <Checkbox
                                        id="active"
                                        checked={form.active}
                                        onCheckedChange={(checked) =>
                                            setForm({
                                                ...form,
                                                active: checked === true
                                            })
                                        }
                                    />

                                    <Label htmlFor="active">
                                        Categoria ativa
                                    </Label>

                                </div>

                            </div>

                            <div className="flex justify-end gap-2">

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={clearForm}
                                    disabled={saving}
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

            <Card className="bg-white">

                <CardContent>

                    {isLoading && (
                        <p className="py-8 text-center">
                            Carregando categorias...
                        </p>
                    )}

                    {isError && (
                        <p className="py-8 text-center text-red-600">
                            Erro ao consultar as categorias.
                        </p>
                    )}

                    {!isLoading && !isError && (

                        <Table>

                            <TableHeader>

                                <TableRow>
                                    <TableHead>Ícone</TableHead>
                                    <TableHead>Nome</TableHead>
                                    <TableHead>Ordem</TableHead>
                                    <TableHead>Situação</TableHead>
                                    <TableHead className="text-right">
                                        Ações
                                    </TableHead>
                                </TableRow>

                            </TableHeader>

                            <TableBody>

                                {categories.length === 0 && (

                                    <TableRow>

                                        <TableCell
                                            colSpan={5}
                                            className="py-8 text-center"
                                        >
                                            Nenhuma categoria cadastrada.
                                        </TableCell>

                                    </TableRow>

                                )}

                                {categories.map((category) => (

                                    <TableRow key={category.id}>

                                        <TableCell>

                                            {category.icon ? (

                                                <img
                                                    src={category.icon}
                                                    alt={category.name}
                                                    className="size-10 rounded object-cover"
                                                />

                                            ) : (

                                                <LayoutGrid className="size-6 text-gray-400" />

                                            )}

                                        </TableCell>

                                        <TableCell className="font-medium">
                                            {category.name}
                                        </TableCell>

                                        <TableCell>
                                            {category.displayOrder}
                                        </TableCell>

                                        <TableCell>

                                            <Badge className={
                                                category.active
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-200 text-gray-700'
                                            }>
                                                {category.active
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
                                                    onClick={() => handleEdit(category)}
                                                >
                                                    <Pencil size={16} />
                                                </Button>

                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    title="Excluir"
                                                    className="text-red-600"
                                                    onClick={() =>
                                                        setSelectedCategory(category)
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

            {/* Confirmação da exclusão */}
            <AlertDialog
                open={selectedCategory !== null}
                onOpenChange={(open) => {
                    if (!open && !deleteCategory.isPending) {
                        setSelectedCategory(null);
                    }
                }}
            >

                <AlertDialogContent>

                    <AlertDialogHeader>

                        <AlertDialogTitle>
                            Excluir categoria?
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            Deseja realmente excluir a categoria
                            {' '}{selectedCategory?.name}?
                            Essa ação não pode ser desfeita.
                        </AlertDialogDescription>

                    </AlertDialogHeader>

                    <AlertDialogFooter>

                        <AlertDialogCancel
                            disabled={deleteCategory.isPending}
                        >
                            Cancelar
                        </AlertDialogCancel>

                        <Button
                            variant="destructive"
                            disabled={deleteCategory.isPending}
                            onClick={handleDelete}
                        >
                            {deleteCategory.isPending
                                ? 'Excluindo...'
                                : 'Excluir'}
                        </Button>

                    </AlertDialogFooter>

                </AlertDialogContent>

            </AlertDialog>

        </div>
    );
}
