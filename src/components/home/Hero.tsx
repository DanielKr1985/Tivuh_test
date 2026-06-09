import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, ChevronDown } from 'lucide-react';
import { useAgentProfile } from '@/hooks/useAgentProfile';
import { whatsappLink, AGENT_NAME_FALLBACK } from '@/lib/utils';

export function Hero() {
  const { profile } = useAgentProfile();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setOffset(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const agentName = profile?.name || AGENT_NAME_FALLBACK;

  return (
    <section className="relative isolate min-h-[100svh] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-hero-glow"
        style={{ transform: `translate3d(0, ${offset * 0.25}px, 0)` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-noise opacity-40 mix-blend-overlay" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-l from-transparent via-gold/40 to-transparent"
        aria-hidden="true"
      />

      <div className="container-px mx-auto max-w-7xl py-32 sm:py-40">
        <div className="max-w-3xl">
          <p
            className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-surface/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-gold mb-8 animate-fade-up"
            style={{ animationDelay: '0.05s' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            תיווך נדל״ן יוקרה
          </p>
          <h1
            className="font-heading text-5xl sm:text-6xl lg:text-7xl text-cream leading-[1.05] text-balance animate-fade-up"
            style={{ animationDelay: '0.15s' }}
          >
            הנדל״ן הטוב ביותר
            <br />
            <span className="bg-gold-gradient bg-clip-text text-transparent">בישראל</span>
          </h1>
          <p
            className="mt-6 text-lg sm:text-xl text-cream-muted max-w-xl leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            ליווי אישי, נכסים נבחרים, ושירות ברמה הגבוהה ביותר —{' '}
            <span className="text-cream">{agentName}</span>.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '0.45s' }}>
            <Link to="/properties" className="btn-gold">
              <span>צפה בנכסים</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink(undefined, profile?.phone ?? undefined)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageCircle className="h-4 w-4" />
              <span>וואטסאפ</span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-dim animate-scroll-hint">
        <span className="text-xs uppercase tracking-[0.3em]">גלול</span>
        <ChevronDown className="h-4 w-4" />
      </div>
    </section>
  );
}
