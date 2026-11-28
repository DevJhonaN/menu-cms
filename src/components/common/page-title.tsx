import type { ReactNode } from "react"

type PageTitleProps = {
  title: string
  children?: ReactNode
}

export function PageTitle({ title, children }: PageTitleProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-2xl font-semibold uppercase">{title}</h2>
      <div className="flex flex-wrap items-center gap-2">
        {children}
      </div>
    </div>
  )
}
