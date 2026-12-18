"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { projects } from "@/data/portfolio";
import { useProjectPreview } from "./project-preview";

export function ProjectReel() {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const openPreview = useProjectPreview();

  return (
    <div className="mt-[clamp(60px,6vw,110px)] min-[1001px]:-mx-3 min-[1001px]:rounded-[8px] min-[1001px]:bg-paper/95 min-[1001px]:px-3 min-[1001px]:pt-3 min-[1001px]:pb-1 [@media(max-width:1000px)]:mt-7 [@media(max-width:1000px)]:grid [@media(max-width:1000px)]:grid-cols-[1fr_auto] [@media(max-width:1000px)]:items-center [@media(max-width:1000px)]:gap-3">
      <button
        type="button"
        aria-label={`Open ${project.title} preview`}
        aria-haspopup="dialog"
        onClick={() => openPreview(project)}
        className="group block w-full border-0 bg-transparent p-0 text-left text-ink [@media(max-width:1000px)]:min-h-[78px] [@media(max-width:1000px)]:flex [@media(max-width:1000px)]:items-center [@media(max-width:1000px)]:gap-4"
      >
        <span className="relative block aspect-[1.23] w-full shrink-0 overflow-hidden rounded-[4px] bg-ink [@media(max-width:1000px)]:w-[clamp(74px,22vw,124px)]">
          <Image
            key={project.slug}
            src={project.image}
            alt=""
            fill
            sizes="(max-width:1000px) 124px, 240px"
            className="object-cover transition-transform duration-500 ease-[var(--ease)] motion-safe:group-hover:scale-105"
          />
          <span className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-full bg-off-white text-accent-ink [@media(max-width:1000px)]:hidden">
            <ArrowIcon width="15" height="15" />
          </span>
        </span>
        <span aria-live="polite" className="mt-3 block min-[1001px]:max-[1300px]:min-h-[58px] [@media(max-width:1000px)]:mt-0">
          <span className="block text-[15px] font-medium leading-tight tracking-[-0.02em] group-hover:text-accent-ink">
            {project.title}
          </span>
          <span className="mt-1 block text-[12px] text-light-muted">{project.category}</span>
        </span>
      </button>
      <div className="mt-3 flex items-center justify-between border-0 border-t border-solid border-dark-line [@media(max-width:1000px)]:mt-0 [@media(max-width:1000px)]:border-0">
        <span className="text-[11px] tabular-nums [@media(max-width:1000px)]:hidden">
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <div className="flex">
          {[-1, 1].map((direction) => (
            <button
              type="button"
              key={direction}
              aria-label={direction < 0 ? "Previous featured project" : "Next featured project"}
              className="grid size-[44px] place-items-center rounded-full border-0 bg-transparent text-ink hover:bg-ink hover:text-off-white [@media(max-width:1000px)]:first:hidden"
              onClick={() => setIndex((current) => (current + direction + projects.length) % projects.length)}
            >
              <ArrowIcon direction="up" className={direction < 0 ? "-rotate-90" : "rotate-90"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
