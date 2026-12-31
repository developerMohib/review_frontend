"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, EyeOff, Loader2, ShieldCheck, User, GraduationCap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import AuthShowcase from "@/components/auth/AuthShowcase";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LoginInput, loginSchema } from "@/lib/validators/auth.validation";
import { UserRole } from "@/types";
import { loginUser } from "@/lib/apiServices/authService";
import { Badge } from "../ui/badge";

export default function LoginForm() {
  const [showPass, setShowPass] = useState(false);
  const router = useRouter();
    const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl")
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const fillDemoCredentials = (role: UserRole) => {
    if (role === "student") {
      form.setValue("email", "student@example.com");
      form.setValue("password", "password123");
      toast.info("Student demo credentials filled");
    } else {
      form.setValue("email", "mentor@example.com");
      form.setValue("password", "password123");
      toast.info("Mentor demo credentials filled");
    }
  };
  const { formState: { isSubmitting } } = form;
  const onSubmit = async (data: LoginInput) => {
    try {
      const res = await loginUser(data);
      if (res.success) {
        toast.success(res.message);
        if (callbackUrl) {
          const destination = new URL(callbackUrl, window.location.origin);
          // window.location.origin
          if (destination.origin === window.location.origin) {
            router.push(`${destination.pathname}${destination.search}${destination.hash}`);
            return;
          }
        }
        router.push("/dashboard");
      } else {
        toast.error(res.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Login failed. Hey, Dev - Server error.");
    }
  }

  return (

<main className="grid h-screen lg:grid-cols-2">
  <section className="flex items-center justify-center bg-background px-6 py-8">
    <Card className="w-full max-w-md border-border shadow-sm">
      <CardHeader className="space-y-3">
        <Link href="/" aria-label="CodeRabbit home" className="mb-5 block">
          <Image
            src="/coderabbit-logo.png"
            alt="CodeRabbit"
            width={620}
            height={96}
            priority
            className="h-auto w-48"
          />
        </Link>

        <Badge variant="secondary" className="w-fit gap-2 text-xs">
          <span className="size-2 rounded-full bg-orange-500" />
          PROJECT REVIEW PORTAL
        </Badge>

        <CardTitle className="text-2xl font-bold tracking-tight">
          Welcome back
        </CardTitle>

        <CardDescription className="text-sm leading-relaxed">
          Sign in to submit your work or review the latest projects.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <section className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => fillDemoCredentials("student")}
            className="h-10 border-border text-xs font-semibold transition-colors hover:border-orange-500 hover:bg-orange-500/5 hover:text-orange-600"
          >
            <User className="size-4" />
            Demo Student
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => fillDemoCredentials("mentor")}
            className="h-10 border-border text-xs font-semibold transition-colors hover:border-orange-500 hover:bg-orange-500/5 hover:text-orange-600"
          >
            <GraduationCap className="size-4" />
            Demo Mentor
          </Button>
        </section>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="email">
                    Email address
                  </FieldLabel>

                  <Input
                    {...field}
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={fieldState.invalid}
                    className="h-11 focus-visible:ring-orange-500/20"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="password">
                    Password
                  </FieldLabel>

                  <section className="relative">
                    <Input
                      {...field}
                      id="password"
                      type={showPass ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      aria-invalid={fieldState.invalid}
                      className="h-11 pr-11 focus-visible:ring-orange-500/20"
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowPass((prev) => !prev)}
                      aria-label={showPass ? "Hide password" : "Show password"}
                      aria-pressed={showPass}
                      className="absolute right-0 top-0 h-11 w-10 text-muted-foreground hover:bg-transparent hover:text-foreground"
                    >
                      {showPass ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </Button>
                  </section>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {form.formState.errors.root && (
              <p
                className="text-center text-sm font-medium text-destructive"
                role="alert"
              >
                {form.formState.errors.root.message}
              </p>
            )}

            <Button
              type="submit"
              className="mt-2 h-11 w-full bg-orange-600 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <>
                  Sign in
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex-col gap-4 border-t border-border pt-6">
        <p className="text-center text-sm text-muted-foreground">
          Looking for coaching?{" "}
          <Link
            href="/services"
            className="font-semibold text-orange-700 underline underline-offset-4 transition-colors hover:text-orange-600"
          >
            Browse mentor services
          </Link>
        </p>

        <p className="text-center text-sm text-muted-foreground">
          New to CodeRabbit?{" "}
          <Link
            href="/signup"
            className="font-semibold text-orange-700 underline underline-offset-4 transition-colors hover:text-orange-600"
          >
            Create an account
          </Link>
        </p>

        <section className="flex w-full items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-green-600" />
            Secure project workspace
          </span>

          <span>© 2026 CodeRabbit</span>
        </section>
      </CardFooter>
    </Card>
  </section>

  <AuthShowcase />
</main>

  );
}