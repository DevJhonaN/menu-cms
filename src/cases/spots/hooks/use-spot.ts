import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { SpotService } from "../services/spot.service";
import type { SpotDTO } from "../dtos/spot.dto";

export function useSpots() {
  return useQuery({
    queryKey: ['spots'],
    queryFn: SpotService.listAll
  })
}

export function useCreateSpot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (spot: Partial<SpotDTO>) => SpotService.create(spot),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['spots'] });
      toast.success('Mesa cadastrada com sucesso!');
    },
    onError: () => {
      toast.error('Erro ao cadastrar a mesa.');
    }
  })
}

export function useUpdateSpot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, spot }: { id: string, spot: Partial<SpotDTO> }) =>
      SpotService.update(id, spot),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['spots'] });
      toast.success('Mesa atualizada com sucesso!');
    },
    onError: () => {
      toast.error('Erro ao atualizar a mesa.');
    }
  })
}

export function useDeleteSpot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => SpotService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['spots'] });
      toast.success('Mesa excluída com sucesso!');
    },
    onError: () => {
      toast.error('Erro ao excluir a mesa. Verifique se ela possui comandas.');
    }
  })
}
