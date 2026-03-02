import { AlertTriangle } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export function ConfirmActionDialog() {
  return (
    <div className="flex min-h-[260px] items-center justify-center rounded-lg border bg-muted/20 p-4">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            Delete project
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete “Marketing Site”?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. The project, settings, and deployed versions will be permanently removed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="destructive">Yes, delete project</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
