"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
  type MotionStyle,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** The items are repeated so the row can loop in both directions without a gap. */
const COPIES = 5;

/**
 * Position is counted in slides. It always settles inside the middle copy, so
 * there are spare slides on either side to move or drag into.
 */
export function useCarousel(count: number) {
  const first = count * 2;
  const [index, setIndex] = useState(first);
  const target = useRef(first);
  const position = useMotionValue(first);
  const reducedMotion = usePrefersReducedMotion();

  const moveBy = (delta: number) => {
    let next = target.current + delta;
    let shift = 0;
    while (next + shift >= first + count) shift -= count;
    while (next + shift < first) shift += count;
    next += shift;
    if (shift) position.jump(position.get() + shift);
    target.current = next;
    setIndex(next);
    animate(position, next, { duration: reducedMotion ? 0 : 1.15, ease: easeOut });
  };

  return {
    index,
    active: index - first,
    position,
    target,
    moveBy,
    goTo: (item: number) => moveBy(first + item - target.current),
  };
}

export type CarouselState = ReturnType<typeof useCarousel>;

/**
 * Advances the carousel after `delay` ms on each slide. It waits while the
 * pointer or focus is inside `area`, while the area is off screen or `hold` is
 * set, and never starts by itself for visitors who prefer reduced motion.
 */
export function useAutoplay(
  area: RefObject<HTMLElement | null>,
  carousel: CarouselState,
  { delay = 6500, hold = false } = {},
) {
  const reducedMotion = usePrefersReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const enabled = choice ?? !reducedMotion;
  const running = enabled && visible && !engaged && !hold;
  const { index, moveBy } = carousel;
  const advance = useRef(moveBy);

  useEffect(() => {
    advance.current = moveBy;
  });

  useEffect(() => {
    const element = area.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [area]);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => advance.current(1), delay);
    return () => clearTimeout(timer);
  }, [running, index, delay]);

  return {
    delay,
    enabled,
    running,
    toggle: () => setChoice(!enabled),
    /** Spread on the element that pauses the slides while it is being used. */
    pauseProps: {
      onPointerEnter: (event: React.PointerEvent) => {
        if (event.pointerType === "mouse") setEngaged(true);
      },
      onPointerLeave: () => setEngaged(false),
      onFocus: (event: React.FocusEvent) => {
        if (event.target.matches(":focus-visible")) setEngaged(true);
      },
      onBlur: () => setEngaged(false),
    },
  };
}

export type AutoplayState = ReturnType<typeof useAutoplay>;

interface CarouselProps<T> {
  carousel: CarouselState;
  items: T[];
  label: string;
  /** Must set --slide (a percentage) and --gap. */
  className?: string;
  renderItem: (item: T) => ReactNode;
}

/** One centred slide with its neighbours in view. Drag, swipe, click or use the arrow keys. */
export function Carousel<T>({ carousel, items, label, className, renderItem }: CarouselProps<T>) {
  const { index, position, target, moveBy } = carousel;
  const viewport = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const transform = useMotionTemplate`translateX(calc((100% - var(--slide)) / 2 - ${position} * (var(--slide) + var(--gap))))`;

  const slideWidth = () => viewport.current?.querySelector("li")?.offsetWidth ?? 1;

  const onPan = (_: globalThis.PointerEvent, { offset }: PanInfo) => {
    if (Math.abs(offset.x) > 6) dragged.current = true;
    position.stop();
    position.set(target.current + Math.max(-1, Math.min(1, -offset.x / slideWidth())));
  };
  const onPanEnd = (_: globalThis.PointerEvent, { offset, velocity }: PanInfo) => {
    const travel = offset.x + velocity.x * 0.15;
    const threshold = slideWidth() * 0.16;
    moveBy(travel < -threshold ? 1 : travel > threshold ? -1 : 0);
    // The click that ends a drag fires straight after this; later ones are real.
    setTimeout(() => {
      dragged.current = false;
    }, 50);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    moveBy(step);
  };

  return (
    <motion.div
      ref={viewport}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDownCapture={() => {
        dragged.current = false;
      }}
      onClickCapture={(event) => {
        if (!dragged.current) return;
        event.preventDefault();
        event.stopPropagation();
      }}
      onPan={onPan}
      onPanEnd={onPanEnd}
      onDragStart={(event) => event.preventDefault()}
      className={cn("cursor-grab touch-pan-y select-none active:cursor-grabbing", className)}
    >
      <motion.ul style={{ transform }} className="flex gap-(--gap)">
        {Array.from({ length: COPIES * items.length }, (_, slot) => (
          <Slide
            key={slot}
            slot={slot}
            position={position}
            current={slot === index}
            onSelect={() => moveBy(slot - target.current)}
          >
            {renderItem(items[slot % items.length])}
          </Slide>
        ))}
      </motion.ul>
    </motion.div>
  );
}

