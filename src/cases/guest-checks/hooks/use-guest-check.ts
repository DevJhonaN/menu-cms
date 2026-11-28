import { useQuery } from "@tanstack/react-query";
import { GuestCheckService } from "../services/guest-check.service";

// Somente leitura: as comandas são abertas pelo backend no primeiro pedido da mesa
export function useOpenedGuestChecks() {
  return useQuery({
    queryKey: ["guest-checks", "OPENED"],
    queryFn: () => GuestCheckService.listAll("OPENED"),
  });
}

export function useGuestCheck(id: string) {
  return useQuery({
    queryKey: ["guest-check", id],
    queryFn: () => GuestCheckService.findOne(id),
    enabled: !!id,
  });
}
