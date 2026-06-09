import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  Building2,
  ChevronLeft,
  ChevronRight,
  Layers,
  MapPin,
  Maximize,
  X,
} from 'lucide-react';
import type { Property } from '@/types';
import { formatPrice, formatNumber, statusLabel, whatsappLink } from '@/lib/utils';
import { useAgentProfile } from '@/hooks/useAgentProfile';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';

interface Props {
  property: Property;
}

export function PropertyDetail({ property }: Props) {
  const { profile } = useAgentProfile();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const images = property.images?.length ? property.images : [];

  useEffect(() => {
    if (lightbox == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((i) => (i == null ? 0 : (i - 1 + images.length) % images.length));
      if (e.key === 'ArrowLeft') setLightbox((i) => (i == null ? 0 : (i + 1) % images.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, images.length]);

  const waMessage = `שלום, אני מתעניין בנכס "${property.title}" (${formatPrice(property.price)})`;

  return (
    <article className="container-px mx-auto max-w-7xl pt-28 pb-20">
      <Link
        to="/properties"
        className="inline-flex items-center gap-2 text-sm text-cream-muted hover:text-gold mb-8"
      >
        <ArrowRight className="h-4 w-4" />
        חזרה לכל הנכסים
      </Link>

      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-3 text-sm text-cream-muted">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-gold" />{property.city}{property.neighborhood ? ` · ${property.neighborhood}` : ''}</span>
          {property.property_type && (
            <span className="badge border border-ink-border text-cream-muted">{property.property_type}</span>
          )}
          {property.status !== 'active' && (
            <span className={`badge ${property.status === 'sold' ? 'bg-red-500/90 text-white' : 'bg-amber-400/90 text-ink'}`}>
              {statusLabel(property.status)}
            </span>
          )}
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl text-cream text-balance">{property.title}</h1>
        <div className="mt-4 font-heading text-3xl bg-gold-gradient bg-clip-text text-transparent">
          {formatPrice(property.price)}
        </div>
      </header>

      {images.length > 0 ? (
        <div className="grid gap-3 lg:grid-cols-4 mb-12">
          <button
            type="button"
            onClick={() => setLightbox(activeIndex)}
            className="relative col-span-3 aspect-[16/10] overflow-hidden rounded-3xl border border-ink-border bg-ink-surface"
            aria-label="הגדל תמונה"
          >
            <img src={images[activeIndex]} alt={property.title} className="h-full w-full object-cover" />
          </button>
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
            {images.slice(0, 4).map((src, i) => (
              <button
                key={src + i}
                onClick={() => setActiveIndex(i)}
                className={`relative aspect-square overflow-hidden rounded-2xl border ${i === activeIndex ? 'border-gold' : 'border-ink-border'}`}
                aria-label={`תמונה ${i + 1}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
            {images.length > 4 && (
              <button
                onClick={() => setLightbox(0)}
                className="relative aspect-square rounded-2xl border border-ink-border bg-ink-surface flex items-center justify-center text-cream"
              >
                +{images.length - 4}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mb-12 aspect-[16/9] rounded-3xl border border-ink-border bg-ink-surface flex items-center justify-center text-cream-dim">
          ללא תמונות
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-10">
          <section>
            <h2 className="font-heading text-2xl text-cream mb-4">תיאור הנכס</h2>
            <p className="text-cream-muted leading-relaxed whitespace-pre-line">
              {property.description || 'אין תיאור זמין לנכס זה.'}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl text-cream mb-4">מפרט הנכס</h2>
            <dl className="grid sm:grid-cols-2 gap-3">
              <Spec icon={<BedDouble className="h-4 w-4" />} label="חדרים" value={property.rooms != null ? formatNumber(property.rooms) : null} />
              <Spec icon={<Maximize className="h-4 w-4" />} label="גודל" value={property.size_sqm != null ? `${formatNumber(property.size_sqm)} מ״ר` : null} />
              <Spec icon={<Layers className="h-4 w-4" />} label="קומה" value={property.floor != null ? `${property.floor}` : null} />
              <Spec icon={<Building2 className="h-4 w-4" />} label="סוג נכס" value={property.property_type ?? null} />
              <Spec icon={<MapPin className="h-4 w-4" />} label="עיר" value={property.city} />
              <Spec icon={<MapPin className="h-4 w-4" />} label="שכונה" value={property.neighborhood ?? null} />
            </dl>
          </section>
        </div>

        <aside className="lg:col-span-1">
          <div className="card-surface p-6 sticky top-20">
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-2">סוכן/ת הנכס</p>
            <div className="font-heading text-xl text-cream">{profile?.name || 'הסוכן שלך'}</div>
            {profile?.title && <div className="text-sm text-cream-muted mt-1">{profile.title}</div>}
            <div className="mt-6 space-y-3">
              <a
                href={whatsappLink(waMessage, profile?.phone ?? undefined)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full"
              >
                שלח הודעה על נכס זה
              </a>
              {profile?.phone && (
                <a href={`tel:${profile.phone}`} className="btn-outline w-full">
                  {profile.phone}
                </a>
              )}
            </div>
          </div>
        </aside>
      </div>

      {lightbox != null && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center animate-fade-in"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
            aria-label="סגור"
            className="absolute top-6 left-6 text-cream hover:text-gold"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i == null ? 0 : (i + 1) % images.length)); }}
            aria-label="הבא"
            className="absolute right-6 top-1/2 -translate-y-1/2 text-cream hover:text-gold"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i == null ? 0 : (i - 1 + images.length) % images.length)); }}
            aria-label="הקודם"
            className="absolute left-6 top-1/2 -translate-y-1/2 text-cream hover:text-gold"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <img
            src={images[lightbox]}
            alt={property.title}
            className="max-h-[85vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <WhatsAppButton message={waMessage} />
    </article>
  );
}

function Spec({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | null }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-ink-surface border border-ink-border px-4 py-3">
      <div className="flex items-center gap-2 text-cream-muted text-sm">
        <span className="text-gold">{icon}</span>
        {label}
      </div>
      <div className="text-cream">{value ?? '—'}</div>
    </div>
  );
}
