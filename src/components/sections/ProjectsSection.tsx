import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { projectDirections } from "@/content/siteContent";
import { useSectionInView } from "@/hooks/useSectionInView";

export function ProjectsSection() {
  const sectionRef = useSectionInView("projects");

  return (
    <SectionFrame
      id="projects"
      sectionRef={sectionRef}
      eyebrow="双线探索"
      title="两个项目，各自延展不同的实体表达方式。"
      description="PLINK 偏向设计与制造，MUDDHAS 偏向器物与记忆。首页只保留最核心的判断，更多内容放入各自详情页。"
    >
      <div className="grid gap-6">
        {projectDirections.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-8"
          >
            <div
              className={`absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-gradient-to-br ${project.accent}`}
            />
            <div className="relative z-10">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.2em] text-slate-500">
                    {project.eyebrow}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-white md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-base font-medium text-slate-100/92">
                    {project.titleLabel}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-slate-300">
                  {project.code}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-300/84 md:text-base">
                {project.summary}
              </p>

              <div className="mt-8 grid gap-3 md:grid-cols-3">
                {project.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="rounded-[24px] border border-white/10 bg-slate-950/45 p-4 text-sm leading-7 text-slate-300/82 transition group-hover:border-white/20"
                  >
                    {bullet}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to={project.path}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/[0.05]"
                >
                  查看 {project.code} 详情
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="text-sm text-slate-400">{project.clients.join(" / ")}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionFrame>
  );
}
