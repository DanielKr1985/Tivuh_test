import { useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Property, PropertyFilters } from '@/types';

interface UsePropertiesOptions {
  featuredOnly?: boolean;
  status?: 'active' | 'all';
  filters?: PropertyFilters;
  realtime?: boolean;
}

export function useProperties(options: UsePropertiesOptions = {}) {
  const { featuredOnly = false, status = 'active', filters, realtime = true } = options;
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  async function fetchAll() {
    setLoading(true);
    setError(null);
    let query = supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false });

    if (status === 'active') query = query.eq('status', 'active');
    if (featuredOnly) query = query.eq('is_featured', true);

    const { data, error: err } = await query;
    if (!mountedRef.current) return;
    if (err) {
      setError(err.message);
      setLoading(false);
      return;
    }
    setProperties((data ?? []) as Property[]);
    setLoading(false);
  }

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [featuredOnly, status]);

  useEffect(() => {
    if (!realtime) return;
    const channel = supabase
      .channel(`properties-${crypto.randomUUID()}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'properties' },
        (payload) => {
          if (!mountedRef.current) return;
          setProperties((current) => applyRealtimeChange(current, payload));
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [realtime]);

  const filtered = useMemo(() => {
    if (!filters) return properties;
    return properties.filter((p) => {
      if (filters.city && p.city !== filters.city) return false;
      if (filters.property_type && p.property_type !== filters.property_type) return false;
      if (filters.rooms != null && (p.rooms ?? 0) < filters.rooms) return false;
      if (filters.min_price != null && p.price < filters.min_price) return false;
      if (filters.max_price != null && p.price > filters.max_price) return false;
      if (filters.status && p.status !== filters.status) return false;
      return true;
    });
  }, [properties, filters]);

  return {
    properties: filtered,
    allProperties: properties,
    loading,
    error,
    refetch: fetchAll,
  };
}

function applyRealtimeChange(
  current: Property[],
  payload: { eventType: string; new: unknown; old: unknown }
): Property[] {
  const newRow = payload.new as Property | null;
  const oldRow = payload.old as Property | null;
  switch (payload.eventType) {
    case 'INSERT':
      if (!newRow) return current;
      if (current.find((p) => p.id === newRow.id)) return current;
      return [newRow, ...current];
    case 'UPDATE':
      if (!newRow) return current;
      return current.map((p) => (p.id === newRow.id ? newRow : p));
    case 'DELETE':
      if (!oldRow) return current;
      return current.filter((p) => p.id !== oldRow.id);
    default:
      return current;
  }
}

export function useProperty(id: string | undefined) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    if (!id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    supabase
      .from('properties')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error: err }) => {
        if (!mounted) return;
        if (err) setError(err.message);
        setProperty((data as Property | null) ?? null);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  return { property, loading, error };
}
