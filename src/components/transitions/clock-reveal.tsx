"use client";

import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { useRevealBaseDelay } from "./page-transition-context";
import { REDUCED_MOTION_QUERY } from "./reduced-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ClockRevealProps = {
  time: string;
  duration: number;
  delay?: number;
  revealOnScroll?: boolean;
  className?: string;
};

function parseTime(value: string) {
  const [hours = "0", minutes = "0"] = value.split(":");

  return {
    hours: Number(hours) || 0,
    minutes: Number(minutes) || 0,
  };
}

function formatTime(hours: number, minutes: number) {
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function ClockReveal({
  time,
  duration,
  delay = 0,
  revealOnScroll = false,
  className,
}: ClockRevealProps) {
  const element = useRef<HTMLTimeElement>(null);

  const { hours, minutes: targetMinutes } = parseTime(time);

  const baseDelay = useRevealBaseDelay();

  const animationDelay = revealOnScroll ? delay : baseDelay + delay;

  useGSAP(
    () => {
      const timeElement = element.current;

      if (!timeElement) return;

      const mm = gsap.matchMedia();

      mm.add(REDUCED_MOTION_QUERY, () => {
        timeElement.textContent = formatTime(hours, targetMinutes);
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = {
          hours: 0,
          minutes: 0,
        };

        gsap.to(counter, {
          hours,
          minutes: targetMinutes,
          duration,
          delay: animationDelay,
          ease: "power3.inOut",
          onUpdate: () => {
            timeElement.textContent = formatTime(
              Math.round(counter.hours),
              Math.round(counter.minutes),
            );
          },
          scrollTrigger: revealOnScroll
            ? {
                trigger: timeElement,
                start: "top 85%",
                once: true,
              }
            : undefined,
        });
      });

      return () => mm.revert();
    },
    {
      dependencies: [
        animationDelay,
        duration,
        hours,
        revealOnScroll,
        targetMinutes,
      ],
      revertOnUpdate: true,
    },
  );

  const dateTime = formatTime(hours, targetMinutes);

  return (
    <time ref={element} dateTime={dateTime} className={className}>
      {formatTime(0, 0)}
    </time>
  );
}
