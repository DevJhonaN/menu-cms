import { MapPin, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ActiveBadge } from "@/components/common/active-badge"
import type { SpotDTO } from "../dtos/spot.dto"

type SpotTableProps = {
  spots: SpotDTO[]
  onEdit: (spot: SpotDTO) => void
  onDelete: (spot: SpotDTO) => void
}

export function SpotTable({
  spots,
  onEdit,
  onDelete
}: SpotTableProps) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Mesa</TableHead>
            <TableHead>Situação</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {spots.map((spot) => (
            <TableRow key={spot.id}>
              <TableCell>
                <div className="flex items-center gap-2 font-medium">
                  <MapPin className="size-4 text-[#B86A2C]" />
                  {spot.name}
                </div>
              </TableCell>
              <TableCell>
                <ActiveBadge active={spot.active} />
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" title="Editar" onClick={() => onEdit(spot)}>
                  <Pencil />
                </Button>
                <Button variant="ghost" size="icon" title="Excluir" onClick={() => onDelete(spot)}>
                  <Trash2 className="text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
