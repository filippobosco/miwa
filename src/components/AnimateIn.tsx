"use client";

import { motion } from "framer-motion";

type Direction = "up" | "left" | "right";

interface AnimateInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
}

const initialMap: Record<Direction, object> = {
  up: { opacity: 0, y: 24 },
  left: { opacity: 0, x: -24 },
  right: { opacity: 0, x: 24 },
};

export default function AnimateIn({
  children,
  delay = 0,
  direction = "up",
  className,
}: AnimateInProps) {
  return (
    <motion.div
      initial={initialMap[direction]}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay }}
      viewport={{ once: true, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
