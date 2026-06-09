import { Home } from 'lucide-react';
import type { Property } from '@/types';
import { PropertyCard } from './PropertyCard';
import { PropertyCardSkeleton } from '@/components/ui/PropertyCardSkeleton';

interface Props {
  properties: Property[];
  loading: boolean;
  emptyMessage?: string;
}

export function PropertyGrid({ properties, loading, emptyMessage = 'לא נמצאו נכסים תואמים' }: Props) {
  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="card-surface flex flex-col items-center justify-center gap-4 p-16 text-center">
        <div className="h-16 w-16 rounded-full bg-ink-elevated flex items-center justify-center text-gold">
          <Home className="h-7 w-7" />
        </div>
        <h3 className="font-heading text-xl text-cream">{emptyMessage}</h3>
        <p className="text-sm text-cream-muted max-w-md">
          נסה לשנות את הסינון או חזור מאוחר יותר — נכסים חדשים מתווספים באופן שוטף.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((p) => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </div>
  );
}
