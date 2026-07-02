import { motion } from "framer-motion";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { manifestoPoints, signalCards } from "@/content/siteContent";
import { useSectionInView } from "@/hooks/useSectionInView";

export function ManifestoSection() {
  const sectionRef = useSectionInView("manifesto");

  return (
    <SectionFrame
      id="manifesto"
      sectionRef={sectionRef}
      eyebrow="业务原则"
      title="技术服务于作品价值，而不是掩盖作品价值。"
      description="无论是设计制造还是手工艺记录，我们都希望技术提高效率，也保留作品的来源、上下文与可信性。"
    >
      <div className="space-y-6">
        <div className="grid gap-4">
          {manifestoPoints.map((point, index) => (
            <motion.blockquote
              key={point}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="rounded-[30px] border border-white/10 bg-white/[0.03] px-6 py-6 text-lg leading-8 text-slate-100/92 backdrop-blur-xl"
            >
              {point}
            </motion.blockquote>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {signalCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.12 + index * 0.08 }}
              className="rounded-[28px] border border-white/10 bg-slate-950/45 p-5"
            >
              <p className="text-[11px] font-medium tracking-[0.18em] text-slate-500">
                {card.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300/82">{card.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
