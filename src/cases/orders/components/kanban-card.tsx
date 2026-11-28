import { useDraggable } from "@dnd-kit/core"
import { Clock, MapPin } from "lucide-react"
import { cn } from "cn"
import { formatTime } from "@/lib/format"
import type { OrderDTO } from "../dtos/order.dto"

type KanbanCardProps = {
  order: OrderDTO
}

export function KanbanCard({ order }: KanbanCardProps) {
  // O id do cartão é o id do pedido
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: order.id,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={cn(
        'flex cursor-grab flex-col gap-2 rounded-lg border bg-popover p-3 text-sm',
        isDragging && 'relative z-10 shadow-lg'
      )}
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 font-semibold">
          <MapPin className="size-4 text-[#B86A2C]" />
          {order.guestCheck.spot.name}
        </span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3" />
          {formatTime(order.createdAt)}
        </span>
      </div>

      <ul>
        {order.items.map((item) => (
          <li key={item.id}>
            {item.quantity}x {item.product.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
