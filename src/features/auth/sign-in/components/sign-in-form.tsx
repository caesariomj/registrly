"use client";

import { useState, type ComponentProps, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";

import { ExclamationMark, MoveRight } from "lucide-react";
import { z } from "zod";

import { PasswordInput } from "@/components/password-input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";

import { signInSchema } from "../schema";

type SignInFieldErrors = z.core.$ZodFlattenedError<
  z.output<typeof signInSchema>
>["fieldErrors"];

type SignInFormProps = Omit<ComponentProps<"form">, "action" | "children">;

export function SignInForm({ className, ...props }: SignInFormProps) {
  const router = useRouter();
  const [errors, setErrors] = useState<SignInFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const formData = new FormData(event.currentTarget);
    const validated = signInSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validated.success) {
      setErrors(z.flattenError(validated.error).fieldErrors);
      return;
    }

    setErrors({});
    setIsPending(true);

    try {
      const { error } = await authClient.signIn.email(validated.data);

      if (error) {
        if (error.status === 401) {
          setFormError("Invalid email or password.");
        } else if (error.status === 429) {
          setFormError(
            "Too many attempts. Please wait a moment and try again.",
          );
        } else {
          console.error("Unexpected sign-in error:", error);
          setFormError("Something went wrong. Please try again later.");
        }

        setIsPending(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      console.error("Unexpected sign-in error:", err);
      setFormError("Something went wrong. Please try again later.");
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={className} {...props}>
      {formError && (
        <div className="mb-4 md:mb-8">
          <Alert className="bg-background flex flex-row items-start gap-4">
            <div className="bg-primary flex size-7 items-center justify-center p-1">
              <ExclamationMark className="text-foreground size-4 shrink-0" />
            </div>
            <div className="flex flex-col items-start">
              <AlertTitle className="text-foreground">
                Sign in failed.
              </AlertTitle>
              <AlertDescription className="text-foreground/80">
                {formError}
              </AlertDescription>
            </div>
          </Alert>
        </div>
      )}

      <FieldSet>
        <FieldGroup>
          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel
              htmlFor="email"
              className="text-background"
              required={{
                className: "text-primary",
              }}
            >
              01 Email
            </FieldLabel>

            <Input
              id="email"
              name="email"
              type="email"
              placeholder="johndoe@email.com"
              className="border-b-background/50 text-background placeholder:text-background/40 hover:border-b-background aria-invalid:border-b-primary aria-invalid:bg-primary/10 aria-invalid:text-background aria-invalid:hover:border-b-primary aria-invalid:focus-within:text-background bg-transparent"
              required
              aria-invalid={Boolean(errors.email)}
            />

            {errors.email &&
              errors.email.map((message, index) => (
                <FieldError
                  key={index}
                  className="text-primary [&_svg]:fill-primary [&_svg]:text-foreground"
                >
                  {message}
                </FieldError>
              ))}
          </Field>

          <Field data-invalid={Boolean(errors.password)}>
            <FieldLabel
              htmlFor="password"
              className="text-background"
              required={{
                className: "text-primary",
              }}
            >
              02 Password
            </FieldLabel>

            <PasswordInput
              id="password"
              name="password"
              placeholder="••••••••"
              autoComplete="current-password"
              className="border-b-background/50 text-background placeholder:text-background/40 hover:border-b-background aria-invalid:border-b-primary aria-invalid:bg-primary/10 aria-invalid:text-background aria-invalid:hover:border-b-primary aria-invalid:focus-within:text-background bg-transparent"
              toggleClassName="text-background/60 hover:text-background"
              required
              aria-invalid={Boolean(errors.password)}
            />

            {errors.password &&
              errors.password.map((message, index) => (
                <FieldError
                  key={index}
                  className="text-primary [&_svg]:fill-primary [&_svg]:text-foreground"
                >
                  {message}
                </FieldError>
              ))}
          </Field>

          <span
            data-magnetic-button
            data-magnetic-strength="20"
            className="inline-flex"
          >
            <Button
              type="submit"
              size="5xl"
              className="before:bg-background hover:text-foreground w-full cursor-pointer justify-between text-lg font-bold tracking-tight md:text-lg"
              disabled={isPending}
              data-magnetic-content
            >
              {isPending ? (
                <>
                  Signing in...
                  <Spinner className="text-primary-foreground size-5" />
                </>
              ) : (
                <>
                  Sign in
                  <MoveRight className="text-primary-foreground size-5" />
                </>
              )}
            </Button>
          </span>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
