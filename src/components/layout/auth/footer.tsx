import { type ComponentProps } from "react";
import Link from "next/link";

import { appName, footerLinks } from "@/lib/app";
import { cn } from "@/lib/utils";

const LINK_CLASS =
  "link-slide text-sm font-medium tracking-tight hover:text-accent-foreground focus-visible:text-accent-foreground";

type FooterProps = Omit<ComponentProps<"footer">, "children"> & {
  textColor?: string;
  zigzagColor?: string;
};

export function AuthFooter({
  className,
  textColor = "text-foreground",
  zigzagColor = "bg-primary",
  ...props
}: FooterProps) {
  return (
    <footer className={cn("relative", className)} {...props}>
      <div
        className={cn(
          "zigzag-border absolute inset-x-0 top-0 h-6",
          zigzagColor,
        )}
      />

      <div className="flex flex-col items-center justify-between gap-4 px-5 py-12 md:flex-row md:gap-8 md:px-32 md:py-16">
        <p className={cn("text-sm font-medium tracking-tight", textColor)}>
          {`© ${new Date().getFullYear()} ${appName}`}
        </p>

        <nav aria-label="Legal">
          <ul className="flex flex-row gap-4">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={cn(LINK_CLASS, textColor)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
