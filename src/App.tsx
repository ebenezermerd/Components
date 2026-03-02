import { Sparkles } from 'lucide-react'

import { ComponentCollectionSection } from '@/components/showcase/component-collection-section'
import { componentCollections } from '@/modules/collections'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      <header className="border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            Shadcn-inspired modular components
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Orion UI Components Library
            </h1>
            <p className="max-w-3xl text-sm text-muted-foreground sm:text-base">
              Organized collections of copy-ready UI modules. Every component includes a live preview and
              toggleable code section so teams can quickly adopt and customize production-ready patterns.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:px-8">
        {componentCollections.map((collection) => (
          <ComponentCollectionSection
            key={collection.title}
            badge={collection.badge}
            title={collection.title}
            description={collection.description}
            items={collection.items}
          />
        ))}
      </main>
    </div>
  )
}

export default App
