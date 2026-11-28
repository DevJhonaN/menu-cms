import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatCurrency, formatDate } from "@/lib/format"
import type { OrderDTO } from "../dtos/order.dto"
import { OrderStatusBadge } from "./order-status-badge"
import { OrderStatusSelect } from "./order-status-select"

type OrderCardProps = {
  order: OrderDTO
  number: number
}

export function OrderCard({ order, number }: OrderCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex flex-col gap-1">
          <CardTitle className="flex items-center gap-2">
            Pedido {number}
            <OrderStatusBadge status={order.status} />
          </CardTitle>
          <span className="text-sm text-muted-foreground">
            {formatDate(order.createdAt)}
          </span>
        </div>

        <OrderStatusSelect order={order} />
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Produto</TableHead>
              <TableHead>Quantidade</TableHead>
              <TableHead>Preço unitário</TableHead>
              <TableHead className="text-right">Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.product.name}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{formatCurrency(item.price)}</TableCell>
                <TableCell className="text-right">{formatCurrency(item.subtotal)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>

      <CardFooter className="justify-end gap-2">
        <span className="text-muted-foreground">Total do pedido:</span>
        <span className="text-lg font-bold text-[#B86A2C]">{formatCurrency(order.total)}</span>
      </CardFooter>
    </Card>
  )
}
