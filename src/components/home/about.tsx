import { skillGroups } from "@/data/portfolio";
import { ArrowIcon, Asterisk } from "@/components/ui/icons";

const statement =
  "I’m an independent designer based in the UK. I create custom digital interfaces with a focus on motion design and creative development.";

export function About() {
  return (
    <section
      className="px-[var(--gutter)] max-w-[var(--max-width)] mx-auto pt-[90px] pb-[120px] [@media(max-width:760px)]:pt-[50px] [@media(max-width:760px)]:pb-[65px]"
      id="about"
      aria-labelledby="about-heading"
    >
      <div data-reveal className="flex justify-between gap-[24px] text-muted [@media(max-width:760px)]:[&>span]:text-[9px] [@media(max-width:760px)]:[&>span]:tracking-[0.025em]">
        <span className="text-[12px] font-[550] tracking-[0.045em] flex items-center gap-[9px]">
          <i className="inline-block w-[6px] h-[6px] bg-accent rounded-full shrink-0" />{" "}
          A LITTLE ABOUT ME
        </span>
        <span className="text-[12px] font-[550] tracking-[0.045em] flex items-center gap-[9px]">
          (01 — THE APPROACH)
        </span>
      </div>
      <h2
        className="mx-auto mt-[80px] mb-0 max-w-[1120px] text-[clamp(36px,4.3vw,68px)] font-[450] leading-[1.28] tracking-[-0.035em] [text-wrap:pretty] [@media(max-width:760px)]:mt-[55px] [@media(max-width:760px)]:text-[30px] [@media(max-width:760px)]:leading-[1.35]"
        id="about-heading"
        data-statement
        aria-label={statement}
      >
        {statement.split(" ").map((word, i) => (
          <span
            data-statement-word
            aria-hidden="true"
            className="text-off-white [@media(prefers-reduced-motion:reduce)]:text-off-white!"
            key={i}
          >
            {word}{" "}
          </span>
        ))}
      </h2>
      <div className="mx-auto mt-[48px] flex max-w-[1120px] items-center justify-between gap-6 [@media(max-width:760px)]:mt-7">
        <Asterisk className="size-[40px] text-accent motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:rotate-90" />
        <a
          href="#experience"
          className="group inline-flex min-h-[44px] items-center gap-6 border-b border-line text-[14px] hover:text-accent"
        >
          A bit of my background
          <ArrowIcon className="motion-safe:transition-transform motion-safe:group-hover:rotate-90" />
        </a>
      </div>
      <div data-reveal className="mt-[88px] [@media(max-width:760px)]:mt-[55px] grid grid-cols-[1.25fr_repeat(3,1fr)] gap-[36px] rounded-[var(--radius)] [border:1px_solid_var(--line)] p-[40px] [@media(max-width:1100px)_and_(min-width:761px)]:gap-[20px] [@media(max-width:1100px)_and_(min-width:761px)]:p-[28px] [@media(max-width:760px)]:grid-cols-[minmax(0,1fr)] [@media(max-width:760px)]:gap-[24px] [@media(max-width:760px)]:p-[24px]">
        <div>
          <span className="font-[550] tracking-[0.045em] flex items-center gap-[9px] text-[10px] text-muted">
            THE TOOLKIT
          </span>
          <h3 className="mt-[27px] mb-[20px] text-[34px] font-[450] leading-[1.05] tracking-[-0.04em] [@media(max-width:1100px)_and_(min-width:761px)]:text-[28px] [@media(max-width:760px)]:mt-[20px] [@media(max-width:760px)]:text-[36px]">
            Different tools.
            <br />
            One considered
            <br />
            <span className="text-muted">outcome.</span>
          </h3>
          <p className="text-[12px] leading-[1.5] text-muted [@media(max-width:760px)]:text-[13px]">
            A practical mix of frontend craft,
            <br />
            backend thinking and curiosity.
          </p>
        </div>
        {skillGroups.map((group, i) => (
          <div
            className="pt-[22px] pr-0 pb-[12px] pl-[26px] [border-left:1px_solid_var(--line)] [@media(max-width:1100px)_and_(min-width:761px)]:pl-[18px] [@media(max-width:760px)]:grid [@media(max-width:760px)]:grid-cols-[40px_minmax(0,1fr)] [@media(max-width:760px)]:gap-x-[5px] [@media(max-width:760px)]:gap-y-[15px] [@media(max-width:760px)]:px-0 [@media(max-width:760px)]:pt-[24px] [@media(max-width:760px)]:pb-0 [@media(max-width:760px)]:border-l-0 [@media(max-width:760px)]:[border-top:1px_solid_var(--line)]"
            key={group.label}
          >
            <span className="text-[12px] text-accent [@media(max-width:760px)]:pt-[4px] [@media(max-width:760px)]:text-[10px]">
              0{i + 1} /
            </span>
            <h4 className="mt-[50px] mb-[25px] text-[21px] font-[450] tracking-[-0.02em] [@media(max-width:1100px)_and_(min-width:761px)]:text-[18px] [@media(max-width:760px)]:m-0 [@media(max-width:760px)]:text-[23px]">
              {group.label}
            </h4>
            <ul className="flex flex-wrap content-start gap-[8px] [@media(max-width:760px)]:col-start-2">
              {group.items.map((item) => (
                <li
                  className="rounded-[4px] [border:1px_solid_var(--line)] px-[9px] py-[7px] text-[12px] leading-[1.4] text-[#c7c7c7]"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
