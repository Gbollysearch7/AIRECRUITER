"use client";

import { cn } from "@/lib/utils";
import { motion, useAnimationFrame } from "motion/react";
import { useRef, useState, useCallback, useMemo } from "react";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating?: number;
  avatar?: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-6 shadow-sm",
        className
      )}
    >
      {testimonial.rating && (
        <div className="mb-4 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-4 w-4",
                i < testimonial.rating!
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-muted text-muted"
              )}
            />
          ))}
        </div>
      )}
      <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
        &ldquo;{testimonial.content}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
          {testimonial.avatar ? (
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            testimonial.name.charAt(0)
          )}
        </div>
        <div>
          <p className="text-sm font-semibold">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">
            {testimonial.role} at {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}

interface TestimonialsColumnProps {
  testimonials: Testimonial[];
  direction?: "up" | "down";
  speed?: number;
  className?: string;
}

function TestimonialsColumn({
  testimonials,
  direction = "up",
  speed = 20,
  className,
}: TestimonialsColumnProps) {
  const columnRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const contentHeight = useRef(0);

  const updateContentHeight = useCallback(() => {
    if (columnRef.current) {
      contentHeight.current = columnRef.current.scrollHeight / 2;
    }
  }, []);

  useAnimationFrame((_, delta) => {
    updateContentHeight();
    const pixelsPerSecond = speed;
    const movement = (pixelsPerSecond * delta) / 1000;

    setOffset((prev) => {
      const newOffset = direction === "up" ? prev + movement : prev - movement;

      if (contentHeight.current > 0) {
        if (direction === "up" && newOffset >= contentHeight.current) {
          return 0;
        }
        if (direction === "down" && newOffset <= -contentHeight.current) {
          return 0;
        }
      }

      return newOffset;
    });
  });

  const displayTestimonials = useMemo(
    () => [...testimonials, ...testimonials],
    [testimonials]
  );

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        ref={columnRef}
        style={{
          y: direction === "up" ? -offset : offset,
        }}
        className="flex flex-col gap-4"
      >
        {displayTestimonials.map((testimonial, index) => (
          <TestimonialCard key={index} testimonial={testimonial} />
        ))}
      </motion.div>
    </div>
  );
}

interface TestimonialsColumnsProps {
  testimonials: Testimonial[];
  columns?: number;
  title?: string;
  subtitle?: string;
}

export function TestimonialsColumns({
  testimonials,
  columns = 3,
  title = "What Our Clients Say",
  subtitle = "Hear from companies that transformed their hiring process",
}: TestimonialsColumnsProps) {
  const columnTestimonials = useMemo(() => {
    const result: Testimonial[][] = Array.from({ length: columns }, () => []);
    testimonials.forEach((testimonial, index) => {
      result[index % columns].push(testimonial);
    });
    return result;
  }, [testimonials, columns]);

  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
        </div>
        <div className="relative h-[600px]">
          <div className="absolute inset-0 grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
            {columnTestimonials.map((colTestimonials, index) => (
              <TestimonialsColumn
                key={index}
                testimonials={colTestimonials}
                direction={index % 2 === 0 ? "up" : "down"}
                speed={15 + index * 3}
              />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
        </div>
      </div>
    </section>
  );
}
