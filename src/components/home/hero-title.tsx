"use client";

import { useState } from "react";

export function HeroTitle() {
  const [designer, setDesigner] = useState(false);

  return (
    <h1
      id="hero-title"
      aria-label="Creative developer and interface designer"
      className="[font-family:var(--font-display),Arial,sans-serif] text-[clamp(70px,7.1vw,130px)] font-[650] [font-stretch:80%] [font-variation-settings:'wdth'_78] leading-[0.9] tracking-[-0.055em] [@media(max-width:1100px)]:text-[76px] [@media(max-width:1000px)]:text-[clamp(44px,15vw,100px)]! [@media(max-width:1000px)]:[font-variation-settings:'wdth'_86] [@media(max-width:1000px)]:leading-[1.02]"
    >
      <button
        type="button"
        className="relative block [@media(max-width:1000px)]:w-[min(100%,5.55em)] border-0 bg-transparent p-0 text-left text-ink [font:inherit] [letter-spacing:inherit] [font-variation-settings:inherit]"
        aria-label="Creative developer / Interface designer — switch title"
        aria-pressed={designer}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setDesigner(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setDesigner(false);
        }}
        onClick={() => setDesigner((show) => !show)}
        onBlur={() => setDesigner(false)}
      >
        {[
          ["CREATIVE", "INTERFACE"],
          ["DEVELOPER", "DESIGNER"],
        ].map(([primary, alternate], index) => (
          <span key={primary} aria-hidden="true" className="block overflow-hidden">
            <span data-title-line className="block">
              <span
                className={`relative block transition-transform duration-500 ease-[var(--ease)] ${index ? "delay-75" : ""} ${designer ? "-translate-y-full" : ""}`}
              >
                {primary}{index === 1 && <span className="text-accent-ink">.</span>}
                <span className="absolute top-full left-0 block text-accent-ink">
                  {alternate}{index === 1 && <span className="text-ink">.</span>}
                </span>
              </span>
            </span>
          </span>
        ))}
        <span
          aria-hidden="true"
          className={`absolute top-[0.08em] right-0 grid size-[0.62em] place-items-center rounded-full border border-solid border-dark-line transition-transform duration-500 ease-[var(--ease)] min-[1001px]:hidden ${designer ? "rotate-180" : ""}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-1/2">
            <path d="M4 8h16l-4-4M20 16H4l4 4" />
          </svg>
        </span>
      </button>
    </h1>
  );
}
