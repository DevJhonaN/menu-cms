import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/common/page-title";
import { EmptyList, ErrorMessage, Loading } from "@/components/common/query-status";
import { useGuestCheck } from "@/cases/guest-checks/hooks/use-guest-check";
import { getGuestCheckTotal } from "@/cases/guest-checks/guest-check-total";
import { useOrders } from "@/cases/orders/hooks/use-order";
import { OrderCard } from "@/cases/orders/components/order-card";
import { formatCurrency, formatDate } from "@/lib/format";

export function GuestCheckDetailPage() {
  const { id = '' } = useParams();

  const { data: guestCheck, isLoading, isError, refetch } = useGuestCheck(id);
  const orders = useOrders(id);

  if (isLoading) {
    return <Loading />;
  }

  if (isError || !guestCheck) {
    return <ErrorMessage onRetry={refetch} />;
  }

  return (
    <div>
      <Link to="/guest-checks">
        <Button variant="ghost" className="mb-4">
          <ArrowLeft /> Voltar
        </Button>
      </Link>

      <PageTitle title={`Comanda - ${guestCheck.spot.name}`}>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">
            Aberta em {formatDate(guestCheck.createdAt)}
          </p>
          <p className="text-lg font-bold text-[#B86A2C]">
            Total: {formatCurrency(getGuestCheckTotal(guestCheck))}
          </p>
        </div>
      </PageTitle>

      {orders.isLoading ? (
        <Loading />
      ) : orders.isError ? (
        <ErrorMessage onRetry={orders.refetch} />
      ) : orders.data?.length === 0 ? (
        <EmptyList message="Nenhum pedido nesta comanda." />
      ) : (
        <div className="flex flex-col gap-4">
          {orders.data?.map((order, index) => (
            <OrderCard key={order.id} order={order} number={index + 1} />
          ))}
        </div>
      )}
    </div>
  )
}
