import { useDroppable } from "@dnd-kit/core"
import { cn } from "cn"
import type { OrderDTO, OrderStatus } from "../dtos/order.dto"
import { KanbanCard } from "./kanban-card"

type KanbanColumnProps = {
  status: OrderStatus
  label: string
  color: string
  orders: OrderDTO[]
}

export function KanbanColumn({ status, label, color, orders }: KanbanColumnProps) {
  // O id da coluna é o status do pedido
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex min-h-96 flex-col gap-3 rounded-xl border bg-card p-3',
        isOver && 'border-[#B86A2C] bg-primary/5'
      )}
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold uppercase">{label}</h3>
        <span className={cn('rounded-full px-2 text-sm', color)}>{orders.length}</span>
      </div>

      {orders.map((order) => (
        <KanbanCard key={order.id} order={order} />
      ))}
    </div>
  )
}
