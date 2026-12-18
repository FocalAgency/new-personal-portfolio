import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      className="px-[var(--gutter)] max-w-[var(--max-width)] mx-auto [border-top:1px_solid_var(--line)] pt-[70px] pb-[120px] [@media(max-width:760px)]:pt-[50px] [@media(max-width:760px)]:pb-[65px]"
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div data-reveal className="flex justify-between gap-[24px] text-muted [@media(max-width:760px)]:[&>span]:text-[9px] [@media(max-width:760px)]:[&>span]:tracking-[0.025em]">
        <span className="text-[12px] font-[550] tracking-[0.045em] flex items-center gap-[9px]">
          <i className="inline-block w-[6px] h-[6px] bg-accent rounded-full shrink-0" />{" "}
          THE JOURNEY
        </span>
        <span className="text-[12px] font-[550] tracking-[0.045em] flex items-center gap-[9px]">
          (03 — EXPERIENCE)
        </span>
      </div>
      <div className="mt-[80px] grid grid-cols-[1fr_1.2fr] gap-[110px] [@media(max-width:1100px)_and_(min-width:761px)]:gap-[55px] [@media(max-width:760px)]:mt-[50px] [@media(max-width:760px)]:grid-cols-[1fr] [@media(max-width:760px)]:gap-[40px]">
        <div data-reveal>
          <h2
            className="[font-family:var(--font-display),sans-serif] text-[clamp(44px,5.5vw,86px)] font-medium leading-[1] tracking-[-0.06em] [@media(max-width:760px)]:text-[52px]"
            id="experience-heading"
          >
            Work{" "}
            <br />
            <span className="text-muted">experience</span><span className="text-accent">.</span>
          </h2>
        </div>
        <div>
          {experiences.map((experience, index) => (
            <details
              key={experience.company}
              open={index === 0}
              className="group border-0 border-t border-solid border-line last:border-b"
            >
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-5 py-6 focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-[12px] text-muted">{experience.period}</span>
                  <span className="mt-3 block text-[clamp(23px,2vw,32px)] leading-tight tracking-[-0.035em]">
                    {experience.role}
                  </span>
                  <span className="mt-1.5 block text-[14px] text-[#ccc]">{experience.company}</span>
                </span>
                <span aria-hidden="true" className="relative grid size-11 place-items-center rounded-full border border-solid border-line text-accent group-hover:border-accent">
                  <span className="h-px w-4 bg-current" />
                  <span className="absolute h-px w-4 rotate-90 bg-current transition-transform group-open:rotate-0" />
                </span>
              </summary>
              <ul className="grid gap-3 pb-8">
                {experience.details.map((detail) => (
                  <li
                    className="relative max-w-[620px] pl-4 text-[15px] leading-[1.55] text-[#bbb] before:absolute before:top-[0.7em] before:left-0 before:size-1 before:rounded-full before:bg-accent [@media(max-width:760px)]:text-[14px]"
                    key={detail}
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
