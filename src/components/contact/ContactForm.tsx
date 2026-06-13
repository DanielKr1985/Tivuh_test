import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const schema = z.object({
  name: z.string().min(2, 'יש להזין שם'),
  phone: z
    .string()
    .min(7, 'מספר טלפון לא תקין')
    .regex(/^[\d\-\+\s\(\)]+$/, 'מספר טלפון לא תקין'),
  email: z.string().email('אימייל לא תקין').optional().or(z.literal('')),
  message: z.string().min(5, 'נא לכתוב הודעה קצרה'),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', email: '', message: '' },
  });

  async function onSubmit(values: FormValues) {
    setSending(true);
    setError(null);
    const { error: err } = await supabase.from('contact_messages').insert({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email?.trim() || null,
      message: values.message.trim(),
    });
    setSending(false);
    if (err) {
      setError('שליחת ההודעה נכשלה. נסה שוב מאוחר יותר.');
      return;
    }
    setSent(true);
    reset();
  }

  if (sent) {
    return (
      <div className="card-surface p-8 text-center animate-fade-up">
        <div className="mx-auto h-14 w-14 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-4">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-heading text-2xl text-cream mb-2">תודה רבה!</h3>
        <p className="text-cream-muted">
          ההודעה נשלחה בהצלחה. אחזור אליך בהקדם האפשרי.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="btn-outline mt-6 text-xs"
        >
          שלח הודעה נוספת
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-surface p-6 lg:p-8 space-y-5">
      <div>
        <h3 className="font-heading text-2xl text-cream">השאירו פרטים</h3>
        <p className="text-sm text-cream-muted mt-1">
          אחזור אליכם בהקדם בערוץ שתבחרו.
        </p>
      </div>

      <Field label="שם מלא *" error={errors.name?.message}>
        <input
          className="field-input"
          autoComplete="name"
          {...register('name')}
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="טלפון *" error={errors.phone?.message}>
          <input
            type="tel"
            dir="ltr"
            className="field-input"
            autoComplete="tel"
            placeholder="050-1234567"
            {...register('phone')}
          />
        </Field>
        <Field label="אימייל" error={errors.email?.message}>
          <input
            type="email"
            dir="ltr"
            className="field-input"
            autoComplete="email"
            {...register('email')}
          />
        </Field>
      </div>

      <Field label="הודעה *" error={errors.message?.message}>
        <textarea
          rows={5}
          className="field-input resize-none"
          placeholder="מה אתם מחפשים? מתי הכי נוח לחזור אליכם?"
          {...register('message')}
        />
      </Field>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
          {error}
        </div>
      )}

      <button type="submit" disabled={sending} className="btn-gold w-full">
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {sending ? 'שולח…' : 'שליחה'}
      </button>

      <p className="text-xs text-cream-dim text-center">
        בשליחת הטופס אני מסכים/ה שיצרו איתי קשר בנושא נכסים.
      </p>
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
