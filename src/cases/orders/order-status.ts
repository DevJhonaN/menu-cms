import type { OrderStatus } from "./dtos/order.dto";

// Valores do enum OrderStatus da API com o rótulo e a cor de cada um
export const orderStatusList: { value: OrderStatus, label: string, color: string }[] = [
  { value: 'NEW', label: 'Novo', color: 'bg-sky-100 text-sky-800' },
  { value: 'PREPARING', label: 'Em preparo', color: 'bg-amber-100 text-amber-800' },
  { value: 'READY', label: 'Pronto', color: 'bg-violet-100 text-violet-800' },
  { value: 'DELIVERED', label: 'Entregue', color: 'bg-emerald-100 text-emerald-800' },
];
