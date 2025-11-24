"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { ReactNode, useId, useRef } from "react";

interface GridPatternProps {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  squares?: [number, number][];
  className?: string;
  offset?: { x: number; y: number };
}

function GridPattern({
  width = 60,
  height = 60,
  x = 0,
  y = 0,
  squares = [[1, 1]],
  offset,
  className,
}: GridPatternProps) {
  const id = useId();
  const patternX = offset?.x ?? x;
  const patternY = offset?.y ?? y;

  return (
    <svg
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-gray-400/30 stroke-gray-400/30",
        className
      )}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={patternX}
          y={patternY}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray="0"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <svg x={patternX} y={patternY} className="overflow-visible">
        {squares?.map(([squareX, squareY]) => (
          <rect
            key={`${squareX}-${squareY}`}
            width={width - 1}
            height={height - 1}
            x={squareX * width + 1}
            y={squareY * height + 1}
            strokeWidth={0}
          />
        ))}
      </svg>
    </svg>
  );
}

interface FeatureCardProps {
  step: string;
  title: string;
  description: string;
  icon: ReactNode;
}

const useGridOffset = (containerRef: React.RefObject<HTMLDivElement | null>) => {
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const updateOffset = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setOffset({
          x: -rect.left,
          y: -rect.top,
        });
      }
    };

    updateOffset();
    window.addEventListener("scroll", updateOffset);
    window.addEventListener("resize", updateOffset);

    return () => {
      window.removeEventListener("scroll", updateOffset);
      window.removeEventListener("resize", updateOffset);
    };
  }, [containerRef]);

  return offset;
};

import * as React from "react";

function FeatureCard({ step, title, description, icon }: FeatureCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const offset = useGridOffset(containerRef);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="relative flex h-full flex-col overflow-hidden rounded-xl border bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 p-6"
    >
      <GridPattern
        width={50}
        height={50}
        offset={offset}
        className="absolute inset-0 opacity-50"
        squares={[
          [1, 1],
          [2, 3],
          [3, 1],
          [4, 4],
          [5, 2],
        ]}
      />
      <div className="relative z-10">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {step}
        </span>
        <h3 className="mb-2 text-xl font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  );
}

interface Feature {
  step: string;
  title: string;
  description: string;
  icon: ReactNode;
}

interface FeaturesSectionProps {
  features: Feature[];
  title?: string;
  subtitle?: string;
}

export function FeaturesSectionWithCardGradient({
  features,
  title = "Why Choose Us",
  subtitle = "Discover the features that make us stand out",
}: FeaturesSectionProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              step={feature.step}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
