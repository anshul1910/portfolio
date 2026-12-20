import { useEffect, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

interface CountUpProps {
  /** A value such as "150+", "8" or "1.5+". The number counts up; the rest stays. */
  value: string;
  delay?: number;
  duration?: number;
}

export default function CountUp({
  value,
  delay = 0.5,
  duration = 1.1,
}: CountUpProps) {
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const end = match ? parseFloat(match[1]) : 0;
  const decimals = match?.[1].split(".")[1]?.length ?? 0;
  const suffix = match?.[2] ?? "";
  const [shown, setShown] = useState(end);

  useEffect(() => {
    if (reduce || !match) return;
    setShown(0);
    const controls = animate(0, end, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(v),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduce]);

  if (!match) return <>{value}</>;
  return (
    <>
      {shown.toFixed(decimals)}
      {suffix}
    </>
  );
}
