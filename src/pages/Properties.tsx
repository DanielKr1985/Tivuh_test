import { useState } from 'react';
import { useProperties } from '@/hooks/useProperties';
import { PropertyGrid } from '@/components/properties/PropertyGrid';
import { PropertyFilters } from '@/components/properties/PropertyFilters';
import type { PropertyFilters as Filters } from '@/types';

export function PropertiesPage() {
  const [filters, setFilters] = useState<Filters>({});
  const { properties, allProperties, loading } = useProperties({ filters });

  return (
    <div className="container-px mx-auto max-w-7xl pt-28 pb-20">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">קטלוג נכסים</p>
        <h1 className="font-heading text-4xl sm:text-5xl text-cream text-balance">
          הנכסים הזמינים כעת
        </h1>
        <p className="text-cream-muted mt-3 max-w-xl">
          {properties.length === 0
            ? 'אין נכסים תואמים — נסה לסנן אחרת.'
            : `${properties.length} נכסים תואמים את הסינון.`}
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <aside>
          <PropertyFilters
            properties={allProperties}
            filters={filters}
            onChange={setFilters}
          />
        </aside>
        <div>
          <PropertyGrid properties={properties} loading={loading} />
        </div>
      </div>
    </div>
  );
}
