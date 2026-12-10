import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils/cn';
import { ICON_GROUPS, searchIcons, suggestIcons, type IconEntry } from './icon-pool';

interface Props {
  value: string | null | undefined;
  onChange: (icon: string | null) => void;
  /** Colore dell'icona selezionata. */
  color?: string | null;
  /** Nome della categoria/conto: da qui escono i suggerimenti in cima. */
  name?: string;
}

/**
 * Pannello di scelta icona, **sempre nel flusso** (niente popover): vive dentro
 * i Dialog, dove un popover viene tagliato dall'`overflow` del `DialogContent`
 * e, più largo della colonna, faceva scorrere la modale di lato. Lo ospita
 * `AppearanceField`.
 */
export function IconPickerPanel({ value, onChange, color, name }: Props) {
  const [query, setQuery] = useState('');
  const q = query.trim();

  const results = useMemo(() => (q ? searchIcons(q) : []), [q]);
  const suggested = useMemo(() => (q ? [] : suggestIcons(name ?? '')), [q, name]);

  const renderGrid = (icons: IconEntry[]) => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1">
      {icons.map(({ key, icon: Icon, label }) => {
        const selected = value === key;
        return (
          <button
            key={key}
            type="button"
            aria-label={label}
            aria-pressed={selected}
            onClick={() => onChange(key)}
            className={cn(
              'flex aspect-square w-full items-center justify-center rounded-lg text-foreground/80 transition-colors hover:bg-foreground/[0.06] hover:text-foreground',
              selected && 'ring-2 ring-inset',
            )}
            style={
              selected
                ? {
                    color: color ?? undefined,
                    backgroundColor: color ? `${color}24` : 'hsl(var(--accent))',
                    ['--tw-ring-color' as string]: color ?? 'hsl(var(--ring))',
                  }
                : undefined
            }
          >
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </button>
        );
      })}
    </div>
  );

  const heading = (text: string) => (
    <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
      {text}
    </p>
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca: acqua, gas, sci, dentista…"
            className="h-9 pl-8 text-sm"
            // Enter nel campo di ricerca non deve inviare il form della modale.
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.preventDefault();
            }}
          />
        </div>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="flex h-9 shrink-0 items-center gap-1 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
            Nessuna
          </button>
        )}
      </div>

      <div
        className="max-h-64 space-y-4 overflow-y-auto overscroll-contain pr-1"
        style={{ touchAction: 'pan-y' }}
      >
        {q ? (
          results.length === 0 ? (
            <p className="py-6 text-center text-xs text-muted-foreground">
              Nessuna icona per “{q}”
            </p>
          ) : (
            renderGrid(results)
          )
        ) : (
          <>
            {suggested.length > 0 && (
              <section>
                {heading('Suggerite per il nome')}
                {renderGrid(suggested)}
              </section>
            )}
            {ICON_GROUPS.map((g) => (
              <section key={g.label}>
                {heading(g.label)}
                {renderGrid(g.icons)}
              </section>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
