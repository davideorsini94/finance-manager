import { useState } from 'react';
import { ChevronDown, Smile } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils/cn';
import { ColorPicker } from './ColorPicker';
import { IconPickerPanel } from './IconPicker';
import { findIcon, iconLabel } from './icon-pool';

interface Props {
  name: string;
  /** Testo dell'anteprima quando il nome è ancora vuoto. */
  namePlaceholder?: string;
  color: string | null;
  icon: string | null;
  onColorChange: (color: string | null) => void;
  onIconChange: (icon: string | null) => void;
}

type Tab = 'color' | 'icon';

/**
 * Colore + icona di una categoria o di un conto, con anteprima del tassello
 * com'è nelle liste. I due selettori si aprono **a tutta larghezza sotto**
 * l'anteprima, uno alla volta: affiancati in due colonne erano troppo stretti e
 * il popover delle icone sbordava dalla modale.
 */
export function AppearanceField({
  name,
  namePlaceholder = 'Nome',
  color,
  icon,
  onColorChange,
  onIconChange,
}: Props) {
  const [tab, setTab] = useState<Tab | null>(null);
  const Icon = findIcon(icon);
  const toggle = (t: Tab) => setTab((cur) => (cur === t ? null : t));

  const tabButton = (t: Tab, label: string, preview: React.ReactNode) => (
    <button
      type="button"
      role="tab"
      aria-selected={tab === t}
      aria-expanded={tab === t}
      onClick={() => toggle(t)}
      className={cn(
        'flex min-w-0 items-center gap-2 px-3 py-2.5 text-sm transition-colors hover:bg-foreground/[0.04]',
        tab === t ? 'bg-foreground/[0.05] font-medium' : 'text-muted-foreground',
      )}
    >
      {preview}
      <span className="truncate">{label}</span>
      <ChevronDown
        className={cn(
          'ml-auto h-4 w-4 shrink-0 opacity-60 transition-transform duration-200',
          tab === t && 'rotate-180',
        )}
      />
    </button>
  );

  return (
    <div className="space-y-2">
      <Label>Aspetto</Label>
      <div className="overflow-hidden rounded-xl border">
        <div className="flex items-center gap-3 p-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors"
            style={{
              backgroundColor: color ? `${color}24` : 'hsl(var(--muted))',
              color: color ?? 'hsl(var(--muted-foreground))',
            }}
          >
            {Icon ? (
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Smile className="h-5 w-5 opacity-40" strokeWidth={1.75} />
            )}
          </span>
          <div className="min-w-0">
            <p className={cn('truncate text-sm font-medium', !name.trim() && 'text-muted-foreground')}>
              {name.trim() || namePlaceholder}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {iconLabel(icon) ?? 'Nessuna icona'} · {color ?? 'colore automatico'}
            </p>
          </div>
        </div>

        <div role="tablist" className="grid grid-cols-2 divide-x border-t">
          {tabButton(
            'color',
            'Colore',
            <span
              className="h-4 w-4 shrink-0 rounded-full border"
              style={{ backgroundColor: color ?? 'transparent' }}
            />,
          )}
          {tabButton(
            'icon',
            'Icona',
            Icon ? (
              <Icon className="h-4 w-4 shrink-0" style={color ? { color } : undefined} />
            ) : (
              <Smile className="h-4 w-4 shrink-0 opacity-50" />
            ),
          )}
        </div>

        {tab && (
          <div className="border-t p-3 animate-in fade-in-0 duration-200">
            {tab === 'color' ? (
              <ColorPicker inline embedded value={color} onChange={onColorChange} />
            ) : (
              <IconPickerPanel
                value={icon}
                color={color}
                name={name}
                onChange={(i) => {
                  onIconChange(i);
                  // Scelta fatta: si richiude e il risultato si vede nell'anteprima.
                  if (i) setTab(null);
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
