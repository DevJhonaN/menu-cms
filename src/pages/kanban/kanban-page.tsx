import { PageTitle } from "@/components/common/page-title";
import { EmptyList, ErrorMessage, Loading } from "@/components/common/query-status";
import { useOrders } from "@/cases/orders/hooks/use-order";
import { KanbanBoard } from "@/cases/orders/components/kanban-board";

export function KanbanPage() {
  const { data = [], isLoading, isError, refetch } = useOrders();

  // Somente os pedidos das comandas em aberto
  const orders = data.filter((order) => order.guestCheck.status === 'OPENED');

  return (
    <div>
      <PageTitle title="Kanban de pedidos" />

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <ErrorMessage onRetry={refetch} />
      ) : orders.length === 0 ? (
        <EmptyList message="Nenhum pedido em andamento." />
      ) : (
        <KanbanBoard orders={orders} />
      )}
    </div>
  )
}
