"use client";

import { useEffect, useRef, useState } from "react";
import { ResponsiveContainer, type ResponsiveContainerProps } from "recharts";

type Size = { width: number; height: number };

export function ChartResponsiveContainer({
  width: _width,
  height: _height,
  children,
  ...props
}: ResponsiveContainerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const update = () => {
      const { width, height } = host.getBoundingClientRect();
      setSize({ width: Math.floor(width), height: Math.floor(height) });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  const ready = size.width > 0 && size.height > 0;

  return (
    <div ref={hostRef} className="h-full w-full min-h-0 min-w-0">
      {ready ? (
        <ResponsiveContainer
          width={size.width}
          height={size.height}
          minWidth={0}
          minHeight={0}
          {...props}
        >
          {children}
        </ResponsiveContainer>
      ) : null}
    </div>
  );
}
