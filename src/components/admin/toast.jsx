import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CircleAlert, CircleCheck } from 'lucide-react';

const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const notify = useCallback((message, type = 'success') => {
    clearTimeout(timer.current);
    setToast({ message, type, id: Date.now() });
    timer.current = setTimeout(() => setToast(null), type === 'error' ? 6000 : 2800);
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              role="status"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl border px-4 py-3 text-[15px] ${
                toast.type === 'error'
                  ? 'border-red-400/30 bg-[#2a1618] text-red-100'
                  : 'border-lineStrong bg-surface2 text-ink'
              }`}
            >
              {toast.type === 'error' ? (
                <CircleAlert size={18} className="mt-0.5 shrink-0 text-red-300" />
              ) : (
                <CircleCheck size={18} className="mt-0.5 shrink-0 text-accent" />
              )}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
