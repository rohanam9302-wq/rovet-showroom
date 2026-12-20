import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const Toast: React.FC = () => {
  const { toast, dismissToast, openBag } = useCart();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-6 left-1/2 z-[90] flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-full border border-[#1E78FF]/75 bg-[#151517]/95 px-4 py-3 shadow-[0_14px_45px_rgba(0,0,0,0.9),0_0_28px_rgba(30, 120, 255,0.3)] backdrop-blur-xl"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E78FF] text-[#F4F1ED]">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span className="flex-1 truncate font-mono text-[11px] text-[#F4F1ED]">
            {toast}
          </span>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openBag();
            }}
            className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-[#1E78FF] hover:underline"
          >
            VIEW
          </button>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-[#999999] hover:text-[#F4F1ED]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
