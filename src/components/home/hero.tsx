import Image from "next/image";
import { Navigation } from "@/components/layout/navigation";
import { ArrowIcon, BrandMark } from "@/components/ui/icons";
import { HeroTitle } from "./hero-title";
import { ProjectReel } from "./project-reel";

export function Hero() {
  return (
    <section
      className="[--accent:var(--accent-ink)] relative isolate bg-paper text-ink h-[clamp(830px,_65.15vw,_1080px)] overflow-hidden [@media(max-width:1100px)_and_(min-width:761px)]:h-[850px] [@media(max-width:1000px)]:h-[auto]! [@media(max-width:1000px)]:min-h-[0]! [@media(max-width:1000px)]:flex! [@media(max-width:1000px)]:flex-col!"
      id="home"
      aria-labelledby="hero-title"
    >
      <div
        data-photo-entrance
        className="absolute inset-0 z-[-1] pointer-events-none [@media(max-width:1000px)]:hidden!"
      >
        <div
          className="absolute left-[33%] top-[-5%] w-[52%] h-[115%] [mask-image:linear-gradient(_to_right,_transparent_0%,_black_8%,_black_92%,_transparent_100%_)] will-change-transform [&_img]:object-cover [&_img]:object-top [&_img]:mix-blend-multiply [@media(min-width:1600px)]:left-[35%] [@media(min-width:1600px)]:w-[52%] [@media(min-width:1600px)]:top-[-5%] [@media(max-width:1100px)_and_(min-width:761px)]:left-[31%] [@media(max-width:1100px)_and_(min-width:761px)]:w-[60%] [@media(max-width:1100px)_and_(min-width:761px)]:top-[0] [@media(max-width:1100px)_and_(min-width:761px)]:h-[104%] [@media(prefers-reduced-motion:reduce)]:will-change-auto"
          data-parallax
        >
          <picture>
            <source
              media="(max-width: 1000px)"
              srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
            />
            <Image
              src="/images/hero/bankai.png"
              alt=""
              fill
              fetchPriority="high"
              sizes="(max-width: 1100px) 65vw, 52vw"
            />
          </picture>
        </div>
      </div>
      <header className="relative z-[4] flex justify-between items-center [padding:48px_var(--gutter)_0] [@media(max-width:1100px)_and_(min-width:761px)]:pt-[30px] [@media(max-width:1000px)]:block! [@media(max-width:1000px)]:[padding:24px_var(--gutter)_0]!">
        <Navigation />
        <div className="flex items-center gap-[36px] [@media(max-width:1100px)_and_(min-width:761px)]:gap-[20px] [@media(max-width:1000px)]:hidden!">
          <span className="text-[12px] leading-[1.5] [&_>_span]:text-light-muted max-[1320px]:hidden">
            Independent designer & developer
            <br />
            <span>Based in the United Kingdom</span>
          </span>
          <a
            href="#contact"
            className="inline-flex items-center justify-between gap-[30px] min-h-[48px] px-[20px] py-0 rounded-[3px] text-[14px] font-medium [transition:transform_0.25s_var(--ease),background_0.25s] hover:[transform:translateY(-2px)] bg-ink text-off-white hover:bg-accent-ink [&>svg]:text-accent-on-dark [&:hover>svg]:text-off-white min-w-[140px]"
            aria-label="Contact Kasam Ali"
          >
            <span>Let’s talk</span>
            <ArrowIcon />
          </a>
        </div>
      </header>
      <div className="absolute top-[25%] left-[var(--gutter)] z-[2] [&_>_[data-eyebrow]]:mb-[27px] [@media(min-width:1600px)]:top-[26%] [@media(max-width:1100px)_and_(min-width:761px)]:top-[24%] [@media(max-width:1000px)]:relative! [@media(max-width:1000px)]:top-[auto]! [@media(max-width:1000px)]:left-[auto]! [@media(max-width:1000px)]:w-[calc(100%_-_var(--gutter)_*_2)]! [@media(max-width:1000px)]:max-w-[640px]! [@media(max-width:1000px)]:[margin:48px_auto_0]! [@media(max-width:1000px)]:order-[1]! [@media(max-width:1000px)]:[&_>_[data-eyebrow]]:text-[12px]! [@media(max-width:1000px)]:[&_>_[data-eyebrow]]:mb-[28px]!">
        <p
          data-eyebrow
          className="text-[12px] font-[550] tracking-[0.045em] flex items-center gap-[9px]"
          data-enter
        >
          <span className="text-[22px] font-[400] leading-[10px] mr-[2px]">
            <BrandMark className="text-accent-ink" width="23" height="23" />
          </span>{" "}
          KASAM ALI · PORTFOLIO
        </p>
        <HeroTitle />
        <div
          data-enter
          className="mt-[38px] [&_a]:min-h-[44px] [&_a]:text-[12px] [&_a]:[padding:0_16px] [&_a]:gap-[34px] [&_a_svg]:w-[16px] [@media(max-width:1000px)]:mt-[28px] [@media(max-width:1000px)]:flex [@media(max-width:1000px)]:flex-wrap [@media(max-width:1000px)]:gap-[12px] [@media(max-width:1000px)]:[&_a]:[flex:1_0_auto]! [@media(max-width:1000px)]:[&_a]:min-h-[50px]! [@media(max-width:1000px)]:[&_a]:text-[14px]! [@media(max-width:1000px)]:[&_a]:[padding:0_18px]! [@media(max-width:1000px)]:[&_a]:gap-[16px]!"
        >
          <a
            className="inline-flex items-center justify-between gap-[30px] min-h-[48px] px-[20px] py-0 rounded-[3px] text-[14px] font-medium [transition:transform_0.25s_var(--ease),background_0.25s] hover:[transform:translateY(-2px)] bg-ink text-off-white hover:bg-accent-ink [&>svg]:text-accent-on-dark [&:hover>svg]:text-off-white"
            href="#work"
          >
            Explore my work <ArrowIcon />
          </a>
          <a
            className="inline-flex items-center justify-between gap-[30px] min-h-[48px] px-[20px] py-0 rounded-[3px] text-[14px] font-medium [transition:transform_0.25s_var(--ease),background_0.25s] hover:[transform:translateY(-2px)] [@media(min-width:1001px)]:hidden [@media(max-width:1000px)]:inline-flex! [@media(max-width:1000px)]:[border:1px_solid_var(--ink)]! [@media(max-width:1000px)]:text-ink! [@media(max-width:1000px)]:[&:hover]:bg-ink! [@media(max-width:1000px)]:[&:hover]:text-off-white! [@media(max-width:1000px)]:[&_svg]:text-accent-ink! [@media(max-width:1000px)]:[&:hover_svg]:text-accent-on-dark!"
            href="#contact"
          >
            Let’s talk <ArrowIcon />
          </a>
        </div>
      </div>
      <div
        className="absolute right-[var(--gutter)] top-[28%] w-[min(16vw,230px)] z-[2] [@media(min-width:1600px)]:top-[29%] [@media(min-width:1600px)]:w-[220px] [@media(max-width:1100px)_and_(min-width:761px)]:w-[176px] [@media(max-width:1100px)_and_(min-width:761px)]:top-[25%] [@media(max-width:1000px)]:relative! [@media(max-width:1000px)]:top-[auto]! [@media(max-width:1000px)]:right-[auto]! [@media(max-width:1000px)]:w-[calc(100%_-_var(--gutter)_*_2)]! [@media(max-width:1000px)]:max-w-[640px]! [@media(max-width:1000px)]:[margin:24px_auto_0]! [@media(max-width:1000px)]:order-[2]!"
        data-enter
      >
        <div className="flex items-center gap-[8px] text-[11px] [background:rgba(255,_255,_255,_0.35)] [border:1px_solid_#ffffff60] rounded-[40px] [padding:7px_12px_7px_7px] w-[max-content] [backdrop-filter:blur(12px)] [@media(max-width:1000px)]:[background:transparent]! [@media(max-width:1000px)]:[border:0]! [@media(max-width:1000px)]:rounded-[0]! [@media(max-width:1000px)]:[backdrop-filter:none]! [@media(max-width:1000px)]:[padding:0]! [@media(max-width:1000px)]:text-[12px]! [@media(max-width:1000px)]:gap-[10px]!">
          <span className="grid [place-items:center] rounded-[50%] bg-ink text-off-white w-[25px] h-[25px] text-[17px] [@media(max-width:1000px)]:w-[7px]! [@media(max-width:1000px)]:h-[7px]! [@media(max-width:1000px)]:bg-accent-ink! [@media(max-width:1000px)]:text-[0px]!">
            <ArrowIcon className="[@media(max-width:1000px)]:hidden" width="15" height="15" />
          </span>{" "}
          Open to opportunities
        </div>
        <ProjectReel />
      </div>
      <div
        className="absolute left-[var(--gutter)] right-[var(--gutter)] bottom-[34px] flex items-end justify-between gap-[24px] [@media(min-width:1600px)]:bottom-[45px] [@media(max-width:1000px)]:relative! [@media(max-width:1000px)]:left-[auto]! [@media(max-width:1000px)]:right-[auto]! [@media(max-width:1000px)]:bottom-[auto]! [@media(max-width:1000px)]:w-[calc(100%_-_var(--gutter)_*_2)]! [@media(max-width:1000px)]:max-w-[640px]! [@media(max-width:1000px)]:[margin:32px_auto_28px]! [@media(max-width:1000px)]:pt-[16px]! [@media(max-width:1000px)]:[border-top:1px_solid_var(--dark-line)]! [@media(max-width:1000px)]:block! [@media(max-width:1000px)]:order-[3]!"
        data-enter
      >
        <div className="flex items-center gap-[14px] text-[13px] [@media(max-width:1000px)]:hidden max-[1150px]:gap-2 max-[1150px]:text-[11px]">
          <BrandMark width="32" height="32" className="text-accent-ink" />
          <span>Interface design</span>
          <span className="text-accent-ink">/</span>
          <span>Development</span>
          <span className="text-accent-ink">/</span>
          <span>Motion</span>
        </div>
        <a
          href="#about"
          className="text-[9px] flex items-center gap-[16px] min-h-[44px] [@media(max-width:1100px)_and_(min-width:761px)]:mb-[10px] [@media(max-width:1000px)]:justify-between! [@media(max-width:1000px)]:text-[11px]! [@media(max-width:1000px)]:[margin:0]!"
          aria-label="Scroll to about"
        >
          <span className="min-[1001px]:max-[1360px]:hidden">SCROLL TO EXPLORE</span>
          <span className="[border:1px_solid_#1115] size-[44px] bg-paper rounded-[50%] grid [place-items:center] [&_>_svg]:[transform:rotate(135deg)] [&_>_svg]:w-[15px] [@media(max-width:1000px)]:w-[44px]! [@media(max-width:1000px)]:h-[44px]!">
            <ArrowIcon />
          </span>
        </a>
      </div>
    </section>
  );
}
