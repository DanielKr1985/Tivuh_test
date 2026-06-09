import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ilsFormatter = new Intl.NumberFormat('he-IL', {
  style: 'currency',
  currency: 'ILS',
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat('he-IL', {
  maximumFractionDigits: 1,
});

export function formatPrice(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return '—';
  return ilsFormatter.format(value);
}

export function formatNumber(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return '—';
  return numberFormatter.format(value);
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return '—';
  try {
    return new Intl.DateTimeFormat('he-IL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(new Date(value));
  } catch {
    return '—';
  }
}

const WA_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER as string) ?? '972500000000';
export const WHATSAPP_NUMBER = WA_NUMBER;

export const AGENT_NAME_FALLBACK =
  (import.meta.env.VITE_AGENT_NAME as string) ?? 'שם הסוכן';

export function whatsappLink(message?: string, phone?: string | null): string {
  const number = (phone ?? WA_NUMBER).replace(/[^\d]/g, '');
  const text = encodeURIComponent(
    message ?? 'שלום, ראיתי את האתר שלך ומעוניין לפרטים'
  );
  return `https://wa.me/${number}?text=${text}`;
}

export function statusLabel(status: 'active' | 'sold' | 'pending'): string {
  switch (status) {
    case 'sold':
      return 'נמכר';
    case 'pending':
      return 'בתהליך';
    case 'active':
    default:
      return 'למכירה';
  }
}

export function slugifyPropertyId(id: string): string {
  return id.slice(0, 8);
}
