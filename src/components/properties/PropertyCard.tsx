import { Link } from 'react-router-dom';
import { ArrowLeft, BedDouble, Maximize, MapPin } from 'lucide-react';
import type { Property } from '@/types';
import { formatPrice, formatNumber, statusLabel, cn } from '@/lib/utils';

interface Props {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className }: Props) {
  const cover = property.images?.[0];
  const sold = property.status === 'sold';

  return (
    <Link
      to={`/properties/${property.id}`}
      className={cn(
        'group card-surface block overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-gold-hover hover:border-gold/40',
        className
      )}
      aria-label={`לפרטים על ${property.title}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-elevated">
        {cover ? (
          <img
            src={cover}
            alt={property.title}
            loading="lazy"
            className={cn(
              'h-full w-full object-cover transition-transform duration-700 group-hover:scale-105',
              sold && 'opacity-60'
            )}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-cream-dim text-sm">
            ללא תמונה
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <div className="absolute top-3 right-3 flex gap-2">
          {property.is_featured && (
            <span className="badge bg-gold-gradient text-ink">מובחר</span>
          )}
          {sold && <span className="badge bg-red-500/90 text-white">{statusLabel('sold')}</span>}
          {property.status === 'pending' && (
            <span className="badge bg-amber-400/90 text-ink">{statusLabel('pending')}</span>
          )}
        </div>
        <div className="absolute bottom-3 right-3 left-3 flex items-end justify-between text-cream">
          <div>
            <div className="text-xs uppercase tracking-wider text-cream-muted flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {property.city}
              {property.neighborhood && ` · ${property.neighborhood}`}
            </div>
          </div>
          <div className="text-right">
            <div className="font-heading text-xl text-gold">{formatPrice(property.price)}</div>
          </div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-heading text-lg text-cream mb-3 line-clamp-1">{property.title}</h3>
        <ul className="flex items-center gap-5 text-sm text-cream-muted">
          {property.rooms != null && (
            <li className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-gold" />
              <span>{formatNumber(property.rooms)} חדרים</span>
            </li>
          )}
          {property.size_sqm != null && (
            <li className="flex items-center gap-1.5">
              <Maximize className="h-4 w-4 text-gold" />
              <span>{formatNumber(property.size_sqm)} מ״ר</span>
            </li>
          )}
          {property.property_type && (
            <li className="ml-auto text-cream-dim">{property.property_type}</li>
          )}
        </ul>
        <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold group-hover:gap-3 transition-all">
          לפרטים נוספים
          <ArrowLeft className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
