import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ReceiptProps = ComponentProps<"div"> & {
  children: ReactNode;
  backgroundColor?: string;
  slotColor?: string;
};

export function Receipt({
  backgroundColor,
  children,
  className,
  slotColor = "bg-foreground",
  ...props
}: ReceiptProps) {
  return (
    <div
      className={cn(
        "relative bg-white p-4 shadow md:p-8",
        className,
        backgroundColor,
      )}
      {...props}
    >
      <div
        className={cn("absolute inset-x-0 bottom-full h-4 w-full", slotColor)}
      ></div>

      {children}

      <div
        className={cn(
          "receipt-zigzag-border absolute inset-x-0 top-full h-4 bg-white",
          backgroundColor,
        )}
      />
    </div>
  );
}
