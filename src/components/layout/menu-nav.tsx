import { Link, useLocation } from "react-router-dom"
import { cn } from "cn"
import { ClipboardList, KanbanSquare, LayoutGrid, MapPin, Utensils } from "lucide-react"

const menu = [
  { to: '/categories', label: 'Categorias', icon: LayoutGrid },
  { to: '/products', label: 'Produtos', icon: Utensils },
  { to: '/spots', label: 'Mesas', icon: MapPin },
  { to: '/guest-checks', label: 'Comandas', icon: ClipboardList },
  { to: '/kanban', label: 'Kanban', icon: KanbanSquare },
]

export function MenuNav() {

  const location = useLocation();

  return (
    <nav className="w-full">
      <ul className="overflow-hidden rounded-xl border border-border/70 bg-transparent">
        {menu.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className={cn(
                'flex w-full items-center gap-3 px-5 py-4',
                'font-semibold uppercase',
                'border border-transparent transition-colors duration-200',
                'hover:text-[#B86A2C]',
                location.pathname.startsWith(item.to) ?
                ['border-[#B86A2C]', 'bg-primary/5', 'text-[#B86A2C]']
              :
                ['text-foreground', 'border-b-border/60']
              )}
            >
              <item.icon className="size-5" />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
