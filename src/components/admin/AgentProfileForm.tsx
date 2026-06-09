import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Save, Loader2, Upload, Trash2 } from 'lucide-react';
import { supabase, PROPERTY_IMAGES_BUCKET } from '@/lib/supabase';
import { useAgentProfile } from '@/hooks/useAgentProfile';
import { useToast } from '@/components/ui/Toast';

const schema = z.object({
  name: z.string().min(1, 'שם חובה'),
  title: z.string().nullish(),
  bio: z.string().nullish(),
  phone: z.string().nullish(),
  email: z.string().email('אימייל לא תקין').nullish().or(z.literal('')),
  years_experience: z.coerce.number().int().nonnegative().nullish(),
  deals_closed: z.coerce.number().int().nonnegative().nullish(),
  license_number: z.string().nullish(),
});

type FormValues = z.infer<typeof schema>;

export function AgentProfileForm() {
  const { profile, refetch } = useAgentProfile();
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(profile?.photo_url ?? null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: profile?.name ?? '',
      title: profile?.title ?? '',
      bio: profile?.bio ?? '',
      phone: profile?.phone ?? '',
      email: profile?.email ?? '',
      years_experience: profile?.years_experience ?? null,
      deals_closed: profile?.deals_closed ?? null,
      license_number: profile?.license_number ?? '',
    },
  });

  useEffect(() => {
    if (!profile) return;
    reset({
      name: profile.name ?? '',
      title: profile.title ?? '',
      bio: profile.bio ?? '',
      phone: profile.phone ?? '',
      email: profile.email ?? '',
      years_experience: profile.years_experience ?? null,
      deals_closed: profile.deals_closed ?? null,
      license_number: profile.license_number ?? '',
    });
    setPhotoUrl(profile.photo_url ?? null);
  }, [profile, reset]);

  async function handlePhoto(file: File) {
    setUploading(true);
    try {
      const ext = file.name.split('.').pop() ?? 'jpg';
      const path = `agent/${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from(PROPERTY_IMAGES_BUCKET)
        .upload(path, file, { cacheControl: '3600', upsert: false });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from(PROPERTY_IMAGES_BUCKET).getPublicUrl(path);
      setPhotoUrl(data.publicUrl);
    } catch (e) {
      toast.show(`העלאת תמונה נכשלה: ${e instanceof Error ? e.message : ''}`, 'error');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  async function onSubmit(values: FormValues) {
    setSaving(true);
    const payload = {
      id: 1,
      name: values.name,
      title: values.title || null,
      bio: values.bio || null,
      phone: values.phone || null,
      email: values.email || null,
      photo_url: photoUrl,
      years_experience: values.years_experience ?? null,
      deals_closed: values.deals_closed ?? null,
      license_number: values.license_number || null,
    };
    const { error } = await supabase.from('agent_profile').upsert(payload, { onConflict: 'id' });
    setSaving(false);
    if (error) {
      toast.show(`שמירה נכשלה: ${error.message}`, 'error');
      return;
    }
    toast.show('הפרופיל נשמר', 'success');
    refetch();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-surface p-6 lg:p-8 grid gap-6 md:grid-cols-3">
      <div className="md:col-span-1">
        <p className="field-label">תמונת סוכן</p>
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-ink-border bg-ink-elevated">
          {photoUrl ? (
            <img src={photoUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-cream-dim text-sm">ללא תמונה</div>
          )}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="btn-outline text-xs flex-1"
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            העלה תמונה
          </button>
          {photoUrl && (
            <button
              type="button"
              onClick={() => setPhotoUrl(null)}
              className="btn-outline text-xs text-red-400 hover:border-red-400"
              aria-label="הסר תמונה"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handlePhoto(f);
            }}
          />
        </div>
      </div>

      <div className="md:col-span-2 grid gap-5 sm:grid-cols-2">
        <Field label="שם מלא *" error={errors.name?.message}>
          <input className="field-input" {...register('name')} />
        </Field>
        <Field label="תפקיד / סלוגן">
          <input className="field-input" {...register('title')} />
        </Field>
        <Field label="טלפון">
          <input className="field-input" dir="ltr" {...register('phone')} placeholder="+972501234567" />
        </Field>
        <Field label="אימייל" error={errors.email?.message}>
          <input type="email" className="field-input" dir="ltr" {...register('email')} />
        </Field>
        <Field label="שנות ניסיון">
          <input type="number" className="field-input" {...register('years_experience')} />
        </Field>
        <Field label="עסקאות שנסגרו">
          <input type="number" className="field-input" {...register('deals_closed')} />
        </Field>
        <Field label="מספר רישיון תיווך">
          <input className="field-input" {...register('license_number')} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="ביוגרפיה">
            <textarea rows={5} className="field-input" {...register('bio')} />
          </Field>
        </div>
        <div className="sm:col-span-2 flex justify-end">
          <button type="submit" disabled={saving} className="btn-gold">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            שמור פרופיל
          </button>
        </div>
      </div>
    </form>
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
