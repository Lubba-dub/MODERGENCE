import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { LogoMark } from "@/components/brand/LogoMark";
import { projectDirections } from "@/content/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";

const projectBySlug = {
  plink: projectDirections.find((project) => project.id === "plink"),
  muddhas: projectDirections.find((project) => project.id === "muddhas"),
} as const;

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: "plink" | "muddhas" }>();
  const project = slug ? projectBySlug[slug] : undefined;

  if (!project) {
    return <Navigate to="/" replace />;
  }

  usePageMeta(
    `${project.code} | MODERGENCE`,
    project.detailIntro,
    project.path,
  );

  return (
    <main className="mx-auto w-full max-w-[1240px] px-6 pb-16 pt-32 sm:px-8 lg:px-12">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="space-y-6">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            返回首页
          </Link>
          <p className="text-xs uppercase tracking-[0.34em] text-slate-500">{project.code}</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] text-white md:text-7xl">
            {project.titleLabel}
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-300/84 md:text-lg">
            {project.detailHero}
          </p>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-8">
          <div className="flex items-start justify-between gap-4">
            <LogoMark sizeClassName="h-20 w-20 sm:h-24 sm:w-24" />
            <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-slate-300">
              {project.code}
            </span>
          </div>
          <p className="mt-6 text-base leading-8 text-slate-200/84">{project.detailIntro}</p>
        </div>
      </section>

      <section className="mt-16 grid gap-5 md:grid-cols-3">
        {project.detailSections.map((section) => (
          <article
            key={section.title}
            className="rounded-[30px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
          >
            <p className="text-[11px] font-medium tracking-[0.18em] text-slate-500">
              {section.title}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-200/84">{section.body}</p>
          </article>
        ))}
      </section>

      <section className="mt-16 rounded-[36px] border border-white/10 bg-slate-950/45 p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-slate-500">继续了解</p>
            <p className="mt-4 max-w-2xl text-2xl font-medium leading-tight text-white">
              如果你希望围绕 {project.code} 展开合作，可以从首页联系入口与我们建立沟通。
            </p>
          </div>
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px]"
          >
            前往联系合作
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
