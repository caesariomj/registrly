"use client";

import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const INTERACTIVE_SELECTOR = "a, button, [data-cursor-hover]";

function getInteractiveTarget(target: EventTarget | null): Element | null {
  if (!(target instanceof Element)) return null;

  return target.closest(INTERACTIVE_SELECTOR);
}

export function MouseFollower() {
  const followerRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const follower = followerRef.current;
      const circle = circleRef.current;

      if (!follower || !circle) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(follower, {
          xPercent: -50,
          yPercent: -50,
        });

        const moveX = gsap.quickTo(follower, "x", {
          duration: 0.3,
          ease: "power3.out",
        });

        const moveY = gsap.quickTo(follower, "y", {
          duration: 0.3,
          ease: "power3.out",
        });

        const scaleX = gsap.quickTo(circle, "scaleX", {
          duration: 0.3,
          ease: "power3.out",
        });

        const scaleY = gsap.quickTo(circle, "scaleY", {
          duration: 0.3,
          ease: "power3.out",
        });

        const setScale = (scale: number) => {
          scaleX(scale);
          scaleY(scale);
        };

        let isPositioned = false;

        const handlePointerMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;

          // Jump to the cursor on the first move so the dot doesn't fly in from 0,0.
          if (!isPositioned) {
            isPositioned = true;
            gsap.set(follower, { x: event.clientX, y: event.clientY });
            return;
          }

          moveX(event.clientX);
          moveY(event.clientY);
        };

        const handlePointerOver = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;

          const current = getInteractiveTarget(event.target);
          const previous = getInteractiveTarget(event.relatedTarget);

          if (current && current !== previous) {
            setScale(3);
          }
        };

        const handlePointerOut = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;

          const current = getInteractiveTarget(event.target);
          const next = getInteractiveTarget(event.relatedTarget);

          if (current && current !== next) {
            setScale(1);
          }
        };

        document.addEventListener("pointermove", handlePointerMove);
        document.addEventListener("pointerover", handlePointerOver);
        document.addEventListener("pointerout", handlePointerOut);

        return () => {
          document.removeEventListener("pointermove", handlePointerMove);
          document.removeEventListener("pointerover", handlePointerOver);
          document.removeEventListener("pointerout", handlePointerOut);
        };
      });
    },
    { scope: followerRef, dependencies: [] },
  );

  return (
    <div
      ref={followerRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-9999 mix-blend-difference pointer-coarse:hidden motion-reduce:hidden"
    >
      <div ref={circleRef} className="size-5 rounded-full bg-white" />
    </div>
  );
}
