import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/common/page-title";
import { EmptyList, ErrorMessage, Loading } from "@/components/common/query-status";
import { DeleteDialog } from "@/components/common/delete-dialog";
import { useDeleteSpot, useSpots } from "@/cases/spots/hooks/use-spot";
import { SpotTable } from "@/cases/spots/components/spot-table";
import { SpotDialog } from "@/cases/spots/components/spot-dialog";
import type { SpotDTO } from "@/cases/spots/dtos/spot.dto";

export function SpotPage() {
  const { data: spots = [], isLoading, isError, refetch } = useSpots();
  const deleteSpot = useDeleteSpot();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState<SpotDTO | null>(null);
  const [spotToDelete, setSpotToDelete] = useState<SpotDTO | null>(null);

  function handleNew() {
    setSelectedSpot(null);
    setDialogOpen(true);
  }

  function handleEdit(spot: SpotDTO) {
    setSelectedSpot(spot);
    setDialogOpen(true);
  }

  function handleDelete() {
    if (spotToDelete) {
      deleteSpot.mutate(spotToDelete.id, {
        onSuccess: () => setSpotToDelete(null)
      });
    }
  }

  return (
    <div>
      <PageTitle title="Mesas">
        <Button onClick={handleNew}>
          <Plus /> Nova mesa
        </Button>
      </PageTitle>

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <ErrorMessage onRetry={refetch} />
      ) : spots.length === 0 ? (
        <EmptyList message="Nenhuma mesa cadastrada." />
      ) : (
        <SpotTable
          spots={spots}
          onEdit={handleEdit}
          onDelete={setSpotToDelete}
        />
      )}

      <SpotDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        spot={selectedSpot}
      />

      <DeleteDialog
        open={!!spotToDelete}
        title="Excluir mesa"
        description={`Deseja realmente excluir a mesa "${spotToDelete?.name}"?`}
        isPending={deleteSpot.isPending}
        onConfirm={handleDelete}
        onCancel={() => setSpotToDelete(null)}
      />
    </div>
  )
}
