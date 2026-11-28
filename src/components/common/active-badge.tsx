import { Badge } from "@/components/ui/badge"

type ActiveBadgeProps = {
  active: boolean
}

export function ActiveBadge({ active }: ActiveBadgeProps) {
  return active ? (
    <Badge className="bg-emerald-100 text-emerald-800">Ativo</Badge>
  ) : (
    <Badge className="bg-zinc-200 text-zinc-700">Inativo</Badge>
  )
}
