import { Button } from "@/components/ui/button"

export function Loading() {
  return (
    <p className="rounded-xl border p-8 text-center text-muted-foreground">
      Carregando...
    </p>
  )
}

type ErrorMessageProps = {
  onRetry: () => void
}

export function ErrorMessage({ onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-destructive/40 bg-destructive/5 p-8 text-center">
      <p className="font-semibold text-destructive">Não foi possível carregar os dados.</p>
      <p className="text-sm text-muted-foreground">Verifique se a API está em execução.</p>
      <Button variant="outline" onClick={onRetry}>Tentar novamente</Button>
    </div>
  )
}

type EmptyListProps = {
  message: string
}

export function EmptyList({ message }: EmptyListProps) {
  return (
    <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
      {message}
    </p>
  )
}
