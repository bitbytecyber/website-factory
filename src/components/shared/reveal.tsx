"use client";

import type { ReactNode } from "react";
import { m, LazyMotion, domAnimation, MotionConfig } from "motion/react";
import { motionTokens } from "@/config/motion";

/**
 * Lightweight scroll reveal (Motion). Visitors without JavaScript still see the
 * content: the root layout ships a <noscript> rule that neutralises
 * [data-reveal]. Visitors who prefer reduced motion get no movement
 * (MotionConfig reducedMotion="user").
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          data-reveal=""
          className={className}
          initial={{ opacity: 0, y: motionTokens.reveal.distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: motionTokens.duration.slow, ease: motionTokens.ease.outQuart, delay }}
        >
          {children}
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
