const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

export function formatCurrency(value: number | string){
  return currency.format(Number(value));
}

export function formatDate(value: string){
  return new Date(value).toLocaleString('pt-BR');
}

export function formatTime(value: string){
  return new Date(value).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}
