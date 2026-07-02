import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { QuestionSection } from "@/components/sections/QuestionSection";
import { ValueChainSection } from "@/components/sections/ValueChainSection";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Home() {
  const location = useLocation();

  usePageMeta(
    "模元涌现 MODERGENCE | 北京模元涌现科技有限公司",
    "MODERGENCE 探索 AI 设计制造与手工艺数字存证如何连接数字创意、实体作品与长期价值。",
    "/",
  );

  useEffect(() => {
    const hash = location.hash.replace("#", "");

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.hash]);

  return (
    <main className="relative overflow-hidden">
      <HeroSection />
      <QuestionSection />
      <ProjectsSection />
      <ValueChainSection />
      <ManifestoSection />
      <ContactSection />
    </main>
  );
}
