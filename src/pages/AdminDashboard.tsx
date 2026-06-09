import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useProperties } from '@/hooks/useProperties';
import { PropertyTable } from '@/components/admin/PropertyTable';
import { PropertyForm } from '@/components/admin/PropertyForm';
import { AgentProfileForm } from '@/components/admin/AgentProfileForm';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import type { Property } from '@/types';

export function AdminPropertiesPage() {
  const { properties, loading, refetch } = useProperties({ status: 'all' });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);

  function openNew() {
    setEditing(null);
    setOpen(true);
  }
  function openEdit(p: Property) {
    setEditing(p);
    setOpen(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-2xl text-cream">ניהול נכסים</h2>
        <button onClick={openNew} className="btn-gold">
          <Plus className="h-4 w-4" />
          הוסף נכס חדש
        </button>
      </div>

      {loading ? (
        <div className="card-surface p-16 flex justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <PropertyTable properties={properties} onEdit={openEdit} onChanged={refetch} />
      )}

      <PropertyForm
        open={open}
        onClose={() => setOpen(false)}
        initial={editing}
        onSaved={refetch}
      />
    </div>
  );
}

export function AdminProfilePage() {
  return (
    <div>
      <h2 className="font-heading text-2xl text-cream mb-6">פרופיל סוכן</h2>
      <AgentProfileForm />
    </div>
  );
}
