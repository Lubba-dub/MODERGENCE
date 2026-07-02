import { motion } from "framer-motion";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { valueChain } from "@/content/siteContent";
import { useSectionInView } from "@/hooks/useSectionInView";

export function ValueChainSection() {
  const sectionRef = useSectionInView("chain");

  return (
    <SectionFrame
      id="chain"
      sectionRef={sectionRef}
      eyebrow="流程"
      title="从想法到实体，再到可验证的价值记录。"
      description="两条业务线虽然路径不同，但都围绕同一条链路展开：生成、落地、记录与流转。"
    >
      <div className="relative">
        <div className="absolute left-[15px] top-0 h-full w-px bg-gradient-to-b from-cyan-300/0 via-cyan-200/45 to-amber-200/0" />
        <div className="space-y-8">
          {valueChain.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="relative pl-12"
            >
              <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-950 text-[11px] tracking-[0.24em] text-slate-200">
                {step.label}
              </span>
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
                <h3 className="text-xl text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300/85">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
