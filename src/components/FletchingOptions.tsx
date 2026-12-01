import { useId } from 'react'

import { OptionGroup } from '@/components/OptionGroup'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  colorGroups,
  colors,
  featherCuts,
  fletchLengths,
  fletchTypes,
  type ColorId,
  type FeatherCut,
  type FletchType,
} from '@/data/fletching'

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
      <fieldset className="space-y-3">
        <legend className="font-display text-primary text-lg font-bold">Colors</legend>
        <p className="text-muted-foreground -mt-1 text-sm">
          The cock {word} is the odd one out; it points away from the bow so the arrow clears the rest. The two hen{' '}
          {word}s match. Bright colors are easier to follow in flight and find in the grass.
        </p>
        <div className="divide-y rounded-lg border">
          <ColorPicker label={`Cock ${word}`} value={value.cock} onChange={(v) => onChange({ cock: v })} />
          <ColorPicker label={`Hen ${word}s`} value={value.hen} onChange={(v) => onChange({ hen: v })} />
          <ColorPicker label="Nock" value={value.nock} onChange={(v) => onChange({ nock: v })} />
        </div>
      </fieldset>
    </div>
  )
}

/** A dropdown of fletching and nock colors, grouped like a color chart, with a swatch beside each name. */
export function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string
  value: ColorId
  onChange: (v: ColorId) => void
}) {
  const id = useId()
  return (
    <div className="grid gap-1.5 px-3 py-2.5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-center sm:gap-3">
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
      </Label>
      <Select value={value} onValueChange={(v) => onChange(v as ColorId)}>
        <SelectTrigger
          id={id}
          className="h-12 w-full min-w-0 rounded-lg border-2 text-base font-semibold md:text-base [&>span]:min-w-0"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="max-h-80">
          {colorGroups.map((g, i) => (
            <SelectGroup key={g.label}>
              {i > 0 && <SelectSeparator />}
              <SelectLabel>{g.label}</SelectLabel>
              {Object.entries(g.colors).map(([k, c]) => (
                <SelectItem key={k} value={k} className="min-h-11 text-base md:text-sm">
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Swatch css={c.css} />
                    <span className="truncate">{c.label}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function Swatch({ css }: { css: string }) {
  return (
    <span
      aria-hidden="true"
      className="border-foreground/20 inline-block size-5 shrink-0 rounded-full border shadow-inner"
      style={{ background: css }}
    />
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
