import { useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

type ComponentShowcaseCardProps = {
  title: string
  description: string
  code: string
  className?: string
  children: ReactNode
}

export function ComponentShowcaseCard({
  title,
  description,
  code,
  className,
  children,
}: ComponentShowcaseCardProps) {
  const [copied, setCopied] = useState(false)

  async function copyCode() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader className="flex flex-row items-start justify-between gap-4 border-b bg-muted/20">
        <div>
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={copyCode}>
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied' : 'Copy code'}
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="preview">
          <div className="border-b px-4 py-3">
            <TabsList>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="preview" className="m-0 p-4">
            {children}
          </TabsContent>
          <TabsContent value="code" className="m-0">
            <pre className="overflow-x-auto bg-slate-950 p-4 text-xs text-slate-100">
              <code>{code}</code>
            </pre>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
