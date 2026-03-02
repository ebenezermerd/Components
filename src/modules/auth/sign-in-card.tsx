import { Github, Mail } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function SignInCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl">Sign in</CardTitle>
        <CardDescription>Access your workspace and component collections.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="sign-in-email">Email</Label>
          <Input id="sign-in-email" type="email" placeholder="you@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="sign-in-password">Password</Label>
          <Input id="sign-in-password" type="password" placeholder="••••••••" />
        </div>
        <Button className="w-full">Continue</Button>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button variant="outline" className="w-full">
          <Github className="h-4 w-4" />
          Continue with GitHub
        </Button>
        <Button variant="ghost" className="w-full">
          <Mail className="h-4 w-4" />
          Continue with Email link
        </Button>
      </CardFooter>
    </Card>
  )
}
