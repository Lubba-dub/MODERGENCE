import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionFrameProps = {
  id: string;
  sectionRef?: React.RefObject<HTMLElement | null>;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function SectionFrame({
  id,
  sectionRef,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionFrameProps) {
  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        "relative mx-auto w-full max-w-[1280px] px-6 py-24 sm:px-8 lg:px-12",
        className,
      )}
    >
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="space-y-5">
          {eyebrow ? (
            <p className="text-[11px] tracking-[0.32em] text-cyan-200/70">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="max-w-xl text-4xl font-semibold leading-tight text-white md:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="max-w-xl text-sm leading-7 text-slate-300/78 md:text-base">
              {description}
            </p>
          ) : null}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
