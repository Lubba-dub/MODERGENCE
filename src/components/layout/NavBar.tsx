import { ArrowUpRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { LogoMark } from "@/components/brand/LogoMark";
import { navItems } from "@/content/siteContent";
import { cn } from "@/lib/utils";
import { useExperienceStore } from "@/store/useExperienceStore";

export function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeSection = useExperienceStore((state) => state.activeSection);

  function scrollToId(id: string) {
    if (location.pathname !== "/") {
      navigate({ pathname: "/", hash: `#${id}` });
      return;
    }

    const element = document.getElementById(id);

    if (!element) {
      return;
    }

    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="pointer-events-auto mx-auto flex max-w-[1320px] items-center justify-between gap-6 rounded-full border border-white/12 bg-slate-950/70 px-4 py-3 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl">
        <button
          type="button"
          onClick={() => {
            if (location.pathname !== "/") {
              navigate("/");
              return;
            }

            scrollToId("hero");
          }}
          className="flex items-center gap-4 rounded-full px-2 py-1 text-left transition hover:bg-white/5"
          aria-label="回到首页"
        >
          <LogoMark sizeClassName="h-16 w-16" />
          <span className="hidden min-w-0 sm:block">
            <span className="block text-xs font-medium tracking-[0.32em] text-slate-400">
              MODERGENCE
            </span>
            <span className="mt-1 block truncate text-sm font-medium text-slate-100">
              北京模元涌现科技有限公司
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToId(item.id)}
              className={cn(
                "rounded-full px-4 py-2.5 text-[12px] font-medium tracking-[0.18em] text-slate-300 transition",
                activeSection === item.id
                  ? "bg-white text-slate-950"
                  : "hover:bg-white/5 hover:text-white",
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => scrollToId("contact")}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-2.5 text-[12px] font-medium tracking-[0.18em] text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-200/15"
        >
          联系合作
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
