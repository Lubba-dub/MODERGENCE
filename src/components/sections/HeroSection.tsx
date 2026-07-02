import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { LogoMark } from "@/components/brand/LogoMark";
import { brandData, projectDirections } from "@/content/siteContent";
import { useSectionInView } from "@/hooks/useSectionInView";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HeroSection() {
  const sectionRef = useSectionInView("hero", 0.55);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative mx-auto flex min-h-screen w-full max-w-[1320px] items-center px-6 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12"
    >
      <div className="grid w-full gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-12">
        <div className="space-y-6 sm:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-[10px] font-medium tracking-[0.18em] text-cyan-100/80 backdrop-blur sm:text-[11px]"
          >
            <Sparkles className="h-4 w-4" />
            {brandData.heroBadge}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.34em] text-slate-400 sm:text-sm sm:tracking-[0.45em]">
              {brandData.companyEn}
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-cyan-200/15 bg-cyan-200/5 px-4 py-2 text-xs font-medium tracking-[0.16em] text-cyan-100/80">
                PLINK
              </span>
              <span className="rounded-full border border-amber-100/15 bg-amber-100/5 px-4 py-2 text-xs font-medium tracking-[0.16em] text-amber-100/80">
                MUDDHAS
              </span>
            </div>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-7xl xl:text-[5.8rem]">
              {brandData.heroTitle}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-300/82 sm:text-base sm:leading-8 md:text-lg">
              {brandData.heroDescription}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <button
              type="button"
              onClick={() => scrollToId("projects")}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px] hover:shadow-[0_12px_40px_rgba(255,255,255,0.12)]"
            >
              查看双线探索
              <ArrowDownRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:translate-y-1" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition hover:border-cyan-200/40 hover:bg-cyan-200/10"
            >
              联系合作
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28 }}
          className="relative"
        >
          <div className="absolute inset-x-10 top-6 h-40 rounded-full bg-cyan-300/16 blur-[110px]" />
          <div className="absolute bottom-6 right-6 h-32 w-32 rounded-full bg-amber-200/18 blur-[90px]" />

          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/45 p-5 shadow-[0_30px_120px_rgba(2,6,23,0.6)] backdrop-blur-2xl sm:p-6 md:rounded-[36px] md:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_32%),linear-gradient(160deg,rgba(103,232,249,0.07),transparent_36%),linear-gradient(320deg,rgba(251,191,36,0.07),transparent_30%)]" />

            <div className="relative z-10 space-y-5 sm:space-y-6">
              <div className="flex items-start justify-between gap-6">
                <LogoMark sizeClassName="h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28" />
                <span className="hidden rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-slate-300 sm:inline-flex">
                  2026
                </span>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                <p className="text-[11px] font-medium tracking-[0.18em] text-slate-500">
                  MODERGENCE
                </p>
                <p className="mt-4 text-xl font-medium leading-tight text-white sm:text-2xl md:text-[2rem]">
                  {brandData.heroQuestion}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                {projectDirections.map((project) => (
                  <div
                    key={project.code}
                    className="rounded-[24px] border border-white/10 bg-slate-950/50 p-4 transition hover:border-white/20 hover:bg-white/[0.05] sm:rounded-[28px] sm:p-5"
                  >
                    <p className="text-[11px] font-medium tracking-[0.18em] text-slate-500">
                      {project.code}
                    </p>
                    <p className="mt-3 text-base font-semibold text-white sm:text-lg">
                      {project.titleLabel}
                    </p>
                    <p className="mt-3 hidden text-sm leading-7 text-slate-300/84 sm:block">
                      {project.summary}
                    </p>
                    <Link
                      to={project.path}
                      className="mt-3 inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-slate-200 transition hover:text-white sm:mt-4"
                    >
                      {project.teaser}
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
