import type { ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { ComponentShowcaseCard } from '@/components/showcase/component-showcase-card'

type ComponentCollectionItem = {
  title: string
  description: string
  code: string
  preview: ReactNode
}

type ComponentCollectionSectionProps = {
  badge?: string
  title: string
  description: string
  items: ComponentCollectionItem[]
}

export function ComponentCollectionSection({
  badge,
  title,
  description,
  items,
}: ComponentCollectionSectionProps) {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        {badge ? <Badge variant="secondary">{badge}</Badge> : null}
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        {items.map((item) => (
          <ComponentShowcaseCard
            key={item.title}
            title={item.title}
            description={item.description}
            code={item.code}
          >
            {item.preview}
          </ComponentShowcaseCard>
        ))}
      </div>
    </section>
  )
}
