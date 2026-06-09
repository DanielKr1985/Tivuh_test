import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useProperties } from '@/hooks/useProperties';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { PropertyCardSkeleton } from '@/components/ui/PropertyCardSkeleton';
import { useReveal } from '@/hooks/useReveal';

export function FeaturedProperties() {
  const { properties, loading } = useProperties({ featuredOnly: true });
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();

  return (
    <section className="container-px mx-auto max-w-7xl py-24 sm:py-32">
      <div ref={headerRef} className="reveal flex items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">נכסים מובחרים</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-cream max-w-2xl text-balance">
            הנכסים המובילים שאני מציע כעת
          </h2>
        </div>
        <Link
          to="/properties"
          className="hidden sm:inline-flex items-center gap-2 text-sm text-cream-muted hover:text-gold"
        >
          לכל הנכסים
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div ref={gridRef} className="reveal grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading && Array.from({ length: 3 }).map((_, i) => <PropertyCardSkeleton key={i} />)}
        {!loading && properties.length === 0 && (
          <div className="col-span-full card-surface p-12 text-center">
            <p className="text-cream-muted">עדיין אין נכסים מובחרים. חזור בקרוב.</p>
          </div>
        )}
        {!loading &&
          properties
            .slice(0, 6)
            .map((p) => <PropertyCard key={p.id} property={p} />)}
      </div>

      <div className="sm:hidden mt-8 text-center">
        <Link to="/properties" className="btn-outline">
          לכל הנכסים
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
