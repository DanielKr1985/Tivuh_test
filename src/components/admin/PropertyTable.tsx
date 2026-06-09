import { useState } from 'react';
import { Pencil, Trash2, Star, RotateCw } from 'lucide-react';
import type { Property, PropertyStatus } from '@/types';
import { formatPrice, statusLabel } from '@/lib/utils';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/components/ui/Toast';

interface Props {
  properties: Property[];
  onEdit: (p: Property) => void;
  onChanged?: () => void;
}

export function PropertyTable({ properties, onEdit, onChanged }: Props) {
  const toast = useToast();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  async function setStatus(p: Property, status: PropertyStatus) {
    setBusyId(p.id);
    const { error } = await supabase.from('properties').update({ status }).eq('id', p.id);
    setBusyId(null);
    if (error) {
      toast.show(`עדכון סטטוס נכשל: ${error.message}`, 'error');
      return;
    }
    toast.show('הסטטוס עודכן', 'success');
    onChanged?.();
  }

  async function toggleFeatured(p: Property) {
    setBusyId(p.id);
    const { error } = await supabase
      .from('properties')
      .update({ is_featured: !p.is_featured })
      .eq('id', p.id);
    setBusyId(null);
    if (error) {
      toast.show(`עדכון נכשל: ${error.message}`, 'error');
      return;
    }
    onChanged?.();
  }

  async function remove(p: Property) {
    setBusyId(p.id);
    const { error } = await supabase.from('properties').delete().eq('id', p.id);
    setBusyId(null);
    setConfirmId(null);
    if (error) {
      toast.show(`מחיקה נכשלה: ${error.message}`, 'error');
      return;
    }
    toast.show('הנכס נמחק', 'success');
    onChanged?.();
  }

  if (properties.length === 0) {
    return (
      <div className="card-surface p-12 text-center text-cream-muted">
        אין נכסים. לחץ "הוסף נכס חדש" כדי להתחיל.
      </div>
    );
  }

  return (
    <div className="card-surface overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-ink-elevated text-cream-muted">
          <tr>
            <Th>תמונה</Th>
            <Th>כותרת</Th>
            <Th>עיר</Th>
            <Th>מחיר</Th>
            <Th>סטטוס</Th>
            <Th>מובחר</Th>
            <Th className="text-left">פעולות</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-border">
          {properties.map((p) => (
            <tr key={p.id} className="hover:bg-ink-elevated/50">
              <Td>
                {p.images?.[0] ? (
                  <img
                    src={p.images[0]}
                    alt=""
                    className="h-12 w-16 rounded-md object-cover"
                  />
                ) : (
                  <div className="h-12 w-16 rounded-md bg-ink-elevated" />
                )}
              </Td>
              <Td className="text-cream max-w-xs"><span className="line-clamp-1">{p.title}</span></Td>
              <Td className="text-cream-muted">{p.city}</Td>
              <Td className="text-gold whitespace-nowrap">{formatPrice(p.price)}</Td>
              <Td>
                <select
                  className="bg-ink-surface border border-ink-border rounded-md px-2 py-1 text-xs text-cream"
                  value={p.status}
                  onChange={(e) => setStatus(p, e.target.value as PropertyStatus)}
                  disabled={busyId === p.id}
                >
                  <option value="active">{statusLabel('active')}</option>
                  <option value="pending">{statusLabel('pending')}</option>
                  <option value="sold">{statusLabel('sold')}</option>
                </select>
              </Td>
              <Td>
                <button
                  type="button"
                  onClick={() => toggleFeatured(p)}
                  disabled={busyId === p.id}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-md ${
                    p.is_featured ? 'text-gold bg-ink-elevated' : 'text-cream-dim hover:text-gold'
                  }`}
                  aria-label="הפוך למובחר"
                >
                  <Star className={`h-4 w-4 ${p.is_featured ? 'fill-current' : ''}`} />
                </button>
              </Td>
              <Td>
                <div className="flex items-center gap-1 justify-end">
                  <button
                    type="button"
                    onClick={() => onEdit(p)}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-ink-border px-2 text-xs text-cream hover:border-gold hover:text-gold"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    עריכה
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmId(p.id)}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-ink-border px-2 text-xs text-red-400 hover:border-red-400"
                  >
                    {busyId === p.id ? <RotateCw className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                    מחק
                  </button>
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </table>

      {confirmId && (
        <ConfirmDialog
          message="האם למחוק את הנכס לצמיתות?"
          onConfirm={() => {
            const p = properties.find((x) => x.id === confirmId);
            if (p) remove(p);
          }}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}

function Th({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <th className={`px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider ${className ?? ''}`}>
      {children}
    </th>
  );
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 align-middle ${className ?? ''}`}>{children}</td>;
}

function ConfirmDialog({
  message,
  onConfirm,
  onCancel,
}: {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onCancel}
    >
      <div className="card-surface p-6 w-[min(380px,calc(100vw-2rem))]" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg text-cream mb-3">אישור מחיקה</h3>
        <p className="text-sm text-cream-muted mb-6">{message}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="btn-outline text-xs">ביטול</button>
          <button onClick={onConfirm} className="btn bg-red-500 text-white hover:bg-red-400 text-xs">מחק</button>
        </div>
      </div>
    </div>
  );
}
