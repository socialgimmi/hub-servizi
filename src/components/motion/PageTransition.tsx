"use client";

import { m, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { motion as tokens } from "@/design/tokens";
import { colors } from "@/design/tokens";

let hasMounted = false;

/**
 * Client-side navigations only: the new page rises in while a sand arc sweeps out
 * from the bottom-right corner (the signature motif). The first load is never animated,
 * so the LCP is not delayed.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [animate] = useState(() => hasMounted);
  useEffect(() => {
    hasMounted = true;
  }, []);

  if (!animate || reduce) return <>{children}</>;

  return (
    <>
      <m.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: tokens.duration.slow, ease: tokens.ease, delay: 0.08 }}
      >
        {children}
      </m.div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
        {[0, 1, 2].map((i) => (
          <m.span
            key={i}
            className="absolute rounded-full"
            style={{
              width: "220vmax",
              height: "220vmax",
              right: "-110vmax",
              bottom: "-110vmax",
              border: `${10 - i * 3}vmin solid ${[colors.sand[300], colors.sand[200], colors.sand[100]][i]}`,
            }}
            initial={{ scale: 0, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 0 }}
            transition={{ duration: 0.7 + i * 0.12, ease: tokens.ease, delay: i * 0.05 }}
          />
        ))}
      </div>
    </>
  );
}
