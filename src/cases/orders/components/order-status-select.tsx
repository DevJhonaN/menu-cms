import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { orderStatusList } from "../order-status"
import { useUpdateOrderStatus } from "../hooks/use-order"
import type { OrderDTO, OrderStatus } from "../dtos/order.dto"

type OrderStatusSelectProps = {
  order: OrderDTO
}

// As transições são livres: qualquer status pode ir para qualquer outro
export function OrderStatusSelect({ order }: OrderStatusSelectProps) {
  const updateStatus = useUpdateOrderStatus();

  function handleChange(status: OrderStatus | null) {
    if (status && status !== order.status) {
      updateStatus.mutate({ id: order.id, status });
    }
  }

  return (
    <Select
      items={orderStatusList}
      value={order.status}
      onValueChange={handleChange}
      disabled={updateStatus.isPending}
    >
      <SelectTrigger className="w-36">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {orderStatusList.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
