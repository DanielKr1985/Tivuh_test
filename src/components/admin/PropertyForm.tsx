import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Save, Loader2 } from 'lucide-react';
import type { Property, PropertyType, PropertyStatus } from '@/types';
import { supabase } from '@/lib/supabase';
import { ImageUploader } from './ImageUploader';
import { useToast } from '@/components/ui/Toast';

const PROPERTY_TYPES = ['דירה', 'בית פרטי', 'פנטהאוז', 'קוטג', 'גג', 'מסחרי'] as const;
const STATUSES = ['active', 'sold', 'pending'] as const;

const schema = z.object({
  title: z.string().min(2, 'כותרת חובה'),
  description: z.string().nullish(),
  price: z.coerce.number().nonnegative('מחיר לא תקין'),
  city: z.string().min(1, 'עיר חובה'),
  neighborhood: z.string().nullish(),
  rooms: z.coerce.number().nullish(),
  floor: z.coerce.number().int().nullish(),
  size_sqm: z.coerce.number().nullish(),
  property_type: z.enum(PROPERTY_TYPES).nullish(),
  status: z.enum(STATUSES).default('active'),
  is_featured: z.boolean().default(false),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onClose: () => void;
  initial?: Property | null;
  onSaved?: () => void;
}

export function PropertyForm({ open, onClose, initial, onSaved }: Props) {
  const toast = useToast();
  const [images, setImages] = useState<string[]>(initial?.images ?? []);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: initial?.title ?? '',
      description: initial?.description ?? '',
      price: initial?.price ?? 0,
      city: initial?.city ?? '',
      neighborhood: initial?.neighborhood ?? '',
      rooms: initial?.rooms ?? null,
      floor: initial?.floor ?? null,
      size_sqm: initial?.size_sqm ?? null,
      property_type: initial?.property_type ?? null,
      status: initial?.status ?? 'active',
      is_featured: initial?.is_featured ?? false,
    },
  });

  useEffect(() => {
    if (!open) return;
    setImages(initial?.images ?? []);
    reset({
      title: initial?.title ?? '',
      description: initial?.description ?? '',
      price: initial?.price ?? 0,
      city: initial?.city ?? '',
      neighborhood: initial?.neighborhood ?? '',
      rooms: initial?.rooms ?? null,
      floor: initial?.floor ?? null,
      size_sqm: initial?.size_sqm ?? null,
      property_type: initial?.property_type ?? null,
      status: initial?.status ?? 'active',
      is_featured: initial?.is_featured ?? false,
    });
  }, [open, initial, reset]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  async function onSubmit(values: FormValues) {
    setSaving(true);
    const payload = {
      title: values.title,
      description: values.description ?? null,
      price: values.price,
      city: values.city,
      neighborhood: values.neighborhood ?? null,
      rooms: values.rooms ?? null,
      floor: values.floor ?? null,
      size_sqm: values.size_sqm ?? null,
      property_type: (values.property_type as PropertyType | null) ?? null,
      status: values.status as PropertyStatus,
      is_featured: values.is_featured,
      images,
    };

    let error;
    if (initial?.id) {
      ({ error } = await supabase.from('properties').update(payload).eq('id', initial.id));
    } else {
      ({ error } = await supabase.from('properties').insert(payload));
    }
    setSaving(false);

    if (error) {
      toast.show(`שמירה נכשלה: ${error.message}`, 'error');
      return;
    }
    toast.show(initial ? 'הנכס עודכן בהצלחה' : 'הנכס נוסף בהצלחה', 'success');
    onSaved?.();
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-form-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center overflow-y-auto py-10 animate-fade-in"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        onClick={(e) => e.stopPropagation()}
        className="card-surface w-[min(900px,calc(100vw-2rem))] p-8 animate-fade-up"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 id="property-form-title" className="font-heading text-2xl text-cream">
            {initial ? 'עריכת נכס' : 'הוספת נכס חדש'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירה"
            className="text-cream-muted hover:text-cream"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="כותרת *" error={errors.title?.message}>
            <input className="field-input" {...register('title')} />
          </Field>
          <Field label="עיר *" error={errors.city?.message}>
            <input className="field-input" {...register('city')} />
          </Field>
          <Field label="שכונה">
            <input className="field-input" {...register('neighborhood')} />
          </Field>
          <Field label="מחיר (₪) *" error={errors.price?.message}>
            <input type="number" min={0} step="1000" className="field-input" {...register('price')} />
          </Field>
          <Field label="חדרים">
            <input type="number" step="0.5" className="field-input" {...register('rooms')} />
          </Field>
          <Field label="קומה">
            <input type="number" className="field-input" {...register('floor')} />
          </Field>
          <Field label="גודל (מ״ר)">
            <input type="number" step="0.1" className="field-input" {...register('size_sqm')} />
          </Field>
          <Field label="סוג נכס">
            <select className="field-input" {...register('property_type')} defaultValue={initial?.property_type ?? ''}>
              <option value="">—</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field label="סטטוס">
            <select className="field-input" {...register('status')}>
              <option value="active">פעיל (למכירה)</option>
              <option value="pending">בתהליך</option>
              <option value="sold">נמכר</option>
            </select>
          </Field>
          <div className="flex items-center gap-3 pt-7">
            <Controller
              name="is_featured"
              control={control}
              render={({ field }) => (
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="h-5 w-5 rounded border-ink-border bg-ink-surface text-gold focus:ring-gold"
                    checked={!!field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                  <span className="text-cream">סמן כנכס מובחר</span>
                </label>
              )}
            />
          </div>
        </div>

        <div className="mt-5">
          <Field label="תיאור">
            <textarea rows={5} className="field-input" {...register('description')} />
          </Field>
        </div>

        <div className="mt-6">
          <p className="field-label">תמונות הנכס</p>
          <ImageUploader value={images} onChange={setImages} />
        </div>

        <div className="mt-8 flex items-center justify-end gap-3">
          <button type="button" onClick={onClose} className="btn-outline">
            ביטול
          </button>
          <button type="submit" disabled={saving} className="btn-gold">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {initial ? 'שמור שינויים' : 'שמור נכס'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
