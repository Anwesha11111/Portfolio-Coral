import { motion } from "framer-motion";
import type { CoralInfo, CoralCategory } from "@/data/projects";
import { playSonarPing } from "@/lib/sounds";

const colorMap: Record<CoralCategory, string> = {
  systems: "hsl(200, 100%, 55%)",
  web: "hsl(330, 80%, 65%)",
  research: "hsl(45, 100%, 55%)",
  embedded: "hsl(150, 60%, 45%)",
  ai: "hsl(270, 70%, 60%)",
  bonus: "hsl(15, 90%, 55%)",
};

interface CoralWebShortcutsProps {
  corals: CoralInfo[];
}

const CoralWebShortcuts = ({ corals }: CoralWebShortcutsProps) => {
  const scrollTo = (id: string) => {
    playSonarPing();
    const el = document.getElementById(`coral-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-0">
      {corals.map((coral, i) => (
        <div key={coral.id} className="flex flex-col items-center">
          {/* Node */}
          <motion.button
            whileHover={{ scale: 1.4 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scrollTo(coral.id)}
            className="relative w-8 h-8 rounded-full flex items-center justify-center cursor-none transition-all group"
            style={{
              background: `radial-gradient(circle, ${colorMap[coral.id]}33, transparent)`,
              border: `1.5px solid ${colorMap[coral.id]}66`,
            }}
            title={coral.name}
          >
            <span className="text-xs">{coral.icon}</span>
            {/* Tooltip */}
            <span
              className="absolute left-10 whitespace-nowrap text-[10px] font-display opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none px-2 py-1 rounded bg-card/90 border border-border backdrop-blur-sm"
              style={{ color: colorMap[coral.id] }}
            >
              {coral.name}
            </span>
          </motion.button>

          {/* Web line connecting to next */}
          {i < corals.length - 1 && (
            <div className="relative w-px h-6">
              <svg width="10" height="24" viewBox="0 0 10 24" className="absolute -left-[4.5px] top-0">
                <motion.path
                  d="M5 0 Q 2 12 5 24"
                  stroke={colorMap[coral.id]}
                  strokeWidth="0.8"
                  fill="none"
                  strokeOpacity={0.3}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                />
                {/* Glow thread */}
                <motion.path
                  d="M5 0 Q 8 12 5 24"
                  stroke={colorMap[corals[i + 1].id]}
                  strokeWidth="0.5"
                  fill="none"
                  strokeOpacity={0.2}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 + 0.1 }}
                />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CoralWebShortcuts;
