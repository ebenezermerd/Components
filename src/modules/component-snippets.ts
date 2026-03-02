export const uploadDropzoneSnippet = `import { useRef, useState } from "react"
import { FileUp, Upload, X } from "lucide-react"

export function UploadDropzone() {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  return (
    <div
      className="rounded-lg border border-dashed p-10 text-center"
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
      />
      {selectedFile ? <FileUp /> : <Upload />}
      <p>{selectedFile ? selectedFile.name : "Drag it here or click here to upload"}</p>
      {selectedFile && (
        <button onClick={() => setSelectedFile(null)}>
          <X />
        </button>
      )}
    </div>
  )
}`

export const signInCardSnippet = `export function SignInCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" />
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" />
        <Button className="w-full">Continue</Button>
      </CardContent>
    </Card>
  )
}`

export const signUpCardSnippet = `export function SignUpCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create account</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input placeholder="First name" />
        <Input placeholder="Last name" />
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Button className="w-full">Create secure account</Button>
      </CardContent>
    </Card>
  )
}`

export const confirmActionDialogSnippet = `export function ConfirmActionDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete this project?</DialogTitle>
          <DialogDescription>This action cannot be undone.</DialogDescription>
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
  )
}`

export const actionMenuSnippet = `export function ActionMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuItem>Share link</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`

export const accountMenuSnippet = `export function AccountMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="p-0">
          <Avatar>
            <AvatarFallback>OS</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Orion Studio</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`
