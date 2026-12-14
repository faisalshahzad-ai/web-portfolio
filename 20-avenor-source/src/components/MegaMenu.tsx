import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS, NavItem } from '../data/avenorData';

interface MegaMenuProps {
  activeItem: NavItem | null;
  onClose: () => void;
}

export function MegaMenu({ activeItem, onClose }: MegaMenuProps) {
  return (
    <AnimatePresence>
      {activeItem && (
        <motion.div
          key={activeItem.path}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute left-0 right-0 top-full z-40 border-b backdrop-blur-xl shadow-2xl"
          style={{
            backgroundColor: 'var(--av-header-solid)',
            color: 'var(--av-header-fg)',
            borderColor: 'var(--av-header-border)',
          }}
          role="region"
          aria-label={`${activeItem.label} navigation preview`}
        >
          <div className="mx-auto max-w-[1320px] px-8 py-8 grid grid-cols-12 gap-8 items-stretch">
            <div className="col-span-4 flex flex-col justify-between pr-4 border-r border-current/10">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase opacity-70 mb-2">
                  {activeItem.label} Directory
                </p>
                <h3 className="font-display text-3xl font-medium leading-tight mb-3">
                  {activeItem.label}
                </h3>
                <p className="text-sm leading-relaxed opacity-80">
                  {activeItem.summary}
                </p>
              </div>
              <Link
                to={activeItem.path}
                onClick={onClose}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium av-underline-link w-fit"
              >
                <span>Open {activeItem.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="col-span-4 grid grid-cols-1 gap-2 content-start">
              {(activeItem.subLinks ?? NAV_ITEMS.filter((i) => i.path !== activeItem.path).slice(0, 4).map((i) => ({
                label: i.label,
                path: i.path,
                note: i.summary,
              }))).map((sub) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  onClick={onClose}
                  className="group flex items-center justify-between px-4 py-3 rounded-lg transition-colors duration-200 hover:bg-current/5"
                >
                  <div>
                    <div className="text-sm font-medium">{sub.label}</div>
                    <div className="text-xs opacity-65 mt-0.5">{sub.note}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
                </Link>
              ))}
            </div>

            <div className="col-span-4">
              <Link
                to={activeItem.path}
                onClick={onClose}
                className="group block relative h-48 w-full overflow-hidden rounded-lg bg-black/20"
              >
                <img
                  src={activeItem.previewImage}
                  alt={`${activeItem.label} visual preview`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover av-image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-xs tracking-wide uppercase opacity-90">
                    Featured Preview
                  </span>
                  <span className="text-xs inline-flex items-center gap-1 font-medium">
                    View Page <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
