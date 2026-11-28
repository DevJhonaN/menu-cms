import { PageTitle } from "@/components/common/page-title";
import { EmptyList, ErrorMessage, Loading } from "@/components/common/query-status";
import { useOpenedGuestChecks } from "@/cases/guest-checks/hooks/use-guest-check";
import { GuestCheckTable } from "@/cases/guest-checks/components/guest-check-table";

export function GuestCheckPage() {
  const { data: guestChecks = [], isLoading, isError, refetch } = useOpenedGuestChecks();

  return (
    <div>
      <PageTitle title="Comandas em aberto" />

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <ErrorMessage onRetry={refetch} />
      ) : guestChecks.length === 0 ? (
        <EmptyList message="Nenhuma comanda em aberto." />
      ) : (
        <GuestCheckTable guestChecks={guestChecks} />
      )}
    </div>
  )
}
