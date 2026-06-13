import { Phone, Mail, MessageCircle, Award, Briefcase, MapPin } from 'lucide-react';
import { useAgentProfile } from '@/hooks/useAgentProfile';
import { whatsappLink, formatNumber } from '@/lib/utils';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ContactForm } from '@/components/contact/ContactForm';

export function ContactPage() {
  const { profile, loading } = useAgentProfile();

  return (
    <div className="container-px mx-auto max-w-5xl pt-28 pb-20">
      <header className="mb-12 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">צור קשר</p>
        <h1 className="font-heading text-4xl sm:text-5xl text-cream">בואו נדבר</h1>
        <p className="mt-3 text-cream-muted max-w-xl mx-auto">
          זמין/ה לכל שאלה — בוואטסאפ, בטלפון או באימייל. אחזיר תשובה אישית בהקדם.
        </p>
      </header>

      {loading && (
        <div className="card-surface p-12 flex justify-center">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {!loading && profile && (
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] mb-10">
          <aside className="card-surface p-6">
            <div className="aspect-square overflow-hidden rounded-2xl border border-ink-border bg-ink-elevated mb-5">
              {profile.photo_url ? (
                <img src={profile.photo_url} alt={profile.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-cream-dim text-sm">תמונת סוכן</div>
              )}
            </div>
            <h2 className="font-heading text-2xl text-cream">{profile.name}</h2>
            {profile.title && <p className="text-gold mt-1">{profile.title}</p>}
            <div className="mt-6 space-y-2 text-sm text-cream-muted">
              {profile.years_experience != null && (
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-gold" />
                  {formatNumber(profile.years_experience)}+ שנות ניסיון
                </div>
              )}
              {profile.deals_closed != null && (
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-gold" />
                  {formatNumber(profile.deals_closed)}+ עסקאות שנסגרו
                </div>
              )}
              {profile.license_number && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold" />
                  רישיון: {profile.license_number}
                </div>
              )}
            </div>
          </aside>

          <div className="space-y-4">
            {profile.phone && (
              <a
                href={whatsappLink(undefined, profile.phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface flex items-center gap-4 p-5 hover:border-emerald-400 transition-colors"
              >
                <div className="h-12 w-12 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-cream-muted">וואטסאפ</div>
                  <div className="text-lg text-cream">פתח שיחה מהירה</div>
                </div>
              </a>
            )}
            {profile.phone && (
              <a
                href={`tel:${profile.phone}`}
                className="card-surface flex items-center gap-4 p-5 hover:border-gold transition-colors"
              >
                <div className="h-12 w-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-cream-muted">טלפון</div>
                  <div className="text-lg text-cream" dir="ltr">{profile.phone}</div>
                </div>
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="card-surface flex items-center gap-4 p-5 hover:border-gold transition-colors"
              >
                <div className="h-12 w-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-cream-muted">אימייל</div>
                  <div className="text-lg text-cream">{profile.email}</div>
                </div>
              </a>
            )}

            {profile.bio && (
              <div className="card-surface p-6">
                <h3 className="font-heading text-lg text-cream mb-2">קצת עליי</h3>
                <p className="text-cream-muted whitespace-pre-line leading-relaxed">{profile.bio}</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-4">
        <ContactForm />
      </div>
    </div>
  );
}
