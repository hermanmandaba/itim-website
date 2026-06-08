"use client";
import { useScrollAnimation } from "@/lib/useScrollAnimation";
import { ReactNode, CSSProperties } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "right" | "fade";
  className?: string;
  style?: CSSProperties;
};

export default function Reveal({ children, delay = 0, direction = "up", className = "", style }: Props) {
  const { ref, visible } = useScrollAnimation();
  const init =
    direction === "up" ? "translateY(32px)"
    : direction === "right" ? "translateX(-24px)"
    : "none";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0,0)" : init,
        transition: `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
