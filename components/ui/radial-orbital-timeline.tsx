"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { ReactNode, useState } from "react";

interface TimelineItem {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
  color?: string;
}

interface RadialOrbitalTimelineProps {
  items: TimelineItem[];
  title?: string;
  subtitle?: string;
}

export function RadialOrbitalTimeline({
  items,
  title = "How It Works",
  subtitle = "Our simple process to find your perfect candidate",
}: RadialOrbitalTimelineProps) {
  const [activeItem, setActiveItem] = useState<number>(0);
  const totalItems = items.length;

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* Desktop: Radial layout */}
          <div className="hidden md:block">
            <div className="relative aspect-square max-w-2xl mx-auto">
              {/* Central content */}
              <motion.div
                key={activeItem}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="text-center p-8 max-w-sm">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {items[activeItem]?.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">
                    {items[activeItem]?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {items[activeItem]?.description}
                  </p>
                </div>
              </motion.div>

              {/* Orbital rings */}
              <div className="absolute inset-8 rounded-full border border-dashed border-muted-foreground/20" />
              <div className="absolute inset-16 rounded-full border border-dashed border-muted-foreground/10" />

              {/* Orbital items */}
              {items.map((item, index) => {
                const angle = (index / totalItems) * 2 * Math.PI - Math.PI / 2;
                const radius = 45; // percentage from center
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);

                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setActiveItem(index)}
                    className={cn(
                      "absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-all duration-300",
                      activeItem === index
                        ? "border-primary bg-primary text-primary-foreground scale-110 shadow-lg"
                        : "border-muted bg-card hover:border-primary/50 hover:scale-105"
                    )}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                    }}
                    whileHover={{ scale: activeItem === index ? 1.1 : 1.15 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-lg font-bold">{index + 1}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Mobile: Vertical timeline */}
          <div className="md:hidden">
            <div className="relative space-y-8 pl-8 before:absolute before:left-3 before:top-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-primary/20">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="absolute -left-8 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                  <div className="rounded-xl border bg-card p-4">
                    <div className="mb-2 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        {item.icon}
                      </div>
                      <h3 className="font-semibold">{item.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Step indicators for desktop */}
          <div className="mt-8 hidden justify-center gap-2 md:flex">
            {items.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveItem(index)}
                className={cn(
                  "h-2 w-2 rounded-full transition-all",
                  activeItem === index
                    ? "w-8 bg-primary"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
