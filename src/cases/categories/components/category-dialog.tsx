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
import type { CategoryDTO } from "../dtos/category.dto"
import { useCreateCategory, useUpdateCategory } from "../hooks/use-category"

interface CategoryDialogProps {
  open: boolean
  onClose: () => void
  category: CategoryDTO | null
}

export function CategoryDialog({
  open,
  onClose,
  category
}: CategoryDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{category ? 'Editar categoria' : 'Nova categoria'}</DialogTitle>
          <DialogDescription>
            Preencha os dados da categoria do cardápio.
          </DialogDescription>
        </DialogHeader>

        <CategoryForm category={category} onClose={onClose} />
      </DialogContent>
    </Dialog>
  )
}

interface CategoryFormProps {
  category: CategoryDTO | null
  onClose: () => void
}

function CategoryForm({ category, onClose }: CategoryFormProps) {
  const [name, setName] = useState(category?.name ?? '');
  const [icon, setIcon] = useState(category?.icon ?? '');
  const [displayOrder, setDisplayOrder] = useState(String(category?.displayOrder ?? 0));
  const [active, setActive] = useState(category?.active ?? true);
  const [errors, setErrors] = useState<{ name?: string, displayOrder?: string }>({});

  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const isPending = createCategory.isPending || updateCategory.isPending;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    // Validação dos campos obrigatórios
    const newErrors: { name?: string, displayOrder?: string } = {};

    if (name.trim() === '') {
      newErrors.name = 'O nome é obrigatório.';
    }

    if (displayOrder === '' || Number(displayOrder) < 0) {
      newErrors.displayOrder = 'Informe uma ordem maior ou igual a zero.';
    }

    setErrors(newErrors);

    if (newErrors.name || newErrors.displayOrder) {
      return;
    }

    const data: Partial<CategoryDTO> = {
      name: name.trim(),
      displayOrder: Number(displayOrder),
    };

    if (icon.trim() !== '') {
      data.icon = icon.trim();
    }

    if (category) {
      data.active = active;
      updateCategory.mutate({ id: category.id, category: data }, { onSuccess: onClose });
    } else {
      createCategory.mutate(data, { onSuccess: onClose });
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
        <Label htmlFor="icon">Ícone (URL da imagem)</Label>
        <Input
          id="icon"
          type="url"
          placeholder="https://..."
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="displayOrder">Ordem de exibição *</Label>
        <Input
          id="displayOrder"
          type="number"
          min={0}
          value={displayOrder}
          onChange={(e) => setDisplayOrder(e.target.value)}
        />
        {errors.displayOrder && <p className="text-sm text-destructive">{errors.displayOrder}</p>}
      </div>

      {category && (
        <div className="flex items-center gap-2">
          <Switch
            id="active"
            checked={active}
            onCheckedChange={setActive}
          />
          <Label htmlFor="active">Categoria ativa</Label>
        </div>
      )}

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
