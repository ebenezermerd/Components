"use client";

import { ComponentPreview } from "@/components/component-preview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Layers, Github, Mail } from "lucide-react";

function SimpleSignIn() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">Sign in</CardTitle>
        <CardDescription>
          Enter your email and password to access your account
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email-simple">Email</Label>
          <Input id="email-simple" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password-simple">Password</Label>
            <a href="#" className="text-xs text-primary hover:underline">
              Forgot password?
            </a>
          </div>
          <Input id="password-simple" type="password" placeholder="Enter your password" />
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="remember" />
          <label htmlFor="remember" className="text-sm text-muted-foreground">
            Remember me
          </label>
        </div>
        <Button className="w-full">Sign In</Button>
      </CardContent>
      <CardFooter>
        <p className="text-center text-sm text-muted-foreground w-full">
          Don&apos;t have an account?{" "}
          <a href="#" className="text-primary font-medium hover:underline">
            Sign up
          </a>
        </p>
      </CardFooter>
    </Card>
  );
}

function SocialSignIn() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
          <Layers className="h-6 w-6 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Sign in to your account to continue</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="w-full">
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </Button>
          <Button variant="outline" className="w-full">
            <Mail className="mr-2 h-4 w-4" />
            Google
          </Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">or continue with</span>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email-social">Email</Label>
          <Input id="email-social" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password-social">Password</Label>
          <Input id="password-social" type="password" placeholder="Enter your password" />
        </div>
        <Button className="w-full">Sign In</Button>
      </CardContent>
    </Card>
  );
}

function SplitSignIn() {
  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-xl border shadow-lg">
      <div className="grid md:grid-cols-2">
        <div className="relative hidden bg-gradient-to-br from-primary via-primary/90 to-primary/70 p-10 md:flex md:flex-col md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                <Layers className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">ComponentsLib</span>
            </div>
          </div>
          <div className="space-y-4">
            <blockquote className="text-lg font-medium text-white/90">
              &ldquo;This library saved our team hundreds of hours. The components are
              beautifully designed and easy to customize.&rdquo;
            </blockquote>
            <div>
              <p className="text-sm font-medium text-white">Sofia Davis</p>
              <p className="text-sm text-white/70">Lead Designer, Acme Inc</p>
            </div>
          </div>
        </div>
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold">Sign in</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter your credentials below
            </p>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email-split">Email</Label>
              <Input id="email-split" type="email" placeholder="m@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password-split">Password</Label>
              <Input id="password-split" type="password" placeholder="Enter your password" />
            </div>
            <Button className="w-full">Sign In</Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">or</span>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <Github className="mr-2 h-4 w-4" />
              Continue with GitHub
            </Button>
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <a href="#" className="text-primary font-medium hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

const simpleSignInCode = `import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

export function SimpleSignIn() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">Sign in</CardTitle>
        <CardDescription>Enter your email and password to access your account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
          </div>
          <Input id="password" type="password" />
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="remember" />
          <label htmlFor="remember" className="text-sm text-muted-foreground">Remember me</label>
        </div>
        <Button className="w-full">Sign In</Button>
      </CardContent>
      <CardFooter>
        <p className="text-center text-sm text-muted-foreground w-full">
          Don't have an account? <a href="#" className="text-primary font-medium hover:underline">Sign up</a>
        </p>
      </CardFooter>
    </Card>
  );
}`;

const socialSignInCode = `import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Github, Mail, Layers } from "lucide-react";

export function SocialSignIn() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
          <Layers className="h-6 w-6 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Sign in to your account to continue</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline"><Github className="mr-2 h-4 w-4" />GitHub</Button>
          <Button variant="outline"><Mail className="mr-2 h-4 w-4" />Google</Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><Separator /></div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">or continue with</span>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
        <Button className="w-full">Sign In</Button>
      </CardContent>
    </Card>
  );
}`;

const splitSignInCode = `import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Layers, Github } from "lucide-react";

export function SplitSignIn() {
  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-xl border shadow-lg">
      <div className="grid md:grid-cols-2">
        <div className="hidden bg-gradient-to-br from-primary via-primary/90 to-primary/70 p-10 md:flex md:flex-col md:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
              <Layers className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white">ComponentsLib</span>
          </div>
          <blockquote className="text-lg font-medium text-white/90">
            "This library saved our team hundreds of hours."
            <footer className="mt-2 text-sm text-white/70">— Sofia Davis, Acme Inc</footer>
          </blockquote>
        </div>
        <div className="p-8 space-y-4">
          <h2 className="text-2xl font-bold">Sign in</h2>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" />
          </div>
          <Button className="w-full">Sign In</Button>
          <Separator />
          <Button variant="outline" className="w-full">
            <Github className="mr-2 h-4 w-4" />Continue with GitHub
          </Button>
        </div>
      </div>
    </div>
  );
}`;

export default function SignInPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sign In</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Authentication sign-in forms with various layouts and social login options.
        </p>
      </div>

      <div className="space-y-8">
        <ComponentPreview
          title="Simple Sign In"
          description="A clean, minimal sign-in card with email, password, and remember me."
          code={simpleSignInCode}
        >
          <SimpleSignIn />
        </ComponentPreview>

        <ComponentPreview
          title="Social Sign In"
          description="Sign-in form with social login buttons and an email/password fallback."
          code={socialSignInCode}
        >
          <SocialSignIn />
        </ComponentPreview>

        <ComponentPreview
          title="Split Screen Sign In"
          description="A two-column layout with branded sidebar and login form."
          code={splitSignInCode}
        >
          <SplitSignIn />
        </ComponentPreview>
      </div>
    </div>
  );
}
