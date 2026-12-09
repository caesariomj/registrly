"use client";

import { useRef, useState } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { REDUCED_MOTION_QUERY } from "./reduced-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ClockRevealProps = {
  time: string;
  duration: number;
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

export function ClockReveal({
  time,
  duration,
  revealOnScroll = true,
  className,
}: ClockRevealProps) {
  const element = useRef<HTMLTimeElement>(null);

  const [animatedHours, setAnimatedHours] = useState(0);
  const [minutes, setMinutes] = useState(0);

  const { hours, minutes: targetMinutes } = parseTime(time);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(REDUCED_MOTION_QUERY, () => {
        setAnimatedHours(hours);
        setMinutes(targetMinutes);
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
          ease: "power3.inOut",
          onUpdate: () => {
            setAnimatedHours(Math.round(counter.hours));
            setMinutes(Math.round(counter.minutes));
          },
          scrollTrigger: revealOnScroll
            ? {
                trigger: element.current,
                start: "top 85%",
                once: true,
              }
            : undefined,
        });
      });

      return () => mm.revert();
    },
    {
      dependencies: [hours, targetMinutes, duration, revealOnScroll],
      revertOnUpdate: true,
    },
  );

  const dateTime = `${String(hours).padStart(2, "0")}:${String(targetMinutes).padStart(2, "0")}`;

  return (
    <time ref={element} dateTime={dateTime} className={className}>
      {`${String(animatedHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`}
    </time>
  );
}
