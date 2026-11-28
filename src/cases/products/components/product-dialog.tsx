import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import type { ProductDTO, ProductFormDTO } from "../dtos/product.dto"
import { useCreateProduct, useUpdateProduct } from "../hooks/use-product"
import { CategorySelect } from "./category-select"

interface ProductDialogProps {
  open: boolean
  onClose: () => void
  product: ProductDTO | null
}

export function ProductDialog({
  open,
  onClose,
  product
}: ProductDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? 'Editar produto' : 'Novo produto'}</DialogTitle>
          <DialogDescription>
            Preencha os dados do produto do cardápio.
          </DialogDescription>
        </DialogHeader>

        <ProductForm product={product} onClose={onClose} />
      </DialogContent>
    </Dialog>
  )
}

interface ProductFormProps {
  product: ProductDTO | null
  onClose: () => void
}

function ProductForm({ product, onClose }: ProductFormProps) {
  const [name, setName] = useState(product?.name ?? '');
  const [description, setDescription] = useState(product?.description ?? '');
  const [price, setPrice] = useState(product ? String(Number(product.price)) : '');
  const [picture, setPicture] = useState(product?.picture ?? '');
  const [categoryId, setCategoryId] = useState(product?.category?.id ?? '');
  const [vegetarian, setVegetarian] = useState(product?.vegetarian ?? false);
  const [isNew, setIsNew] = useState(product?.isNew ?? false);
  const [active, setActive] = useState(product?.active ?? true);
  const [errors, setErrors] = useState<{ name?: string, price?: string }>({});

  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const isPending = createProduct.isPending || updateProduct.isPending;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    // Validação: nome obrigatório e preço maior que zero
    const newErrors: { name?: string, price?: string } = {};

    if (name.trim() === '') {
      newErrors.name = 'O nome é obrigatório.';
    }

    if (price === '' || Number(price) <= 0) {
      newErrors.price = 'O preço deve ser maior que zero.';
    }

    setErrors(newErrors);

    if (newErrors.name || newErrors.price) {
      return;
    }

    const data: ProductFormDTO = {
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      vegetarian,
      isNew,
    };

    if (picture.trim() !== '') {
      data.picture = picture.trim();
    }

    if (categoryId !== '') {
      data.categoryId = categoryId;
    }

    if (product) {
      data.active = active;
      updateProduct.mutate({ id: product.id, product: data }, { onSuccess: onClose });
    } else {
      createProduct.mutate(data, { onSuccess: onClose });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Nome *</Label>
        <Input
          id="name"
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="price">Preço (R$) *</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min={0}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          {errors.price && <p className="text-sm text-destructive">{errors.price}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label>Categoria</Label>
          <CategorySelect
            value={categoryId}
            onChange={setCategoryId}
            emptyLabel="Sem categoria"
            onlyActive
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="picture">Imagem (URL)</Label>
        <Input
          id="picture"
          type="url"
          placeholder="https://..."
          value={picture}
          onChange={(e) => setPicture(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <div className="flex items-center gap-2">
          <Switch id="vegetarian" checked={vegetarian} onCheckedChange={setVegetarian} />
          <Label htmlFor="vegetarian">Vegetariano</Label>
        </div>

        <div className="flex items-center gap-2">
          <Switch id="isNew" checked={isNew} onCheckedChange={setIsNew} />
          <Label htmlFor="isNew">Novidade</Label>
        </div>

        {product && (
          <div className="flex items-center gap-2">
            <Switch id="active" checked={active} onCheckedChange={setActive} />
            <Label htmlFor="active">Ativo</Label>
          </div>
        )}
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Salvando...' : 'Salvar'}
        </Button>
      </DialogFooter>
    </form>
  )
}
