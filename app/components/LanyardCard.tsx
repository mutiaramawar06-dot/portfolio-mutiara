"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type PanInfo,
} from "framer-motion";

// A photo card that hangs from a visible lanyard string. It drops in slowly,
// settles into a gentle idle sway, and can be grabbed and dragged in any
// direction — the string always stays drawn from the fixed anchor to the
// card, stretching as it's pulled, then snaps back when released.
export function LanyardCard({
  src,
  alt,
  width = 220,
  height = 290,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}) {
  const [hasDropped, setHasDropped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // How far below the anchor the card rests by default (length of string).
  const restY = 28;

  // Vertical drop-in position: starts off-screen above, animates down to 0.
  const dropY = useMotionValue(-320);
  const dropSpringY = useSpring(dropY, { stiffness: 45, damping: 9, mass: 1.4 });

  // Live drag offset, read every frame via onDrag. dragSnapToOrigin on the
  // motion.div makes Framer animate the element back to (0,0) on release;
  // we mirror that with a spring on our own values so the string matches.
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springDragX = useSpring(dragX, { stiffness: 280, damping: 16, mass: 0.6 });
  const springDragY = useSpring(dragY, { stiffness: 280, damping: 16, mass: 0.6 });

  // Card's total live vertical offset = drop position + drag position.
  const totalY = useTransform([dropSpringY, springDragY], (latest) => {
    const [d, s] = latest as number[];
    return d + s;
  });

  // String's lower end-point always tracks the card's live offset.
  const stringX2 = useTransform(springDragX, (v) => 40 + v);
  const stringY2 = useTransform(totalY, (v) => restY + v);

  const cardRotate = useTransform(springDragX, (v) => Math.max(-18, Math.min(18, v * 0.12)));

  useEffect(() => {
    dropY.set(0);
    const t = setTimeout(() => setHasDropped(true), 1600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleDrag(_event: unknown, info: PanInfo) {
    dragX.set(info.offset.x);
    dragY.set(info.offset.y);
  }

  function handleDragEnd() {
    setIsDragging(false);
    dragX.set(0);
    dragY.set(0);
  }

  return (
    <div className="relative flex flex-col items-center" style={{ width: Math.max(width, 80) }}>
      {/* Anchor point + clip at the top, fixed (does not move) */}
      <div className="relative z-20 flex flex-col items-center">
        <div className="h-3.5 w-3.5 rounded-full border-2 border-zinc-600 bg-zinc-800" />
        <div className="h-6 w-2.5 -mt-0.5 rounded-b-sm bg-zinc-900 border-x-2 border-b-2 border-zinc-600" />
      </div>

      {/* String layer: one big SVG overlay so the line is never clipped,
          drawn from the fixed anchor (40,0) to the card's live position. */}
      <svg
        className="absolute left-1/2 top-3 -translate-x-1/2 pointer-events-none z-10"
        width="200"
        height="420"
        viewBox="-60 -340 200 420"
        style={{ overflow: "visible" }}
      >
        <motion.line x1="40" y1="0" x2={stringX2} y2={stringY2} stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round" />
        {/* subtle lighter core so the thick black string still reads as a string, not a bar */}
        <motion.line x1="40" y1="0" x2={stringX2} y2={stringY2} stroke="#27272a" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Small ring connector at the card's live position */}
      <motion.div
        className="absolute left-1/2 top-3 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-zinc-600 bg-zinc-900"
        style={{ x: springDragX, y: totalY }}
      />

      {/* Draggable card. dragSnapToOrigin makes Framer's own internal drag
          transform spring back to (0,0) on release — we don't fight it with
          our own x/y style, we only READ the live offset via onDrag (above)
          to draw the string. The card's vertical drop-in still applies via y. */}
      <motion.div
        className="cursor-grab active:cursor-grabbing"
        style={{
          marginTop: restY + 4,
          transformOrigin: "top center",
          y: dropSpringY,
          rotate: cardRotate,
        }}
        drag
        dragSnapToOrigin
        dragElastic={0.6}
        dragConstraints={{ top: -50, bottom: 80, left: -90, right: 90 }}
        onDragStart={() => setIsDragging(true)}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        animate={
          hasDropped && !isDragging
            ? { rotate: [0, -8, 5, -3, 1.5, -1.5, 1.5, -1.5] }
            : undefined
        }
        transition={
          hasDropped
            ? {
                rotate: {
                  duration: 7,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "loop",
                },
              }
            : undefined
        }
      >
        <div
          className="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-2xl"
          style={{ width, height }}
        >
          <Image src={src} alt={alt} fill className="object-cover grayscale" priority draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute top-2 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-black/60 border border-white/10" />
        </div>
      </motion.div>
    </div>
  );
}
