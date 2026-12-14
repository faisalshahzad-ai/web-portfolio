import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { PageThemeKey } from '../data/avenorData';

interface PageShellProps {
  theme: PageThemeKey;
  children: React.ReactNode;
}

export function PageShell({ theme, children }: PageShellProps) {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <motion.main
      data-theme={theme}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen w-full overflow-x-clip transition-colors duration-500"
      style={{
        backgroundColor: 'var(--av-bg)',
        color: 'var(--av-fg)',
      }}
    >
      {children}
    </motion.main>
  );
}
