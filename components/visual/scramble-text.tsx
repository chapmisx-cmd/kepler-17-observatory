"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ScrambleTextProps {
  text: string;
  className?: string;
  scrambleSpeed?: number;
  maxIterations?: number;
  triggerOnHover?: boolean;
}

const GLYPHS = "0123456789ABCDEFΣΩαβγδεζηθλμνξπρστυφχψω∆∇∡∢∤";

export function ScrambleText({
  text,
  className,
  scrambleSpeed = 25,
  maxIterations = 12,
  triggerOnHover = true,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const startScramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " " || char === "." || char === "," || char === ":") return char;
            if (index < (iteration / maxIterations) * text.length) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration++;
      if (iteration > maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        setIsScrambling(false);
      }
    }, scrambleSpeed);
  };

  useEffect(() => {
    startScramble();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      onMouseEnter={() => triggerOnHover && startScramble()}
      className={cn("inline-block font-mono tracking-tight cursor-default select-none", className)}
    >
      {displayText}
    </span>
  );
}
