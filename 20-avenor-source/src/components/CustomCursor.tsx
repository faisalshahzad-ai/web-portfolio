import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') : null);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        width: label ? 76 : 16,
        height: label ? 76 : 16,
        backgroundColor: label ? '#FFFFFF' : 'transparent',
        border: label ? 'none' : '1.5px solid rgba(255,255,255,0.75)',
        transition: 'width 200ms ease, height 200ms ease, background-color 200ms ease',
      }}
    >
      {label && (
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-black">
          {label}
        </span>
      )}
    </motion.div>
  );
}
