import { Link } from "react-router-dom"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatCurrency, formatDate } from "@/lib/format"
import type { GuestCheckDTO } from "../dtos/guest-check.dto"
import { getGuestCheckTotal } from "../guest-check-total"

type GuestCheckTableProps = {
  guestChecks: GuestCheckDTO[]
}

export function GuestCheckTable({ guestChecks }: GuestCheckTableProps) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Mesa</TableHead>
            <TableHead>Data de abertura</TableHead>
            <TableHead>Valor total</TableHead>
            <TableHead className="text-right">Pedidos</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {guestChecks.map((guestCheck) => (
            <TableRow key={guestCheck.id}>
              <TableCell>
                <div className="flex items-center gap-2 font-medium">
                  <MapPin className="size-4 text-[#B86A2C]" />
                  {guestCheck.spot.name}
                </div>
              </TableCell>
              <TableCell>{formatDate(guestCheck.createdAt)}</TableCell>
              <TableCell className="font-semibold">
                {formatCurrency(getGuestCheckTotal(guestCheck))}
              </TableCell>
              <TableCell className="text-right">
                <Link to={`/guest-checks/${guestCheck.id}`}>
                  <Button variant="outline">Ver pedidos</Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
