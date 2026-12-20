"use client";

import { useState, type ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { Input } from "./ui/input";

type PasswordInputProps = Omit<ComponentProps<typeof Input>, "type"> & {
  id: string;
  name: string;
  containerClassName?: string;
  toggleClassName?: string;
};

export function PasswordInput({
  className,
  id,
  name,
  containerClassName,
  toggleClassName,
  disabled = false,
  ...props
}: PasswordInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <div className={cn("relative", containerClassName)}>
      <Input
        id={id}
        name={name}
        type={isPasswordVisible ? "text" : "password"}
        className={cn("pr-14", className)}
        disabled={disabled}
        {...props}
      />

      <button
        className={cn(
          "font-utility text-muted-foreground hover:text-foreground focus-visible:outline-primary absolute top-1/2 right-1 -translate-y-1/2 cursor-pointer rounded-sm px-2 py-1 text-xs font-medium whitespace-nowrap uppercase underline underline-offset-2 transition-colors select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          toggleClassName,
        )}
        type="button"
        aria-label={isPasswordVisible ? "Hide password" : "Show password"}
        aria-controls={id}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => setIsPasswordVisible((visible) => !visible)}
        disabled={disabled}
      >
        {isPasswordVisible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
