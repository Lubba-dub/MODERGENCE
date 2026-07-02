import { motion } from "framer-motion";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { useSectionInView } from "@/hooks/useSectionInView";

export function QuestionSection() {
  const sectionRef = useSectionInView("question");

  return (
    <SectionFrame
      id="question"
      sectionRef={sectionRef}
      eyebrow="简介"
      title="两个方向，分别通向制造与器物。"
      description="PLINK 更接近设计与制造，MUDDHAS 更接近器物与记忆。它们都在回应作品落地之后如何继续被理解与保存。"
    >
      <div className="grid gap-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="rounded-[32px] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl"
        >
            <p className="text-[11px] font-medium tracking-[0.18em] text-slate-500">
              MODERGENCE
          </p>
          <p className="mt-5 text-2xl leading-tight text-white md:text-3xl">
              技术可以加快生产，但真正留下来的，往往不是速度本身。
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="rounded-[28px] border border-white/8 bg-slate-950/45 p-6"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-cyan-100/75">PLINK</p>
            <p className="mt-4 text-sm leading-7 text-slate-300/82">
              让数字设计更顺畅地进入 3D 打印与实体制造。
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="rounded-[28px] border border-white/8 bg-slate-950/45 p-6"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-amber-100/75">
              MUDDHAS
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300/82">
              让手工艺的身份、故事与来源被更自然地保存下来。
            </p>
          </motion.div>
        </div>
      </div>
    </SectionFrame>
  );
}
