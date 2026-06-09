import { Link, useParams } from 'react-router-dom';
import { useProperty } from '@/hooks/useProperties';
import { PropertyDetail } from '@/components/properties/PropertyDetail';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export function PropertyPage() {
  const { id } = useParams<{ id: string }>();
  const { property, loading, error } = useProperty(id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container-px mx-auto max-w-2xl pt-32 text-center">
        <h1 className="font-heading text-3xl text-cream mb-4">הנכס לא נמצא</h1>
        <p className="text-cream-muted mb-6">ייתכן שהוסר או שהקישור שגוי.</p>
        <Link to="/properties" className="btn-gold">לכל הנכסים</Link>
      </div>
    );
  }

  return <PropertyDetail property={property} />;
}
