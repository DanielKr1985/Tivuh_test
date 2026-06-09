import { useCallback, useRef, useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { supabase, PROPERTY_IMAGES_BUCKET } from '@/lib/supabase';
import { cn } from '@/lib/utils';

interface Props {
  value: string[];
  onChange: (next: string[]) => void;
  maxFiles?: number;
}

export function ImageUploader({ value, onChange, maxFiles = 20 }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      const list = Array.from(files).filter((f) => f.type.startsWith('image/'));
      if (list.length === 0) return;
      if (value.length + list.length > maxFiles) {
        setError(`ניתן להעלות עד ${maxFiles} תמונות`);
        return;
      }
      setError(null);
      setUploading(true);
      try {
        const uploads = await Promise.all(
          list.map(async (file) => {
            const ext = file.name.split('.').pop() ?? 'jpg';
            const path = `${crypto.randomUUID()}.${ext}`;
            const { error: upErr } = await supabase.storage
              .from(PROPERTY_IMAGES_BUCKET)
              .upload(path, file, { cacheControl: '3600', upsert: false });
            if (upErr) throw upErr;
            const { data } = supabase.storage.from(PROPERTY_IMAGES_BUCKET).getPublicUrl(path);
            return data.publicUrl;
          })
        );
        onChange([...value, ...uploads]);
      } catch (e) {
        const msg = e instanceof Error ? e.message : 'שגיאת העלאה';
        setError(`העלאה נכשלה: ${msg}`);
      } finally {
        setUploading(false);
        if (inputRef.current) inputRef.current.value = '';
      }
    },
    [value, onChange, maxFiles]
  );

  function remove(url: string) {
    onChange(value.filter((u) => u !== url));
  }

  return (
    <div>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          'flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-2xl py-10 px-6 cursor-pointer transition-colors',
          dragOver ? 'border-gold bg-ink-elevated' : 'border-ink-border bg-ink-surface hover:border-gold/60'
        )}
      >
        {uploading ? (
          <Loader2 className="h-6 w-6 text-gold animate-spin" />
        ) : (
          <Upload className="h-6 w-6 text-gold" />
        )}
        <span className="text-sm text-cream">{uploading ? 'מעלה תמונות…' : 'גרור תמונות לכאן או לחץ לבחירה'}</span>
        <span className="text-xs text-cream-dim">PNG, JPG, WEBP · עד {maxFiles} תמונות</span>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            if (e.target.files) handleFiles(e.target.files);
          }}
        />
      </label>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      {value.length > 0 && (
        <ul className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {value.map((url, i) => (
            <li key={url} className="relative aspect-square overflow-hidden rounded-xl border border-ink-border">
              <img src={url} alt={`תמונה ${i + 1}`} className="h-full w-full object-cover" />
              {i === 0 && (
                <span className="absolute top-2 right-2 badge bg-gold-gradient text-ink">ראשי</span>
              )}
              <button
                type="button"
                onClick={() => remove(url)}
                aria-label="מחק תמונה"
                className="absolute top-2 left-2 h-7 w-7 rounded-full bg-ink/80 text-cream hover:bg-red-500 flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
