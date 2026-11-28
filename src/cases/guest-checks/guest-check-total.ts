import type { GuestCheckDTO } from "./dtos/guest-check.dto";

// Soma o total de todos os pedidos da comanda
export function getGuestCheckTotal(guestCheck: GuestCheckDTO) {
  let total = 0;

  for (const order of guestCheck.orders) {
    total += Number(order.total);
  }

  return total;
}
