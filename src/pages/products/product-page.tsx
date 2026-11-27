
import { useState } from "react";
import type { FormEvent } from "react";

import { Plus, Pencil, Trash2, Utensils } from "lucide-react";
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";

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

import { useCategories } from "@/cases/categories/hooks/use-category";

import {
    useProducts,
    useCreateProduct,
    useUpdateProduct,
    useDeleteProduct
} from "@/cases/products/hooks/use-product";

import type {
    ProductDTO,
    ProductFormDTO
} from "@/cases/products/dtos/product.dto";

const initialForm: ProductFormDTO = {
    name: '',
    description: '',
    price: 0,
    picture: '',
    categoryId: null,
    active: true,
    vegetarian: false,
    isNew: false
};

function formatPrice(price: number | string) {

    return Number(price).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

export function ProductPage() {

    const [categoryId, setCategoryId] = useState('all');

    const {
        data: products = [],
        isLoading,
        isError
    } = useProducts(
        categoryId === 'all' ? undefined : categoryId
    );

    const {
        data: categories = [],
        isLoading: loadingCategories,
        isError: errorCategories
    } = useCategories();

    const createProduct = useCreateProduct();
    const updateProduct = useUpdateProduct();
    const deleteProduct = useDeleteProduct();

    const [form, setForm] = useState<ProductFormDTO>(initialForm);

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] =
        useState<string | null>(null);

    const [selectedProduct, setSelectedProduct] =
        useState<ProductDTO | null>(null);

    const saving =
        createProduct.isPending || updateProduct.isPending;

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

    function handleEdit(product: ProductDTO) {

        setEditingId(product.id);

        setForm({
            name: product.name,
            description: product.description ?? '',
            price: Number(product.price),
            picture: product.picture ?? '',
            categoryId: product.category?.id ?? null,
            active: product.active,
            vegetarian: product.vegetarian,
            isNew: product.isNew
        });

        setShowForm(true);
    }

    // Validação antes de enviar para a API
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        if (!form.name.trim()) {
            toast.error('Informe o nome do produto.');
            return;
        }

        if (!Number.isFinite(form.price) || form.price <= 0) {
            toast.error('O preço deve ser maior que zero.');
            return;
        }

        if (!form.categoryId) {
            toast.error('Selecione uma categoria.');
            return;
        }

        const dto: ProductFormDTO = {
            ...form,
            name: form.name.trim(),
            description: form.description?.trim() || null,
            picture: form.picture?.trim() || null
        };

        try {

            if (editingId) {

                await updateProduct.mutateAsync({
                    id: editingId,
                    dto
                });

                toast.success('Produto atualizado!');

            } else {

                await createProduct.mutateAsync(dto);

                toast.success('Produto cadastrado!');
            }

            clearForm();

        } catch {

            toast.error('Não foi possível salvar o produto.');
        }
    }

    async function handleDelete() {

        if (!selectedProduct) return;

        try {

            await deleteProduct.mutateAsync(selectedProduct.id);

            toast.success('Produto excluído!');

            if (editingId === selectedProduct.id) {
                clearForm();
            }

            setSelectedProduct(null);

        } catch {

            toast.error(
                'Não foi possível excluir o produto. Verifique se existem pedidos vinculados.'
            );
        }
    }

    return (

        <div className="space-y-6">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-2xl font-bold text-[#193D2D]">
                        Produtos
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Gerencie os produtos do cardápio.
                    </p>

                </div>

                <Button
                    onClick={handleNew}
                    className="bg-[#193D2D] text-white hover:bg-[#26563F]"
                >
                    <Plus size={18} />
                    Novo produto
                </Button>

            </div>

            {/* Formulário de cadastro e edição */}
            {showForm && (

                <Card className="bg-white">

                    <CardHeader>

                        <CardTitle>
                            {editingId
                                ? 'Editar produto'
                                : 'Cadastrar produto'}
                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >

                            <div className="grid gap-4 md:grid-cols-2">

                                <div className="space-y-2">

                                    <Label htmlFor="name">
                                        Nome do produto
                                    </Label>

                                    <Input
                                        id="name"
                                        required
                                        maxLength={60}
                                        value={form.name}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                name: e.target.value
                                            })
                                        }
                                    />

                                </div>

                                <div className="space-y-2">

                                    <Label htmlFor="price">
                                        Preço (R$)
                                    </Label>

                                    <Input
                                        id="price"
                                        type="number"
                                        min={0.01}
                                        step={0.01}
                                        required
                                        value={form.price}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                price: Number(e.target.value)
                                            })
                                        }
                                    />

                                </div>

                                <div className="space-y-2">

                                    <Label htmlFor="description">
                                        Descrição
                                    </Label>

                                    <Input
                                        id="description"
                                        value={form.description ?? ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                description: e.target.value
                                            })
                                        }
                                    />

                                </div>

                                <div className="space-y-2">

                                    <Label htmlFor="picture">
                                        URL da imagem
                                    </Label>

                                    <Input
                                        id="picture"
                                        type="url"
                                        placeholder="https://..."
                                        value={form.picture ?? ''}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                picture: e.target.value
                                            })
                                        }
                                    />

                                </div>

                                <div className="space-y-2">

                                    <Label>Categoria</Label>

                                    <Select
                                        value={form.categoryId ?? ''}
                                        onValueChange={(value) =>
                                            setForm({
                                                ...form,
                                                categoryId: value || null
                                            })
                                        }
                                    >

                                        <SelectTrigger className="w-full">

                                            <SelectValue>
                                                {categories.find(
                                                    category =>
                                                        category.id === form.categoryId
                                                )?.name ?? 'Selecione uma categoria'}
                                            </SelectValue>

                                        </SelectTrigger>

                                        <SelectContent>

                                            {categories.map((category) => (

                                                <SelectItem
                                                    key={category.id}
                                                    value={category.id}
                                                >
                                                    {category.name}
                                                </SelectItem>

                                            ))}

                                        </SelectContent>

                                    </Select>

                                    {loadingCategories && (
                                        <p className="text-sm">
                                            Carregando categorias...
                                        </p>
                                    )}

                                    {errorCategories && (
                                        <p className="text-sm text-red-600">
                                            Erro ao consultar categorias.
                                        </p>
                                    )}

                                    {!loadingCategories &&
                                        !errorCategories &&
                                        categories.length === 0 && (
                                            <p className="text-sm">
                                                Cadastre uma categoria primeiro.
                                            </p>
                                        )}

                                </div>

                            </div>

                            <div className="flex flex-wrap gap-6">

                                <div className="flex items-center gap-2">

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
                                        Produto ativo
                                    </Label>

                                </div>

                                <div className="flex items-center gap-2">

                                    <Checkbox
                                        id="vegetarian"
                                        checked={form.vegetarian}
                                        onCheckedChange={(checked) =>
                                            setForm({
                                                ...form,
                                                vegetarian: checked === true
                                            })
                                        }
                                    />

                                    <Label htmlFor="vegetarian">
                                        Vegetariano
                                    </Label>

                                </div>

                                <div className="flex items-center gap-2">

                                    <Checkbox
                                        id="isNew"
                                        checked={form.isNew}
                                        onCheckedChange={(checked) =>
                                            setForm({
                                                ...form,
                                                isNew: checked === true
                                            })
                                        }
                                    />

                                    <Label htmlFor="isNew">
                                        Novidade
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

            {/* Filtro de produtos por categoria */}
            <Card className="bg-white">

                <CardContent>

                    <div className="flex items-center gap-4">

                        <Label>Filtrar por categoria</Label>

                        <Select
                            value={categoryId}
                            onValueChange={(value) =>
                                setCategoryId(value ?? 'all')
                            }
                        >

                            <SelectTrigger className="w-64">

                                <SelectValue>
                                    {categoryId === 'all'
                                        ? 'Todas as categorias'
                                        : categories.find(
                                            category => category.id === categoryId
                                        )?.name ?? 'Categoria'}
                                </SelectValue>

                            </SelectTrigger>

                            <SelectContent>

                                <SelectItem value="all">
                                    Todas as categorias
                                </SelectItem>

                                {categories.map((category) => (

                                    <SelectItem
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </SelectItem>

                                ))}

                            </SelectContent>

                        </Select>

                    </div>

                    {loadingCategories && (
                        <p className="mt-2 text-sm">
                            Carregando opções...
                        </p>
                    )}

                    {errorCategories && (
                        <p className="mt-2 text-sm text-red-600">
                            Erro ao carregar o filtro de categorias.
                        </p>
                    )}

                </CardContent>

            </Card>

            <Card className="bg-white">

                <CardContent>

                    {isLoading && (
                        <p className="py-8 text-center">
                            Carregando produtos...
                        </p>
                    )}

                    {isError && (
                        <p className="py-8 text-center text-red-600">
                            Erro ao consultar os produtos.
                        </p>
                    )}

                    {!isLoading && !isError && (

                        <Table>

                            <TableHeader>

                                <TableRow>

                                    <TableHead>Imagem</TableHead>
                                    <TableHead>Produto</TableHead>
                                    <TableHead>Categoria</TableHead>
                                    <TableHead>Preço</TableHead>
                                    <TableHead>Indicadores</TableHead>
                                    <TableHead>Situação</TableHead>

                                    <TableHead className="text-right">
                                        Ações
                                    </TableHead>

                                </TableRow>

                            </TableHeader>

                            <TableBody>

                                {products.length === 0 && (

                                    <TableRow>

                                        <TableCell
                                            colSpan={7}
                                            className="py-8 text-center"
                                        >
                                            Nenhum produto encontrado.
                                        </TableCell>

                                    </TableRow>

                                )}

                                {products.map((product) => (

                                    <TableRow key={product.id}>

                                        <TableCell>

                                            {product.picture ? (

                                                <img
                                                    src={product.picture}
                                                    alt={product.name}
                                                    className="size-14 rounded-lg object-cover"
                                                />

                                            ) : (

                                                <div className="flex size-14 items-center justify-center rounded-lg bg-gray-100">

                                                    <Utensils
                                                        size={24}
                                                        className="text-gray-400"
                                                    />

                                                </div>

                                            )}

                                        </TableCell>

                                        <TableCell className="font-medium">
                                            {product.name}
                                        </TableCell>

                                        <TableCell>
                                            {product.category?.name ?? 'Sem categoria'}
                                        </TableCell>

                                        <TableCell>
                                            {formatPrice(product.price)}
                                        </TableCell>

                                        <TableCell>

                                            <div className="flex flex-wrap gap-1">

                                                {product.vegetarian && (

                                                    <Badge className="bg-green-100 text-green-700">
                                                        Vegetariano
                                                    </Badge>

                                                )}

                                                {product.isNew && (

                                                    <Badge className="bg-orange-100 text-orange-700">
                                                        Novidade
                                                    </Badge>

                                                )}

                                                {!product.vegetarian &&
                                                    !product.isNew && (
                                                        <span className="text-muted-foreground">
                                                            -
                                                        </span>
                                                    )}

                                            </div>

                                        </TableCell>

                                        <TableCell>

                                            <Badge className={
                                                product.active
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-200 text-gray-700'
                                            }>
                                                {product.active
                                                    ? 'Ativo'
                                                    : 'Inativo'}
                                            </Badge>

                                        </TableCell>

                                        <TableCell>

                                            <div className="flex justify-end gap-2">

                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    title="Editar"
                                                    onClick={() =>
                                                        handleEdit(product)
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
                                                        setSelectedProduct(product)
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

            {/* Confirmação de exclusão */}
            <AlertDialog
                open={selectedProduct !== null}
                onOpenChange={(open) => {
                    if (!open && !deleteProduct.isPending) {
                        setSelectedProduct(null);
                    }
                }}
            >

                <AlertDialogContent>

                    <AlertDialogHeader>

                        <AlertDialogTitle>
                            Excluir produto?
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            Deseja realmente excluir o produto
                            {' '}{selectedProduct?.name}?
                            Essa ação não pode ser desfeita.
                        </AlertDialogDescription>

                    </AlertDialogHeader>

                    <AlertDialogFooter>

                        <AlertDialogCancel
                            disabled={deleteProduct.isPending}
                        >
                            Cancelar
                        </AlertDialogCancel>

                        <Button
                            variant="destructive"
                            disabled={deleteProduct.isPending}
                            onClick={handleDelete}
                        >
                            {deleteProduct.isPending
                                ? 'Excluindo...'
                                : 'Excluir'}
                        </Button>

                    </AlertDialogFooter>

                </AlertDialogContent>

            </AlertDialog>

        </div>
    );
}
