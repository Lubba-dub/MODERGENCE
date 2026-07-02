import { motion, useReducedMotion } from "framer-motion";
import { useExperienceStore } from "@/store/useExperienceStore";

const sectionThemes = {
  hero: {
    aura: "linear-gradient(180deg, #020617 0%, #020617 46%, #060816 100%)",
    orbA:
      "radial-gradient(circle at 30% 30%, rgba(103,232,249,0.34), rgba(14,165,233,0.08) 42%, transparent 72%)",
    orbB:
      "radial-gradient(circle at 50% 50%, rgba(251,191,36,0.22), rgba(245,158,11,0.06) 44%, transparent 74%)",
    orbC:
      "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.12), rgba(148,163,184,0.03) 48%, transparent 78%)",
    orbAPosition: { x: -20, y: -18, scale: 1.02, opacity: 0.82 },
    orbBPosition: { x: 10, y: -10, scale: 0.94, opacity: 0.65 },
    orbCPosition: { x: -6, y: 8, scale: 1.1, opacity: 0.42 },
    gridOpacity: 0.16,
  },
  question: {
    aura: "linear-gradient(180deg, #020617 0%, #04101e 45%, #07111f 100%)",
    orbA:
      "radial-gradient(circle at 35% 35%, rgba(56,189,248,0.24), rgba(14,165,233,0.06) 44%, transparent 76%)",
    orbB:
      "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.18), rgba(8,145,178,0.05) 48%, transparent 76%)",
    orbC:
      "radial-gradient(circle at 40% 40%, rgba(255,255,255,0.08), rgba(148,163,184,0.03) 52%, transparent 80%)",
    orbAPosition: { x: -10, y: -6, scale: 0.96, opacity: 0.72 },
    orbBPosition: { x: 18, y: 2, scale: 1.02, opacity: 0.55 },
    orbCPosition: { x: 0, y: 14, scale: 1.05, opacity: 0.36 },
    gridOpacity: 0.13,
  },
  projects: {
    aura: "linear-gradient(180deg, #020617 0%, #06101b 42%, #071320 100%)",
    orbA:
      "radial-gradient(circle at 34% 34%, rgba(34,211,238,0.28), rgba(6,182,212,0.06) 46%, transparent 74%)",
    orbB:
      "radial-gradient(circle at 45% 45%, rgba(255,255,255,0.11), rgba(148,163,184,0.03) 46%, transparent 76%)",
    orbC:
      "radial-gradient(circle at 50% 50%, rgba(251,191,36,0.14), rgba(245,158,11,0.04) 44%, transparent 76%)",
    orbAPosition: { x: -26, y: 2, scale: 1.08, opacity: 0.74 },
    orbBPosition: { x: 8, y: -6, scale: 0.88, opacity: 0.52 },
    orbCPosition: { x: 18, y: 18, scale: 1.12, opacity: 0.3 },
    gridOpacity: 0.12,
  },
  chain: {
    aura: "linear-gradient(180deg, #020617 0%, #0b1220 44%, #0d1223 100%)",
    orbA:
      "radial-gradient(circle at 30% 30%, rgba(250,204,21,0.22), rgba(217,119,6,0.06) 44%, transparent 76%)",
    orbB:
      "radial-gradient(circle at 50% 50%, rgba(103,232,249,0.22), rgba(14,165,233,0.04) 46%, transparent 74%)",
    orbC:
      "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.09), rgba(148,163,184,0.03) 48%, transparent 78%)",
    orbAPosition: { x: -18, y: -2, scale: 0.98, opacity: 0.66 },
    orbBPosition: { x: 24, y: -16, scale: 1.06, opacity: 0.58 },
    orbCPosition: { x: -8, y: 16, scale: 1.14, opacity: 0.28 },
    gridOpacity: 0.11,
  },
  manifesto: {
    aura: "linear-gradient(180deg, #020617 0%, #08101d 40%, #0b1321 100%)",
    orbA:
      "radial-gradient(circle at 32% 32%, rgba(103,232,249,0.2), rgba(14,165,233,0.05) 42%, transparent 74%)",
    orbB:
      "radial-gradient(circle at 50% 50%, rgba(251,191,36,0.18), rgba(245,158,11,0.04) 44%, transparent 74%)",
    orbC:
      "radial-gradient(circle at 45% 45%, rgba(255,255,255,0.08), rgba(148,163,184,0.03) 48%, transparent 80%)",
    orbAPosition: { x: -8, y: 8, scale: 1.08, opacity: 0.58 },
    orbBPosition: { x: 18, y: -4, scale: 0.94, opacity: 0.44 },
    orbCPosition: { x: -18, y: -10, scale: 1.06, opacity: 0.3 },
    gridOpacity: 0.1,
  },
  contact: {
    aura: "linear-gradient(180deg, #020617 0%, #06111a 38%, #090f1e 100%)",
    orbA:
      "radial-gradient(circle at 34% 34%, rgba(103,232,249,0.26), rgba(14,165,233,0.06) 44%, transparent 76%)",
    orbB:
      "radial-gradient(circle at 50% 50%, rgba(250,204,21,0.2), rgba(245,158,11,0.05) 46%, transparent 76%)",
    orbC:
      "radial-gradient(circle at 45% 45%, rgba(255,255,255,0.1), rgba(148,163,184,0.03) 50%, transparent 82%)",
    orbAPosition: { x: -24, y: -12, scale: 1.02, opacity: 0.72 },
    orbBPosition: { x: 20, y: 10, scale: 1.08, opacity: 0.54 },
    orbCPosition: { x: 6, y: -18, scale: 0.92, opacity: 0.34 },
    gridOpacity: 0.12,
  },
} as const;

export function AmbientBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const activeSection = useExperienceStore((state) => state.activeSection);
  const theme = sectionThemes[activeSection as keyof typeof sectionThemes] ?? sectionThemes.hero;
  const duration = prefersReducedMotion ? 0.01 : 1.8;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        key={`aura-${activeSection}`}
        aria-hidden="true"
        className="absolute inset-0"
        initial={{ opacity: 0.72 }}
        animate={{ opacity: 1 }}
        transition={{ duration, ease: "easeOut" }}
        style={{ background: theme.aura }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute -left-[14vw] top-[-12vh] h-[42rem] w-[42rem] rounded-full blur-[110px] md:h-[52rem] md:w-[52rem]"
        style={{ background: theme.orbA }}
        animate={theme.orbAPosition}
        transition={{ duration: duration + 0.4, ease: "easeOut" }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute right-[-16vw] top-[8vh] h-[34rem] w-[34rem] rounded-full blur-[110px] md:h-[46rem] md:w-[46rem]"
        style={{ background: theme.orbB }}
        animate={theme.orbBPosition}
        transition={{ duration: duration + 0.6, ease: "easeOut" }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute left-[20vw] top-[42vh] h-[24rem] w-[24rem] rounded-full blur-[90px] md:h-[30rem] md:w-[30rem]"
        style={{ background: theme.orbC }}
        animate={theme.orbCPosition}
        transition={{ duration: duration + 0.8, ease: "easeOut" }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        animate={{ opacity: theme.gridOpacity }}
        transition={{ duration, ease: "easeOut" }}
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(circle at center, black, transparent 78%)",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "100% 10px",
          maskImage: "radial-gradient(circle at center, black, transparent 84%)",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0,_rgba(2,6,23,0.12)_44%,_rgba(2,6,23,0.96)_100%)]" />
    </div>
  );
}
