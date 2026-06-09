import { useEffect, useRef } from 'react';
import { X, Phone, Mail, MessageCircle } from 'lucide-react';
import { useAgentProfile } from '@/hooks/useAgentProfile';
import { whatsappLink } from '@/lib/utils';

interface Props {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export function ContactModal({ open, onClose, title = 'יצירת קשר', message }: Props) {
  const { profile } = useAgentProfile();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="card-surface relative w-[min(420px,calc(100vw-2rem))] p-8 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="סגירה"
          className="absolute top-4 left-4 text-cream-muted hover:text-cream"
        >
          <X className="h-5 w-5" />
        </button>
        <h3 id="contact-modal-title" className="text-2xl text-cream mb-2">
          {title}
        </h3>
        {profile?.name && (
          <p className="text-gold mb-6 text-sm">{profile.name}</p>
        )}
        <div className="space-y-3">
          {profile?.phone && (
            <a
              href={whatsappLink(message, profile.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl bg-emerald-500 px-4 py-3 text-ink font-semibold hover:bg-emerald-400 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <span>וואטסאפ</span>
            </a>
          )}
          {profile?.phone && (
            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-3 rounded-xl border border-ink-border px-4 py-3 text-cream hover:border-gold hover:text-gold transition-colors"
            >
              <Phone className="h-5 w-5" />
              <span>{profile.phone}</span>
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-xl border border-ink-border px-4 py-3 text-cream hover:border-gold hover:text-gold transition-colors"
            >
              <Mail className="h-5 w-5" />
              <span>{profile.email}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
