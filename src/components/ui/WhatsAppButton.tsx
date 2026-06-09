import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/utils';
import { useAgentProfile } from '@/hooks/useAgentProfile';

interface Props {
  message?: string;
  variant?: 'floating' | 'inline';
  label?: string;
}

export function WhatsAppButton({ message, variant = 'floating', label = 'שלח הודעה בוואטסאפ' }: Props) {
  const { profile } = useAgentProfile();
  const href = whatsappLink(message, profile?.phone ?? undefined);

  if (variant === 'inline') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-ink font-semibold px-6 py-3 text-sm transition-colors"
      >
        <MessageCircle className="h-4 w-4" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-ink shadow-lg hover:bg-emerald-400 animate-pulse-gold"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="sr-only">{label}</span>
    </a>
  );
}
