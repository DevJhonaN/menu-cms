import { Badge } from "@/components/ui/badge"
import { orderStatusList } from "../order-status"
import type { OrderStatus } from "../dtos/order.dto"

type OrderStatusBadgeProps = {
  status: OrderStatus
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const item = orderStatusList.find((option) => option.value === status);

  return (
    <Badge className={item?.color}>{item?.label}</Badge>
  )
}
