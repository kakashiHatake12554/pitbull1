import { cn } from '@/lib/utils'

export function PillGroup({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <fieldset className="flex min-w-0 items-center gap-2">
      <legend className="sr-only">{label}</legend>
      <span aria-hidden="true" className="eyebrow w-14 shrink-0">{label}</span>
      <div className="flex gap-2 overflow-x-auto py-1 [scrollbar-width:none] md:flex-wrap">
        {['Any', ...options].map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={cn(
              'h-10 shrink-0 rounded-full border px-4 text-sm transition-colors',
              value === o ? 'border-foreground bg-foreground text-background' : 'border-border hover:border-foreground/50',
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
