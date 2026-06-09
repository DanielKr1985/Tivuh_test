import { useState } from 'react';
import { Award, Briefcase, Phone } from 'lucide-react';
import { useAgentProfile } from '@/hooks/useAgentProfile';
import { useReveal } from '@/hooks/useReveal';
import { ContactModal } from '@/components/ui/ContactModal';
import { formatNumber } from '@/lib/utils';

export function AgentBio() {
  const { profile } = useAgentProfile();
  const [open, setOpen] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="bg-ink-surface border-y border-ink-border">
      <div ref={ref} className="reveal container-px mx-auto max-w-7xl py-24 sm:py-32 grid gap-12 lg:grid-cols-2 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-3xl border border-ink-border bg-ink-elevated">
            {profile?.photo_url ? (
              <img
                src={profile.photo_url}
                alt={profile.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-cream-dim">
                <span className="text-sm">תמונת סוכן</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/20" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden lg:block h-28 w-28 rounded-2xl bg-gold-gradient opacity-80" aria-hidden="true" />
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">מי אני</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-cream mb-4 text-balance">
            {profile?.name || 'הסוכן שלך'}
          </h2>
          {profile?.title && (
            <p className="text-gold text-lg mb-6">{profile.title}</p>
          )}
          <p className="text-cream-muted text-lg leading-relaxed whitespace-pre-line">
            {profile?.bio ||
              'מקצוען מנוסה בעולם הנדל״ן הישראלי, מתמחה בליווי לקוחות בעסקאות יוקרה. ניסיון רב־שנים, רשת קשרים ענפה, ויחס אישי לכל לקוח ולקוחה.'}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <Stat
              icon={<Briefcase className="h-5 w-5" />}
              label="שנות ניסיון"
              value={profile?.years_experience}
            />
            <Stat
              icon={<Award className="h-5 w-5" />}
              label="עסקאות שנסגרו"
              value={profile?.deals_closed}
            />
          </div>

          <div className="mt-10">
            <button onClick={() => setOpen(true)} className="btn-gold">
              <Phone className="h-4 w-4" />
              <span>דברו איתי</span>
            </button>
          </div>
        </div>
      </div>

      <ContactModal open={open} onClose={() => setOpen(false)} title="יצירת קשר" />
    </section>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | null | undefined;
}) {
  return (
    <div className="card-surface px-5 py-6">
      <div className="flex items-center gap-2 text-gold mb-2">{icon}<span className="text-xs uppercase tracking-wider">{label}</span></div>
      <div className="font-heading text-3xl text-cream">{value != null ? `${formatNumber(value)}+` : '—'}</div>
    </div>
  );
}
