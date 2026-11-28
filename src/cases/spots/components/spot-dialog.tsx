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
import type { SpotDTO } from "../dtos/spot.dto"
import { useCreateSpot, useUpdateSpot } from "../hooks/use-spot"

interface SpotDialogProps {
  open: boolean
  onClose: () => void
  spot: SpotDTO | null
}

export function SpotDialog({
  open,
  onClose,
  spot
}: SpotDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{spot ? 'Editar mesa' : 'Nova mesa'}</DialogTitle>
          <DialogDescription>
            Informe o nome da mesa.
          </DialogDescription>
        </DialogHeader>

        <SpotForm spot={spot} onClose={onClose} />
      </DialogContent>
    </Dialog>
  )
}

interface SpotFormProps {
  spot: SpotDTO | null
  onClose: () => void
}

function SpotForm({ spot, onClose }: SpotFormProps) {
  const [name, setName] = useState(spot?.name ?? '');
  const [active, setActive] = useState(spot?.active ?? true);
  const [error, setError] = useState('');

  const createSpot = useCreateSpot();
  const updateSpot = useUpdateSpot();
  const isPending = createSpot.isPending || updateSpot.isPending;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (name.trim() === '') {
      setError('O nome é obrigatório.');
      return;
    }

    if (spot) {
      updateSpot.mutate(
        { id: spot.id, spot: { name: name.trim(), active } },
        { onSuccess: onClose }
      );
    } else {
      createSpot.mutate({ name: name.trim() }, { onSuccess: onClose });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Nome *</Label>
        <Input
          id="name"
          placeholder="Ex.: Mesa 01"
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
        />
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>

      {spot && (
        <div className="flex items-center gap-2">
          <Switch id="active" checked={active} onCheckedChange={setActive} />
          <Label htmlFor="active">Mesa ativa</Label>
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
