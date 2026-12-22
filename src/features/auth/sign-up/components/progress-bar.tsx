import { type ComponentProps } from "react";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

import type { SignUpStep } from "../types";

type ProgressStep = {
  id: SignUpStep;
  label: string;
  progress: number;
  styles: {
    label: string;
    indicator: string;
  };
};

const STEPS: ProgressStep[] = [
  {
    id: 1,
    label: "01 Your Business",
    progress: 22,
    styles: {
      label: "text-primary-foreground bg-primary",
      indicator: "bg-foreground",
    },
  },
  {
    id: 2,
    label: "02 Your Plan",
    progress: 54,
    styles: {
      label: "text-background bg-secondary",
      indicator: "bg-accent",
    },
  },
  {
    id: 3,
    label: "03 Your Detail",
    progress: 88,
    styles: {
      label: "text-foreground bg-background",
      indicator: "bg-foreground",
    },
  },
];

type ProgressBarProps = Omit<ComponentProps<"div">, "children"> & {
  currentStep: SignUpStep;
};

export function ProgressBar({
  className,
  currentStep,
  ...props
}: ProgressBarProps) {
  const currentIndex = currentStep - 1;

  const currentStepConfig = STEPS[currentIndex];

  return (
    <div className={cn("relative py-3", className)} {...props}>
      <ol className="pointer-events-none absolute inset-0 z-10 grid grid-cols-3 items-center">
        {STEPS.map((step) => (
          <li
            key={step.id}
            className={cn(
              "font-utility justify-self-center px-4 text-sm whitespace-nowrap uppercase",
              currentStepConfig.styles.label,
            )}
            aria-current={step.id === currentStep ? "step" : undefined}
          >
            {step.label}
          </li>
        ))}
      </ol>

      <Progress
        value={currentStepConfig.progress}
        aria-label="Sign up progress"
        indicatorClassName={currentStepConfig.styles.indicator}
      />
    </div>
  );
}
