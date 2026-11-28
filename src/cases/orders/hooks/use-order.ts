import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { OrderService } from "../services/order.service";
import type { OrderStatus } from "../dtos/order.dto";

export function useOrders(guestCheckId?: string) {
  return useQuery({
    queryKey: ["orders", guestCheckId],
    queryFn: () => OrderService.listAll(guestCheckId),
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      OrderService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Status do pedido alterado com sucesso!");
    },
    onError: () => {
      toast.error("Erro ao alterar o status do pedido.");
    },
  });
}
