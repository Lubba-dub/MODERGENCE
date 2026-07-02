import { footerNote } from "@/content/siteContent";

export function Footer() {
  return (
    <footer className="mx-auto mt-10 w-full max-w-[1280px] px-6 pb-10 sm:px-8 lg:px-12">
      <div className="rounded-[32px] border border-white/10 bg-white/[0.03] px-6 py-8 text-sm text-slate-400 backdrop-blur md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-[11px] font-medium tracking-[0.22em] text-slate-500">
              MODERGENCE
            </p>
            <p className="max-w-2xl leading-7 text-slate-300/80">{footerNote}</p>
          </div>
          <div className="space-y-1 text-left md:text-right">
            <p className="text-slate-200">北京模元涌现科技有限公司</p>
            <p>© 2026 MODERGENCE. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
