import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const DepthIndicator = () => {
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      setDepth(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2">
      <div className="w-1 h-32 rounded-full bg-muted/30 relative overflow-hidden">
        <motion.div
          className="absolute bottom-0 w-full rounded-full bg-primary"
          style={{ height: `${depth}%` }}
          transition={{ type: "spring", stiffness: 100 }}
        />
      </div>
      <span className="font-display text-[10px] text-primary/70">
        {Math.round(depth * 3.6)}m
      </span>
    </div>
  );
};

export default DepthIndicator;
