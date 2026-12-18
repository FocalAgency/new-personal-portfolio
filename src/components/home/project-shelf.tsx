import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import type { Project } from "@/data/portfolio";

type ProjectShelfProps = {
  projects: Project[];
  onPreview: (project: Project) => void;
};

export function ProjectShelf({ projects, onPreview }: ProjectShelfProps) {
  const row = useRef<HTMLUListElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  useEffect(() => {
    const list = row.current;
    if (!list) return;

    function updateControls() {
      if (!list) return;
      setCanGoBack(list.scrollLeft > 1);
      setCanGoForward(list.scrollLeft + list.clientWidth < list.scrollWidth - 1);
    }

    const resize = new ResizeObserver(updateControls);
    resize.observe(list);
    list.addEventListener("scroll", updateControls, { passive: true });
    return () => {
      resize.disconnect();
      list.removeEventListener("scroll", updateControls);
    };
  }, [projects.length]);

  function scrollByCard(direction: number) {
    const list = row.current;
    if (!list || list.children.length < 2) return;
    const [first, second] = list.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.scrollBy({ left: direction * step });
  }

  return (
    <section
      data-reveal
      aria-labelledby="more-projects-title"
      className="col-span-full min-w-0"
    >
      <div className="mb-[18px] flex items-center justify-between">
        <h3
          id="more-projects-title"
          className="text-[24px] font-[450] tracking-[-0.035em]"
        >
          More projects
        </h3>
        {(canGoBack || canGoForward) && (
          <div className="flex gap-2">
            {[-1, 1].map((direction) => (
              <button
                key={direction}
                type="button"
                aria-label={direction < 0 ? "Previous project" : "Next project"}
                disabled={direction < 0 ? !canGoBack : !canGoForward}
                onClick={() => scrollByCard(direction)}
                className="grid size-[44px] place-items-center rounded-full border border-solid border-line bg-transparent text-off-white enabled:hover:border-accent disabled:cursor-default disabled:opacity-35"
              >
                <ArrowIcon direction="up" className={direction < 0 ? "-rotate-90" : "rotate-90"} />
              </button>
            ))}
          </div>
        )}
      </div>
      <ul
        ref={row}
        className="grid snap-x snap-mandatory auto-cols-[calc((100%-48px)/4)] grid-flow-col gap-[16px] overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth [scrollbar-width:none] [@media(max-width:1120px)]:auto-cols-[36%] [@media(max-width:760px)]:auto-cols-[min(84%,340px)]"
      >
        {projects.map((project) => (
          <li key={project.slug} className="min-w-0 snap-start">
            <button
              type="button"
              aria-label={`Preview ${project.title}`}
              aria-haspopup="dialog"
              onClick={() => onPreview(project)}
              className="group block w-full border-0 bg-transparent p-0 text-left text-off-white focus-visible:outline-offset-[-2px]!"
            >
              <span className="block py-[14px] [background:repeating-linear-gradient(to_right,#444_0_7px,transparent_7px_15px)_center_top/100%_5px_no-repeat,repeating-linear-gradient(to_right,#444_0_7px,transparent_7px_15px)_center_bottom/100%_5px_no-repeat]">
                <span className="relative block aspect-[1.75] overflow-hidden rounded-[3px] bg-[#202020]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 760px) 84vw, (max-width: 1120px) 36vw, 23vw"
                    className="object-cover object-top grayscale transition-[filter,transform] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-safe:group-hover:scale-[1.025]"
                  />
                </span>
              </span>
              <span className="mt-[16px] flex items-start justify-between gap-2 text-[18px] font-[450] leading-[1.25] tracking-[-0.025em]">
                {project.title}
                <ArrowIcon className="text-accent" width="18" height="18" />
              </span>
              <span className="mt-[6px] block text-[12px] text-muted">
                {project.category}{project.private && " · Private project"}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
