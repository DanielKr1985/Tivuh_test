import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useAgentProfile } from '@/hooks/useAgentProfile';

export function Footer() {
  const { profile } = useAgentProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-border bg-ink-surface mt-24">
      <div className="container-px mx-auto max-w-7xl py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="h-7 w-7 rounded-md bg-gold-gradient" aria-hidden="true" />
            <span className="font-heading text-lg text-cream">תיווך יוקרה</span>
          </div>
          <p className="text-sm text-cream-muted leading-relaxed max-w-sm">
            ליווי אישי ומקצועי בעולם הנדל״ן. נכסים נבחרים, ייעוץ אמין, ושירות
            ברמה הגבוהה ביותר.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-cream mb-4">ניווט</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="text-cream-muted hover:text-gold">דף הבית</Link></li>
            <li><Link to="/properties" className="text-cream-muted hover:text-gold">כל הנכסים</Link></li>
            <li><Link to="/contact" className="text-cream-muted hover:text-gold">צור קשר</Link></li>
            <li><Link to="/admin" className="text-cream-dim hover:text-cream-muted">ניהול</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-cream mb-4">פרטי קשר</h4>
          <ul className="space-y-3 text-sm">
            {profile?.phone && (
              <li>
                <a href={`tel:${profile.phone}`} className="flex items-center gap-2 text-cream-muted hover:text-gold">
                  <Phone className="h-4 w-4" />
                  <span dir="ltr">{profile.phone}</span>
                </a>
              </li>
            )}
            {profile?.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-cream-muted hover:text-gold">
                  <Mail className="h-4 w-4" />
                  <span>{profile.email}</span>
                </a>
              </li>
            )}
            {profile?.license_number && (
              <li className="flex items-center gap-2 text-cream-dim">
                <MapPin className="h-4 w-4" />
                <span>רישיון תיווך: {profile.license_number}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <div className="container-px mx-auto max-w-7xl py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream-dim">
          <span>© {year} {profile?.name ?? 'תיווך יוקרה'}. כל הזכויות שמורות.</span>
          <a
            href="https://pixeldigital.co.il"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-cream-dim hover:text-cream transition-colors"
            aria-label="נבנה ע״י Pixel Digital"
          >
            <span>נבנה ע״י</span>
            <img
              src="./pixel-logo.jpg"
              alt="Pixel Digital"
              className="h-6 w-auto rounded opacity-80 group-hover:opacity-100 transition-opacity"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
