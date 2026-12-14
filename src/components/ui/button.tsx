import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Button as ButtonPrimitive } from "@base-ui/react/button";

const buttonVariants = cva(
  "group/button relative isolate overflow-hidden inline-flex shrink-0 items-center justify-center rounded-2xl border-2 border-transparent bg-clip-padding text-base md:text-sm font-medium whitespace-nowrap transition-all duration-300 ease-out outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:-translate-y-[calc(100%+1rem)] before:transition-transform before:duration-300 before:ease-out hover:before:translate-y-0 aria-expanded:before:translate-y-0 active:before:translate-y-0 motion-reduce:transition-none motion-reduce:before:transition-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground before:bg-foreground hover:text-background aria-expanded:text-background active:text-background",
        accent:
          "bg-accent text-accent-foreground before:bg-accent-foreground hover:text-accent aria-expanded:text-accent active:text-accent",
        inverse:
          "bg-foreground text-background before:bg-accent hover:text-accent-foreground aria-expanded:text-accent-foreground active:text-accent-foreground focus-visible:border-background focus-visible:ring-foreground/50",
        outline:
          "border-foreground bg-transparent text-foreground before:bg-foreground hover:text-background aria-expanded:text-background active:text-background dark:bg-transparent",
        "outline-inverse":
          "border-background bg-transparent text-background before:bg-background hover:text-foreground aria-expanded:text-foreground active:text-foreground dark:bg-transparent",
        secondary:
          "bg-secondary text-secondary-foreground before:bg-secondary-foreground hover:text-secondary aria-expanded:text-secondary active:text-secondary",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive before:bg-destructive hover:text-background aria-expanded:text-background active:text-background focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-6 gap-1 px-2.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        lg: "h-9 gap-1.5 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xl: "h-10 gap-1.5 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        "2xl":
          "h-11 gap-1.5 px-4.5 has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
        "3xl":
          "h-12 gap-2 px-5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        "4xl":
          "h-13 gap-2 px-5.5 has-data-[icon=inline-end]:pr-4.5 has-data-[icon=inline-start]:pl-4.5",
        "5xl":
          "h-14 gap-2 px-6 has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        "6xl":
          "h-15 gap-2 px-6.5 has-data-[icon=inline-end]:pr-5.5 has-data-[icon=inline-start]:pl-5.5",
        "7xl":
          "h-16 gap-2.5 px-7 has-data-[icon=inline-end]:pr-6 has-data-[icon=inline-start]:pl-6",
        "8xl":
          "h-17 gap-2.5 px-7.5 has-data-[icon=inline-end]:pr-6.5 has-data-[icon=inline-start]:pl-6.5",
        "9xl":
          "h-18 gap-2.5 px-8 has-data-[icon=inline-end]:pr-7 has-data-[icon=inline-start]:pl-7",
        icon: "size-8",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
