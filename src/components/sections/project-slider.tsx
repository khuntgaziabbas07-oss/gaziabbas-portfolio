"use client";

import { animate, AnimatePresence, motion, useInView } from "framer-motion";
import { Expand } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Carousel, CarouselControls, useAutoplay, useCarousel } from "@/components/ui/carousel";
import { CloseUp } from "@/components/ui/close-up";
import { Dialog } from "@/components/ui/dialog";
import { ProjectCover } from "@/components/ui/project-cover";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { easeOut, riseItem } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import type { Project } from "@/types";

export function ProjectSlider({ projects }: { projects: Project[] }) {
  const area = useRef<HTMLDivElement>(null);
  const carousel = useCarousel(projects.length);
  const [selected, setSelected] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  /** Where the screenshot was on screen when its details were opened. */
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const autoplay = useAutoplay(area, carousel, { hold: detailsOpen });
  // The slides beside the current one load as the section approaches, so none can arrive before its picture.
  const near = useInView(area, { once: true, margin: "1200px 0px" });
  const { goTo } = carousel;
  const show = useRef(goTo);

  useEffect(() => {
    show.current = goTo;
  });

  // Links such as #project-veyro-sports turn the slider to that project.
  useEffect(() => {
    const follow = () => {
      const index = projects.findIndex(({ id }) => location.hash === `#project-${id}`);
      if (index >= 0) show.current(index);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [projects]);

  const openDetails = (index: number) => {
    setOrigin(area.current?.querySelector("li:not([aria-hidden=true]) [data-cover]")?.getBoundingClientRect() ?? null);
    setSelected(index);
    setDetailsOpen(true);
  };

  return (
    <div ref={area}>
      <Ambience projects={projects} active={carousel.active} />

      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <SectionHeading lines={["Featured Projects"]} />
        <CarouselControls
          carousel={carousel}
          autoplay={autoplay}
          labels={projects.map(({ name }) => `Show ${name}`)}
          noun="project"
        />
      </div>

      {/* On wide screens the picture runs in from the left edge and its story stands beside it, so both
          are seen at once. The picture never grows taller than the screen can show. */}
      <div
        {...autoplay.pauseProps}
        className="mt-10 xl:mt-[clamp(1.25rem,3.5svh,3rem)] xl:grid xl:grid-cols-[minmax(0,1fr)_21rem] xl:items-center xl:gap-10 2xl:gap-14 xl:pr-[max(4rem,calc((100vw-86rem)/2+4rem))] 2xl:grid-cols-[minmax(0,1fr)_26rem]"
      >
        {/* The entrance only moves the pictures. It never hides them, so they show even if it does not play. */}
        <motion.div
          data-reveal
          initial={{ x: -72, scale: 0.96 }}
          whileInView={{ x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.5, ease: easeOut }}
          className="xl:ml-auto xl:w-full xl:max-w-[max(34rem,calc((100svh-15rem)*1.83))]"
        >
          <Carousel
            carousel={carousel}
            items={projects}
            label="Featured projects"
            className="[--gap:0.5rem] [--slide:90%] md:[--gap:0rem] md:[--slide:82%] xl:overflow-x-clip xl:[--slide:96%] xl:[mask-image:linear-gradient(90deg,#000_98%,transparent)]"
            renderItem={(project) => (
              <Slide project={project} eager={near} onOpen={() => openDetails(projects.indexOf(project))} />
            )}
          />
        </motion.div>

        {/* Every entry shares one grid cell, so the height never jumps between projects. */}
        <div className="mx-auto mt-10 grid w-[90%] md:w-[82%] xl:m-0 xl:w-auto xl:items-center">
          {projects.map((project, index) => (
            <ProjectInfo
              key={project.id}
              project={project}
              active={index === carousel.active}
              onOpen={() => openDetails(index)}
            />
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live={autoplay.running ? "off" : "polite"}>
        {projects[carousel.active].name}, project {carousel.active + 1} of {projects.length}
      </p>

      <ProjectDialog project={projects[selected]} origin={origin} open={detailsOpen} onClose={() => setDetailsOpen(false)} />
    </div>
  );
}

/** The travelling light takes on the colour of the project being shown. */
function Ambience({ projects, active }: { projects: Project[]; active: number }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      {projects.map(({ id, glow }, index) => (
        <div
          key={id}
          style={{ background: `radial-gradient(closest-side, rgb(${glow} / 0.34), rgb(${glow} / 0.12) 55%, transparent)` }}
          className={cn(
            "absolute left-1/2 top-0 h-[46rem] w-[max(48rem,130vw)] -translate-x-1/2 transition-opacity xl:left-[33%] xl:h-full xl:w-[110vw] duration-[1.8s] ease-in-out",
            index === active ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}

function Slide({ project, eager, onOpen }: { project: Project; eager: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`View details of ${project.name}`}
      className="glass group block w-full rounded-2xl p-1.5 text-left !shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_90px_120px_-50px_#000] md:rounded-[2rem] md:p-3"
    >
      <span data-cover className="relative block aspect-[16/9] overflow-clip rounded-xl bg-slate md:rounded-[1.35rem]">
        <span className="absolute inset-0 transition-transform duration-[1.8s] ease-out-expo motion-safe:group-hover:scale-[1.04]">
          {/* The picture settles from a slight enlargement as its slide arrives, following a drag exactly. */}
          <span className="absolute inset-0 scale-[calc(1+var(--away,0)*0.08)]">
            <ProjectCover project={project} sizes="(min-width: 1280px) 64vw, (min-width: 768px) 82vw, 90vw" eager={eager} />
          </span>
        </span>
        <span
          aria-hidden
          className="glass absolute bottom-6 right-6 hidden translate-y-4 items-center gap-3 rounded-full !bg-void/80 px-6 py-3.5 font-medium opacity-0 transition-[opacity,translate] duration-700 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 md:flex"
        >
          View project
          <Expand className="size-4 text-champagne" />
        </span>
      </span>
    </button>
  );
}

interface ProjectInfoProps {
  project: Project;
  active: boolean;
  onOpen: () => void;
}

function ProjectInfo({ project, active, onOpen }: ProjectInfoProps) {
  const item = {
    hidden: { opacity: 0, y: 34, transition: { duration: 0.25 } },
    visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: easeOut } },
  };
  return (
    <motion.div
      inert={!active}
      aria-hidden={!active}
      initial={false}
      animate={active ? "visible" : "hidden"}
      variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}
      className={cn(
        "grid content-start gap-x-14 gap-y-6 [grid-area:1/1] md:grid-cols-[6fr_5fr] xl:grid-cols-1 xl:gap-y-5 xl:[@media(max-height:800px)]:gap-y-3",
        !active && "pointer-events-none",
      )}
    >
      <div>
        <motion.p variants={item} className="text-[0.95rem] text-muted">
          {project.category}
          {project.client && <span> for {project.client}</span>}
        </motion.p>
        <motion.h3 variants={item} className="mt-2.5 font-display text-[clamp(1.9rem,1.2rem+2.2vw,2.9rem)] xl:text-[clamp(2.1rem,1.2rem+1.5vw,2.9rem)]">
          {project.name}
        </motion.h3>
        <motion.p variants={item} className="mt-5 leading-relaxed text-ink/85 xl:mt-4 xl:leading-[1.55] xl:[@media(max-height:800px)]:mt-3 xl:[@media(max-height:800px)]:text-[0.95rem] xl:[@media(max-height:800px)]:leading-[1.45]">
          {project.summary}
        </motion.p>
      </div>
      <div>
        <motion.div variants={item}>
          <h4 className="text-champagne">My contribution</h4>
          <p className="mt-1 leading-relaxed text-muted xl:text-[0.95rem] xl:leading-[1.55]">{project.contribution}</p>
        </motion.div>
        <motion.div variants={item} className="mt-5 xl:mt-4 xl:[@media(max-height:800px)]:mt-3">
          <Scope project={project} />
        </motion.div>
        <motion.div variants={item}>
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="glass mt-7 inline-flex h-13 items-center gap-3 rounded-full px-6 font-medium transition-colors duration-500 hover:bg-ink hover:bg-none hover:text-void xl:mt-6 xl:[@media(max-height:800px)]:mt-4 xl:[@media(max-height:800px)]:h-11"
          >
            View project
            <Expand className="size-4" aria-hidden />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

/** The parts of the work as one quiet line; confirmed technologies come first. */
function Scope({ project }: { project: Project }) {
  return (
    <ul aria-label="Technology and scope" className="flex flex-wrap gap-x-4 gap-y-1 text-[0.92rem]">
      {project.tech.map((name) => (
        <li key={name} className="text-champagne">
          {name}
        </li>
      ))}
      {project.highlights.map((name) => (
        <li key={name} className="text-ink/75">
          {name}
        </li>
      ))}
    </ul>
  );
}

/** Confirmed technologies first, then the parts of the work. */
function Badges({ project }: { project: Project }) {
  return (
    <ul aria-label="Technology and scope" className="flex flex-wrap gap-2">
      {project.tech.map((name) => (
        <li key={name} className="rounded-full bg-champagne/15 px-4 py-1.5 text-[0.92rem] text-champagne">
          {name}
        </li>
      ))}
      {project.highlights.map((name) => (
        <li key={name} className="rounded-full bg-ink/8 px-4 py-1.5 text-[0.92rem] text-ink/85">
          {name}
        </li>
      ))}
    </ul>
  );
}

interface ProjectDialogProps {
  project: Project;
  origin: DOMRect | null;
  open: boolean;
  onClose: () => void;
}

/** The screenshot travels from its place in the slider to the head of a full page about the project. */
function ProjectDialog({ project, origin, open, onClose }: ProjectDialogProps) {
  const cover = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = cover.current;
    if (!open || !element || !origin || reducedMotion) return;
    element.closest("dialog")?.scrollTo(0, 0);
    const box = element.getBoundingClientRect();
    if (!box.width) return;
    const travel = animate(
      element,
      {
        x: [origin.left - box.left, 0],
        y: [origin.top - box.top, 0],
        scale: [origin.width / box.width, 1],
      },
      { duration: 1.1, ease: easeOut },
    );
    return () => travel.stop();
  }, [open, origin, reducedMotion]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      label={project.name}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overflow-x-clip bg-void"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key={project.id}
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } } }}
            style={{ background: `radial-gradient(90% 60rem at 50% 0%, rgb(${project.glow} / 0.3), transparent)` }}
            className="min-h-full pb-20 pt-20"
          >
            {/* Clicking beside the page closes it, as with any dialog. */}
            <div className="mx-auto w-[min(80rem,92vw)]">
              <div
                ref={cover}
                className="relative mx-auto aspect-[16/9] w-full max-w-[calc(76svh*1.777)] origin-top-left overflow-clip rounded-xl shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_80px_120px_-50px_#000] md:rounded-[1.35rem]"
              >
                <ProjectCover project={project} sizes="(min-width: 1390px) 1280px, 92vw" />
              </div>

              <div className="mt-12 grid gap-x-16 gap-y-8 lg:mt-16 lg:grid-cols-[6fr_5fr]">
                <motion.div variants={riseItem}>
                  <p className="text-muted">
                    {project.category}
                    {project.client && <span> for {project.client}</span>}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(2.2rem,1.4rem+3vw,4.4rem)]">{project.name}</h3>
                </motion.div>
                <motion.div variants={riseItem} className="lg:pt-9">
                  <p className="text-lg leading-relaxed text-ink/85">{project.summary}</p>
                  <h4 className="mt-7 text-champagne">My contribution</h4>
                  <p className="mt-1.5 leading-relaxed text-muted">{project.contribution}</p>
                </motion.div>
              </div>

              <motion.div variants={riseItem} className="mt-14 flex flex-col gap-8 md:flex-row md:gap-6 lg:mt-20">
                {project.closeUps.map((area) => (
                  <CloseUp key={area.caption} image={project.image} area={area} />
                ))}
              </motion.div>

              <motion.div variants={riseItem} className="mt-12">
                <Badges project={project} />
                {project.url && (
                  <ButtonLink href={project.url} className="mt-10">
                    Visit Website
                  </ButtonLink>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
