import { useMemo } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import type { Property, PropertyFilters as Filters, PropertyType } from '@/types';
import { formatPrice } from '@/lib/utils';

interface Props {
  properties: Property[];
  filters: Filters;
  onChange: (next: Filters) => void;
}

const PROPERTY_TYPES: PropertyType[] = ['דירה', 'בית פרטי', 'פנטהאוז', 'קוטג', 'גג', 'מסחרי'];

export function PropertyFilters({ properties, filters, onChange }: Props) {
  const cities = useMemo(() => {
    return Array.from(new Set(properties.map((p) => p.city).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b, 'he')
    );
  }, [properties]);

  const priceBounds = useMemo(() => {
    if (properties.length === 0) return { min: 0, max: 10_000_000 };
    const prices = properties.map((p) => p.price);
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
  }, [properties]);

  const hasAny =
    !!filters.city ||
    !!filters.property_type ||
    filters.rooms != null ||
    filters.min_price != null ||
    filters.max_price != null;

  const maxPrice = filters.max_price ?? priceBounds.max;

  return (
    <div className="card-surface p-6 sticky top-20">
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal className="h-4 w-4 text-gold" />
        <h3 className="font-heading text-lg text-cream">סינון</h3>
        {hasAny && (
          <button
            type="button"
            onClick={() => onChange({})}
            className="mr-auto inline-flex items-center gap-1 text-xs text-cream-muted hover:text-gold"
          >
            <X className="h-3 w-3" />
            נקה הכל
          </button>
        )}
      </div>

      <div className="space-y-5">
        <div>
          <label className="field-label" htmlFor="filter-city">עיר</label>
          <select
            id="filter-city"
            className="field-input"
            value={filters.city ?? ''}
            onChange={(e) => onChange({ ...filters, city: e.target.value || undefined })}
          >
            <option value="">הכל</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="filter-type">סוג נכס</label>
          <select
            id="filter-type"
            className="field-input"
            value={filters.property_type ?? ''}
            onChange={(e) =>
              onChange({ ...filters, property_type: (e.target.value as PropertyType) || undefined })
            }
          >
            <option value="">הכל</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="filter-rooms">מינ׳ חדרים</label>
          <select
            id="filter-rooms"
            className="field-input"
            value={filters.rooms ?? ''}
            onChange={(e) =>
              onChange({ ...filters, rooms: e.target.value ? Number(e.target.value) : undefined })
            }
          >
            <option value="">הכל</option>
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <option key={n} value={n}>{n}+</option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="field-label !mb-0">תקרת מחיר</span>
            <span className="text-xs text-gold">{formatPrice(maxPrice)}</span>
          </div>
          <input
            id="filter-max-price"
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={50_000}
            value={maxPrice}
            onChange={(e) =>
              onChange({
                ...filters,
                max_price: Number(e.target.value) === priceBounds.max ? undefined : Number(e.target.value),
              })
            }
            className="w-full accent-gold"
            aria-label="תקרת מחיר"
          />
          <div className="flex justify-between text-xs text-cream-dim mt-1">
            <span>{formatPrice(priceBounds.min)}</span>
            <span>{formatPrice(priceBounds.max)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
