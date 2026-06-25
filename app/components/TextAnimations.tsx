"use client";

import { motion } from "framer-motion";

// Splits text into characters and animates each one in with a stagger,
// reactbits "SplitText" style. Use for hero headings.
export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.04,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const letters = Array.from(text);

  return (
    <span className={className} aria-label={text}>
      {letters.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            delay: delay + i * stagger,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          style={{ display: "inline-block" }}
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

// Classic typewriter effect — types out text then leaves a blinking caret.
export function TypeWriter({
  text,
  className = "",
  delay = 0,
  speed = 0.045,
}: {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}) {
  const letters = Array.from(text);

  return (
    <span className={className}>
      <span aria-label={text}>
        {letters.map((char, i) =>
          char === "\n" ? (
            <br key={`br-${i}`} aria-hidden="true" />
          ) : (
            <motion.span
              key={`${char}-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.01, delay: delay + i * speed }}
              aria-hidden="true"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          )
        )}
      </span>
      <motion.span
        className="inline-block w-[2px] h-[1em] bg-teal-400 ml-1 align-middle"
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
        aria-hidden="true"
      />
    </span>
  );
}
