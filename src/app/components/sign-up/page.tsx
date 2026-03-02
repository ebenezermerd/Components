"use client";

import { ComponentPreview } from "@/components/component-preview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Layers, Github, Mail, ArrowRight, ArrowLeft, Check } from "lucide-react";
import { useState } from "react";

function SimpleSignUp() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
        <CardDescription>
          Enter your details below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="first-name">First name</Label>
            <Input id="first-name" placeholder="John" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last-name">Last name</Label>
            <Input id="last-name" placeholder="Doe" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email-signup">Email</Label>
          <Input id="email-signup" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password-signup">Password</Label>
          <Input id="password-signup" type="password" placeholder="Create a password" />
          <p className="text-xs text-muted-foreground">Must be at least 8 characters</p>
        </div>
        <div className="flex items-start space-x-2">
          <Checkbox id="terms" className="mt-0.5" />
          <label htmlFor="terms" className="text-sm text-muted-foreground leading-tight">
            I agree to the{" "}
            <a href="#" className="text-primary hover:underline">Terms of Service</a>
            {" "}and{" "}
            <a href="#" className="text-primary hover:underline">Privacy Policy</a>
          </label>
        </div>
        <Button className="w-full">Create Account</Button>
      </CardContent>
      <CardFooter>
        <p className="text-center text-sm text-muted-foreground w-full">
          Already have an account?{" "}
          <a href="#" className="text-primary font-medium hover:underline">Sign in</a>
        </p>
      </CardFooter>
    </Card>
  );
}

function MultiStepSignUp() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <div className="mb-4 flex items-center justify-between">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                  s < step
                    ? "bg-primary text-primary-foreground"
                    : s === step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s < step ? <Check className="h-4 w-4" /> : s}
              </div>
              {s < totalSteps && (
                <div
                  className={`mx-2 h-0.5 w-12 transition-colors ${
                    s < step ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <CardTitle>
          {step === 1 ? "Personal Info" : step === 2 ? "Account Details" : "Preferences"}
        </CardTitle>
        <CardDescription>
          Step {step} of {totalSteps}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {step === 1 && (
          <>
            <div className="space-y-2">
              <Label htmlFor="ms-name">Full Name</Label>
              <Input id="ms-name" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ms-email">Email</Label>
              <Input id="ms-email" type="email" placeholder="m@example.com" />
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div className="space-y-2">
              <Label htmlFor="ms-username">Username</Label>
              <Input id="ms-username" placeholder="@johndoe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ms-password">Password</Label>
              <Input id="ms-password" type="password" placeholder="Create a password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ms-confirm">Confirm Password</Label>
              <Input id="ms-confirm" type="password" placeholder="Confirm your password" />
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <div className="space-y-3">
              {["Product updates", "Security alerts", "Marketing emails"].map((pref) => (
                <div key={pref} className="flex items-center space-x-3 rounded-lg border p-3">
                  <Checkbox id={pref} />
                  <Label htmlFor={pref} className="flex-1 cursor-pointer font-normal">
                    {pref}
                  </Label>
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={() => setStep(Math.min(totalSteps + 1, step + 1))}>
          {step === totalSteps ? "Create Account" : "Continue"}
          {step < totalSteps && <ArrowRight className="ml-2 h-4 w-4" />}
        </Button>
      </CardFooter>
    </Card>
  );
}

function SocialSignUp() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70">
          <Layers className="h-6 w-6 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl">Get Started</CardTitle>
        <CardDescription>Create your free account today</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button variant="outline" className="w-full">
          <Github className="mr-2 h-4 w-4" />
          Sign up with GitHub
        </Button>
        <Button variant="outline" className="w-full">
          <Mail className="mr-2 h-4 w-4" />
          Sign up with Google
        </Button>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">or</span>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email-social-signup">Email</Label>
          <Input id="email-social-signup" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password-social-signup">Password</Label>
          <Input id="password-social-signup" type="password" placeholder="Create a password" />
        </div>
        <Button className="w-full">
          Create Account
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          By continuing, you agree to our{" "}
          <a href="#" className="text-primary hover:underline">Terms</a> and{" "}
          <a href="#" className="text-primary hover:underline">Privacy Policy</a>
        </p>
      </CardContent>
    </Card>
  );
}

const simpleSignUpCode = `import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

export function SimpleSignUp() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
        <CardDescription>Enter your details below to create your account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="first-name">First name</Label>
            <Input id="first-name" placeholder="John" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last-name">Last name</Label>
            <Input id="last-name" placeholder="Doe" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
          <p className="text-xs text-muted-foreground">Must be at least 8 characters</p>
        </div>
        <div className="flex items-start space-x-2">
          <Checkbox id="terms" />
          <label htmlFor="terms" className="text-sm text-muted-foreground">
            I agree to the Terms of Service and Privacy Policy
          </label>
        </div>
        <Button className="w-full">Create Account</Button>
      </CardContent>
      <CardFooter>
        <p className="text-center text-sm text-muted-foreground w-full">
          Already have an account? <a href="#" className="text-primary hover:underline">Sign in</a>
        </p>
      </CardFooter>
    </Card>
  );
}`;

const multiStepCode = `import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";

export function MultiStepSignUp() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <div className="mb-4 flex items-center justify-between">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={\`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium \${
                s <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }\`}>
                {s < step ? <Check className="h-4 w-4" /> : s}
              </div>
              {s < totalSteps && (
                <div className={\`mx-2 h-0.5 w-12 \${s < step ? "bg-primary" : "bg-muted"}\`} />
              )}
            </div>
          ))}
        </div>
        <CardTitle>{step === 1 ? "Personal Info" : step === 2 ? "Account" : "Preferences"}</CardTitle>
        <CardDescription>Step {step} of {totalSteps}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Step content here */}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>
          <ArrowLeft className="mr-2 h-4 w-4" />Back
        </Button>
        <Button onClick={() => setStep(Math.min(totalSteps + 1, step + 1))}>
          {step === totalSteps ? "Create Account" : "Continue"}
          {step < totalSteps && <ArrowRight className="ml-2 h-4 w-4" />}
        </Button>
      </CardFooter>
    </Card>
  );
}`;

const socialSignUpCode = `import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Layers, Github, Mail, ArrowRight } from "lucide-react";

export function SocialSignUp() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70">
          <Layers className="h-6 w-6 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl">Get Started</CardTitle>
        <CardDescription>Create your free account today</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button variant="outline" className="w-full">
          <Github className="mr-2 h-4 w-4" />Sign up with GitHub
        </Button>
        <Button variant="outline" className="w-full">
          <Mail className="mr-2 h-4 w-4" />Sign up with Google
        </Button>
        <div className="relative">
          <Separator />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">or</span>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
        <Button className="w-full">
          Create Account <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}`;

export default function SignUpPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sign Up</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Registration forms with simple, multi-step, and social signup variants.
        </p>
      </div>

      <div className="space-y-8">
        <ComponentPreview
          title="Simple Sign Up"
          description="A clean registration form with name fields, email, password, and terms checkbox."
          code={simpleSignUpCode}
        >
          <SimpleSignUp />
        </ComponentPreview>

        <ComponentPreview
          title="Multi-Step Sign Up"
          description="A guided registration flow with step indicators and progressive form fields."
          code={multiStepCode}
        >
          <MultiStepSignUp />
        </ComponentPreview>

        <ComponentPreview
          title="Social Sign Up"
          description="Registration with social login options and a branded header."
          code={socialSignUpCode}
        >
          <SocialSignUp />
        </ComponentPreview>
      </div>
    </div>
  );
}
