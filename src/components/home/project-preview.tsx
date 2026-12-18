"use client";

import Image from "next/image";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ArrowIcon } from "@/components/ui/icons";
import type { Project } from "@/data/portfolio";

const PreviewContext = createContext<((project: Project) => void) | null>(null);

export function useProjectPreview() {
  const openPreview = useContext(PreviewContext);
  if (!openPreview) throw new Error("Project previews require ProjectPreviewProvider.");
  return openPreview;
}

export function ProjectPreviewProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  function openPreview(project: Project) {
    flushSync(() => setSelected(project));
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  return (
    <PreviewContext.Provider value={openPreview}>
      {children}
      <dialog
        ref={dialogRef}
        className="w-[min(720px,calc(100%-32px))] max-w-none max-h-[calc(100dvh-32px)] overflow-y-auto overscroll-contain rounded-[8px] border border-solid border-white/15 bg-[#101010]/90 backdrop-blur-xl p-0 text-off-white [color-scheme:dark] [scrollbar-color:#555_#151515] backdrop:bg-black/55 backdrop:backdrop-blur-[7px]"
        aria-labelledby="project-dialog-title"
        onClose={(event) => {
          if (!event.currentTarget.open) setSelected(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selected && (
          <div className="[--inset:clamp(20px,3vw,30px)]">
            <header className="flex items-start justify-between gap-4 px-[var(--inset)] pt-[var(--inset)]">
              <h3
                id="project-dialog-title"
                className="my-auto min-w-0 [font-family:var(--font-display),sans-serif] text-[clamp(25px,3.2vw,40px)] leading-[1.1] font-medium tracking-[-0.04em] text-balance [overflow-wrap:anywhere]"
              >
                {selected.title}
              </h3>
              <button
                type="button"
                className="grid h-[44px] w-[44px] flex-[0_0_44px] place-items-center rounded-[50%] border border-solid border-[#555] bg-transparent text-off-white [&:hover]:bg-off-white [&:hover]:text-ink"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close project preview"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 3l10 10M13 3 3 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            </header>
            <dl className="mx-[var(--inset)] mt-6 mb-5 grid grid-cols-[1fr_1.65fr_1.8fr] gap-5 text-[13px] leading-[1.45] max-[640px]:mb-5 max-[640px]:grid-cols-1 max-[640px]:gap-3 max-[640px]:text-[13px]">
              <div>
                <dt className="font-medium">Project type</dt>
                <dd className="m-0 mt-1 text-muted">
                  {selected.category}{selected.private && " · Private project"}
                </dd>
              </div>
              <div>
                <dt className="font-medium">Technologies</dt>
                <dd className="m-0 mt-1 text-muted">{selected.stack.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-medium">Deliverables</dt>
                <dd className="m-0 mt-1 text-muted">{selected.deliverables}</dd>
              </div>
            </dl>
            <div className="relative mx-[var(--inset)] aspect-[2.55] max-h-[30dvh] overflow-hidden rounded-[5px] bg-[#191919] max-[640px]:aspect-[1.95]">
              <Image
                src={selected.image}
                alt={selected.imageAlt}
                className={selected.category === "Games" ? "object-cover" : "object-cover object-top"}
                quality={selected.category === "Games" ? 85 : undefined}
                fill
                sizes="(max-width: 752px) 90vw, 660px"
              />
            </div>
            <div className="px-[var(--inset)] pt-5 pb-[var(--inset)]">
              <p className="max-w-[70ch] text-[14px] leading-[1.65] text-[#d2d2d2]">
                {selected.summary}
              </p>
              {selected.imageNote && (
                <p className="mt-[12px] max-w-[60ch] text-[12px] leading-[1.65] text-[#aaa]">
                  {selected.imageNote}
                </p>
              )}
              {(selected.websiteUrl || selected.externalUrl) && (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {[
                    ...(selected.websiteUrl
                      ? [{ url: selected.websiteUrl, label: "View website" }]
                      : []),
                    ...(selected.externalUrl
                      ? [{ url: selected.externalUrl, label: selected.externalLabel }]
                      : []),
                  ].map(({ url, label }, index) => (
                    <a
                      key={url}
                      className={`inline-flex min-h-[44px] items-center justify-between gap-[28px] rounded-[3px] px-[16px] py-0 text-[12px] font-[600] [transition:background_0.2s] ${
                        index === 0
                          ? "bg-off-white text-ink [&:hover]:bg-[#d5d5d5] [&_svg]:text-accent-ink"
                          : "[box-shadow:inset_0_0_0_1px_#555] text-off-white [&:hover]:bg-[#252525] [&_svg]:text-accent"
                      }`}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} (opens in a new tab)`}
                    >
                      {label} <ArrowIcon width="16" height="16" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </PreviewContext.Provider>
  );
}
