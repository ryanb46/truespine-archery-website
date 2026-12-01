import { OptionGroup } from '@/components/OptionGroup'
import {
  colors,
  featherCuts,
  fletchLengths,
  fletchTypes,
  type ColorId,
  type FeatherCut,
  type FletchType,
} from '@/data/fletching'
import { cn } from '@/lib/utils'

export type FletchChoice = {
  type: FletchType
  length: string
  cut: FeatherCut
  cock: ColorId
  hen: ColorId
  nock: ColorId
}

/** Fletching type, length, feather cut and colors. Used by the Arrow Builder and arrow product pages. */
export function FletchingOptions({
  value,
  onChange,
}: {
  value: FletchChoice
  onChange: (patch: Partial<FletchChoice>) => void
}) {
  const lengths = fletchLengths[value.type]
  const word = value.type === 'vanes' ? 'vane' : 'feather'
  return (
    <div className="space-y-6">
      <OptionGroup<FletchType>
        label="Fletching type"
        help="Fletching is the vanes or feathers at the back that steer the arrow."
        value={value.type}
        onChange={(t) => {
          // Keep the same length when the other type has it, otherwise use the closest one.
          const same = fletchLengths[t].find((f) => f.length === value.length)
          const closest = fletchLengths[t].reduce((a, b) =>
            Math.abs(Number(b.length) - Number(value.length)) < Math.abs(Number(a.length) - Number(value.length)) ? b : a,
          )
          onChange({ type: t, length: (same ?? closest).length })
        }}
        choices={(Object.keys(fletchTypes) as FletchType[]).map((k) => ({
          value: k,
          label: fletchTypes[k].label,
          hint: fletchTypes[k].hint,
        }))}
      />
      <OptionGroup
        label={`${value.type === 'vanes' ? 'Vane' : 'Feather'} length`}
        help="Longer fletching steers more and forgives more; shorter fletching is faster and drifts less in wind."
        columns={lengths.length >= 4 ? 4 : 3}
        value={value.length}
        onChange={(v) => onChange({ length: v })}
        choices={lengths.map((f) => ({
          value: f.length,
          label: `${f.length} in`,
          hint: f.extra ? `${f.hint} · +$${f.extra}` : f.hint,
        }))}
      />
      {value.type === 'feathers' && (
        <OptionGroup<FeatherCut>
          label="Feather cut"
          help="Parabolic is a smooth curve and quieter. Shield has a notched back and steers a little more."
          value={value.cut}
          onChange={(v) => onChange({ cut: v })}
          choices={featherCuts.map((c) => ({ value: c, label: c }))}
        />
      )}
      <ColorPicker
        label={`Cock ${word} color (the odd one out)`}
        value={value.cock}
        onChange={(v) => onChange({ cock: v })}
      />
      <ColorPicker label={`Hen ${word} color (the other two)`} value={value.hen} onChange={(v) => onChange({ hen: v })} />
      <ColorPicker label="Nock color" value={value.nock} onChange={(v) => onChange({ nock: v })} />
    </div>
  )
}

export function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string
  value: ColorId
  onChange: (v: ColorId) => void
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-3" role="radiogroup" aria-label={label}>
        {(Object.keys(colors) as ColorId[]).map((k) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={value === k}
            aria-label={colors[k].label}
            title={colors[k].label}
            onClick={() => onChange(k)}
            className={cn(
              'size-11 rounded-full border-2 transition-transform duration-200 hover:scale-110',
              'focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none',
              value === k ? 'border-primary ring-primary ring-2 ring-offset-2' : 'border-border',
            )}
            style={{ background: colors[k].css }}
          />
        ))}
      </div>
    </fieldset>
  )
}

/** A live drawing of the arrow in the colors picked. Fletching grows with its length. */
export function ArrowPreview({ fletch, length }: { fletch: FletchChoice; length: number }) {
  const shaftEnd = 40 + (length - 24) * 8 + 200
  // About 18 px per inch of fletching, starting just ahead of the nock.
  const tail = 28
  const head = tail + Number(fletch.length) * 18
  const tall = 10 + Number(fletch.length) * 2.5
  const vane = (dir: number) => {
    const y = dir * tall
    if (fletch.type === 'vanes') return `M${head} 0 L ${tail + 16} ${y} h-12 L ${tail - 4} 0 z`
    if (fletch.cut === 'Shield') {
      return `M${head} 0 C ${head - 10} ${y * 0.7} ${tail + 26} ${y} ${tail + 22} ${y} L ${tail + 12} ${y * 0.7} L ${tail + 4} ${y} L ${tail - 4} 0 z`
    }
    return `M${head} 0 C ${head - 20} ${y * 0.6} ${tail + 26} ${y} ${tail + 4} ${y} L ${tail - 4} 0 z`
  }
  return (
    <svg viewBox="0 0 340 80" className="bg-secondary w-full rounded-lg" role="img" aria-label="Preview of your arrow">
      <g transform="translate(0 40)">
        <line x1="20" y1="0" x2={shaftEnd} y2="0" stroke="#1d2129" strokeWidth="5" strokeLinecap="round" />
        <path d={vane(-1)} fill={colors[fletch.cock].css} stroke="#0f1b2d" strokeWidth="0.8" />
        <path d={vane(1)} fill={colors[fletch.hen].css} stroke="#0f1b2d" strokeWidth="0.8" />
        <rect x="10" y="-4" width="14" height="8" rx="2" fill={colors[fletch.nock].css} stroke="#0f1b2d" strokeWidth="0.8" />
        <path d={`M${shaftEnd - 2} -4 h12 l10 4 l-10 4 h-12 z`} fill="#c9ced6" stroke="#4b5260" strokeWidth="0.8" />
      </g>
    </svg>
  )
}