interface SlideProps {
  slot: number;
  position: MotionValue<number>;
  current: boolean;
  onSelect: () => void;
  children: ReactNode;
}

function Slide({ slot, position, current, onSelect, children }: SlideProps) {
  const offset = useTransform(position, (value) => Math.max(-1, Math.min(1, slot - value)));
  const scale = useTransform(offset, [-1, 0, 1], [0.86, 1, 0.86]);
  const opacity = useTransform(offset, [-1, 0, 1], [0.4, 1, 0.4]);
  /** 0 for the slide in front, 1 once it is a full step away. */
  const away = useTransform(offset, Math.abs);
  // Neighbours turn away slightly, like panels on a curved wall.
  const rotateY = useTransform(offset, [-1, 0, 1], [16, 0, -16]);

  return (
    <motion.li
      style={{ scale, opacity, rotateY, transformPerspective: 1600, "--away": away } as MotionStyle}
      aria-hidden={!current}
      onClick={current ? undefined : onSelect}
      className="w-(--slide) shrink-0"
    >
      <div inert={!current} className="h-full">
        {children}
      </div>
    </motion.li>
  );
}

interface CarouselControlsProps {
  carousel: CarouselState;
  /** One accessible label per item, for the pagination. */
  labels: string[];
  noun: string;
  className?: string;
  autoplay?: AutoplayState;
}

export function CarouselControls({ carousel, labels, noun, className, autoplay }: CarouselControlsProps) {
  const { active, moveBy, goTo } = carousel;
  return (
    <div className={cn("flex items-center gap-3 max-[22rem]:gap-1 sm:gap-5", className)}>
      <ArrowButton direction="previous" label={`Previous ${noun}`} onClick={() => moveBy(-1)} />
      <div className="flex">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            aria-current={i === active}
            onClick={() => goTo(i)}
            className="group grid h-11 place-items-center px-1.5"
          >
            <span
              className={cn(
                "relative block h-0.5 overflow-clip rounded-full bg-ink/20 transition-[width] duration-700 ease-out-expo group-hover:bg-ink/45",
                i === active ? "w-12 max-[22rem]:w-8 sm:w-16" : "w-5 sm:w-8",
              )}
            >
              {autoplay?.running && i === active ? (
                <span
                  key="timer"
                  className="absolute inset-0 bg-gold origin-left"
                  style={{ animation: `fill-bar ${autoplay.delay}ms linear both` }}
                />
              ) : (
                <span
                  key="marker"
                  className={cn(
                    "absolute inset-0 bg-gold origin-left transition-transform duration-700 ease-out-expo",
                    i === active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              )}
            </span>
          </button>
        ))}
      </div>
      <ArrowButton direction="next" label={`Next ${noun}`} onClick={() => moveBy(1)} />
      {autoplay && (
        <button
          type="button"
          onClick={autoplay.toggle}
          aria-label={autoplay.enabled ? "Pause automatic slides" : "Play slides automatically"}
          className="grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors duration-300 hover:text-ink"
        >
          {autoplay.enabled ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        </button>
      )}
    </div>
  );
}

interface ArrowButtonProps {
  direction: "previous" | "next";
  label: string;
  onClick: () => void;
}

function ArrowButton({ direction, label, onClick }: ArrowButtonProps) {
  const Icon = direction === "next" ? ChevronRight : ChevronLeft;
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="grid size-13 shrink-0 place-items-center rounded-full glass text-ink transition-colors duration-300 hover:bg-ink hover:text-void"
    >
      <Icon className="size-5" strokeWidth={1.6} aria-hidden />
    </motion.button>
  );
}
