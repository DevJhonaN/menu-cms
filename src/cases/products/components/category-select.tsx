import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useCategories } from "@/cases/categories/hooks/use-category"

type CategorySelectProps = {
  value: string
  onChange: (value: string) => void
  emptyLabel: string
  onlyActive?: boolean
}

// Select de categorias alimentado pela API
export function CategorySelect({
  value,
  onChange,
  emptyLabel,
  onlyActive
}: CategorySelectProps) {
  const { data: categories = [] } = useCategories();

  const filtered = onlyActive
    ? categories.filter((category) => category.active || category.id === value)
    : categories;

  const items = [
    { value: '', label: emptyLabel },
    ...filtered.map((category) => ({ value: category.id, label: category.name }))
  ];

  return (
    <Select
      items={items}
      value={value}
      onValueChange={(newValue) => onChange(newValue ?? '')}
    >
      <SelectTrigger className="w-full min-w-52">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
