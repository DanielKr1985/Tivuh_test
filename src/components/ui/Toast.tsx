import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type ToastVariant = 'success' | 'error' | 'info';
interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastCtx {
  show: (message: string, variant?: ToastVariant) => void;
}

const Ctx = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const show = useCallback((message: string, variant: ToastVariant = 'info') => {
    const id = Date.now() + Math.random();
    setItems((arr) => [...arr, { id, message, variant }]);
    window.setTimeout(() => {
      setItems((arr) => arr.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  return (
    <Ctx.Provider value={{ show }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 space-y-2 max-w-sm" aria-live="polite">
        {items.map((t) => (
          <ToastView key={t.id} item={t} onClose={() => setItems((arr) => arr.filter((x) => x.id !== t.id))} />
        ))}
      </div>
    </Ctx.Provider>
  );
}

function ToastView({ item, onClose }: { item: ToastItem; onClose: () => void }) {
  return (
    <div
      className={cn(
        'card-surface flex items-start gap-3 p-4 animate-fade-up',
        item.variant === 'success' && 'border-emerald-500/40',
        item.variant === 'error' && 'border-red-500/40'
      )}
    >
      {item.variant === 'success' ? (
        <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5" />
      ) : item.variant === 'error' ? (
        <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />
      ) : (
        <CheckCircle2 className="h-5 w-5 text-gold mt-0.5" />
      )}
      <p className="text-sm text-cream flex-1">{item.message}</p>
      <button onClick={onClose} aria-label="סגור" className="text-cream-muted hover:text-cream">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function useToast() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}

