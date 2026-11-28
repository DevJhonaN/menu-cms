import { Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ActiveBadge } from "@/components/common/active-badge"
import { formatCurrency } from "@/lib/format"
import noProduct from '@/assets/no-product.svg'
import type { ProductDTO } from "../dtos/product.dto"

type ProductTableProps = {
  products: ProductDTO[]
  onEdit: (product: ProductDTO) => void
  onDelete: (product: ProductDTO) => void
}

export function ProductTable({
  products,
  onEdit,
  onDelete
}: ProductTableProps) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Imagem</TableHead>
            <TableHead>Nome</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Preço</TableHead>
            <TableHead>Indicadores</TableHead>
            <TableHead>Situação</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <img
                  src={product.picture || noProduct}
                  className="size-12 rounded-lg bg-[#e8e1d6] object-cover"
                />
              </TableCell>
              <TableCell className="font-medium">{product.name}</TableCell>
              <TableCell>{product.category?.name ?? 'Sem categoria'}</TableCell>
              <TableCell>{formatCurrency(product.price)}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  {product.vegetarian && (
                    <Badge className="bg-green-100 text-green-800">Vegetariano</Badge>
                  )}
                  {product.isNew && (
                    <Badge className="bg-amber-100 text-amber-800">Novidade</Badge>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <ActiveBadge active={product.active} />
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" title="Editar" onClick={() => onEdit(product)}>
                  <Pencil />
                </Button>
                <Button variant="ghost" size="icon" title="Excluir" onClick={() => onDelete(product)}>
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
