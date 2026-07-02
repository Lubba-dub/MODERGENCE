import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Send } from "lucide-react";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { brandData, contactChannels } from "@/content/siteContent";
import { useSectionInView } from "@/hooks/useSectionInView";

export function ContactSection() {
  const sectionRef = useSectionInView("contact", 0.3);
  const [copied, setCopied] = useState("");

  async function copyText(value: string) {
    if (!value || value.includes("筹备中")) {
      return;
    }

    await navigator.clipboard.writeText(value);
    setCopied(value);
    window.setTimeout(() => setCopied(""), 1600);
  }

  return (
    <SectionFrame
      id="contact"
      sectionRef={sectionRef}
      eyebrow="联系合作"
      title="欢迎就项目合作与内容沟通与我们联系。"
      description="如果你正在推进 AI 设计制造、手工艺数字身份或相关合作项目，可以通过以下入口与我们建立联系。"
      className="pb-16"
    >
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-cyan-100/75">
            官网入口
          </p>
          <h3 className="mt-4 text-3xl text-white md:text-4xl">{brandData.domain}</h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300/82">
            官网作为统一入口，承接项目沟通、品牌介绍与后续发布。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://${brandData.domain}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px]"
            >
              打开官网
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => copyText(brandData.domain)}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-slate-950/50 px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-200/40 hover:bg-cyan-200/10"
            >
              复制域名
              <Copy className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {contactChannels.map((channel, index) => (
            <motion.div
              key={channel.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="rounded-[28px] border border-white/10 bg-slate-950/45 p-5"
            >
              <p className="text-[11px] font-medium tracking-[0.18em] text-slate-500">
                {channel.label}
              </p>
              <p className="mt-4 text-xl text-white">{channel.value}</p>
              <div className="mt-6 flex gap-3">
                {channel.href ? (
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium tracking-[0.16em] text-slate-200 transition hover:border-white/20 hover:bg-white/5"
                  >
                    打开
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/10 px-4 py-2 text-xs font-medium tracking-[0.16em] text-slate-500">
                    暂未开放
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => copyText(channel.value)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium tracking-[0.16em] text-slate-200 transition hover:border-cyan-200/40 hover:bg-cyan-200/10"
                >
                  复制
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="flex flex-col gap-4 rounded-[30px] border border-cyan-200/10 bg-cyan-200/5 p-6 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-cyan-100/75">
              媒体账号
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-300/82">
              品牌动态与内容更新将发布于小红书账号“模元涌现科技”。
            </p>
          </div>
          <button
            type="button"
            onClick={() => copyText("模元涌现科技")}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-slate-950/50 px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-200/40 hover:bg-cyan-200/10"
          >
            复制媒体账号
            <Send className="h-4 w-4" />
          </button>
        </motion.div>

        {copied ? (
          <div className="text-xs uppercase tracking-[0.3em] text-cyan-100/75">
            已复制: {copied}
          </div>
        ) : null}
      </div>
    </SectionFrame>
  );
}
