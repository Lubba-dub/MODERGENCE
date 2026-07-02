import { useEffect, useRef } from "react";
import { useExperienceStore } from "@/store/useExperienceStore";

export function useSectionInView(sectionId: string, threshold = 0.45) {
  const ref = useRef<HTMLElement | null>(null);
  const setActiveSection = useExperienceStore((state) => state.setActiveSection);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection(sectionId);
        }
      },
      {
        threshold,
        rootMargin: "-10% 0px -10% 0px",
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [sectionId, setActiveSection, threshold]);

  return ref;
}
