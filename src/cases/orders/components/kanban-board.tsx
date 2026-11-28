import { DndContext, type DragEndEvent } from "@dnd-kit/core"
import { orderStatusList } from "../order-status"
import { useUpdateOrderStatus } from "../hooks/use-order"
import type { OrderDTO, OrderStatus } from "../dtos/order.dto"
import { KanbanColumn } from "./kanban-column"

type KanbanBoardProps = {
  orders: OrderDTO[]
}

export function KanbanBoard({ orders }: KanbanBoardProps) {
  const updateStatus = useUpdateOrderStatus();

  // Ao soltar o cartão em outra coluna, grava o novo status na API
  function handleDragEnd(event: DragEndEvent) {
    if (!event.over) {
      return;
    }

    const orderId = String(event.active.id);
    const newStatus = event.over.id as OrderStatus;
    const order = orders.find((item) => item.id === orderId);

    if (order && order.status !== newStatus) {
      updateStatus.mutate({ id: orderId, status: newStatus });
    }
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-4 gap-4">
        {orderStatusList.map((status) => (
          <KanbanColumn
            key={status.value}
            status={status.value}
            label={status.label}
            color={status.color}
            orders={orders.filter((order) => order.status === status.value)}
          />
        ))}
      </div>
    </DndContext>
  )
}
