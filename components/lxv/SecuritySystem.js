'use client'

import { useState } from 'react'
import { SYSTEM_LAYERS } from '@/lib/content'
import Reveal from './Reveal'

const SecuritySystem = () => {
  const [active, setActive] = useState(0)
  const layer = SYSTEM_LAYERS[active]

  return (
    <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-center">
      {/* Diagram */}
      <div className="lg:col-span-7" role="tablist" aria-label="LXV Security System Ebenen">
        <div className="relative">
          {/* connecting spine */}
          <div className="absolute left-[27px] top-6 bottom-6 w-px bg-gradient-to-b from-lxv-gold/0 via-lxv-gold/50 to-lxv-gold/0 md:left-1/2" aria-hidden="true" />
          <div className="space-y-3">
            {SYSTEM_LAYERS.map((l, i) => {
              const isActive = i === active
              return (
                <button
                  key={l.key}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`layer-panel-${l.key}`}
                  id={`layer-tab-${l.key}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  data-testid={`system-layer-${l.key}`}
                  className={`relative flex w-full items-center gap-6 border px-6 py-6 text-left transition-all duration-500 md:mx-auto md:w-[78%] ${isActive ? 'border-lxv-gold/60 bg-lxv-800' : 'border-white/[0.08] bg-lxv-900 hover:border-white/20'}`}
                  style={{ transform: `translateX(${isActive ? 0 : 0}px)` }}
                >
                  <span className={`flex h-3 w-3 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isActive ? 'border-lxv-gold bg-lxv-gold' : 'border-lxv-muted/60 bg-lxv-black'}`} />
                  <span className="flex-1">
                    <span className={`block text-[11px] tracking-[0.3em] ${isActive ? 'text-lxv-gold' : 'text-lxv-muted'}`}>0{i + 1}</span>
                    <span className="mt-1 block text-lg font-semibold uppercase tracking-[0.08em] text-lxv-text md:text-xl">{l.t}</span>
                  </span>
                  <span className={`hidden max-w-[220px] text-right text-xs leading-relaxed md:block ${isActive ? 'text-lxv-text/80' : 'text-lxv-muted/70'}`}>{l.d}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Detail panel */}
      <div className="lg:col-span-5">
        <div role="tabpanel" id={`layer-panel-${layer.key}`} aria-labelledby={`layer-tab-${layer.key}`} className="surface relative p-8 lg:p-10" key={layer.key}>
          <div className="absolute left-0 top-0 h-px w-full bg-lxv-gold animate-gold-line" />
          <p className="eyebrow">Ebene 0{active + 1}</p>
          <h3 className="mt-5 text-3xl font-semibold uppercase tracking-[0.04em]">{layer.t}</h3>
          <p className="mt-3 text-base font-medium text-lxv-text/90">{layer.d}</p>
          <p className="mt-5 text-sm leading-relaxed text-lxv-muted">{layer.long}</p>
        </div>
        <p className="mt-8 font-serif text-2xl italic leading-snug text-lxv-text/85 md:text-[1.7rem]">
          „Ein Sicherheitssystem ist nur so stark wie das Zusammenspiel seiner einzelnen Komponenten.“
        </p>
      </div>
    </Reveal>
  )
}

export default SecuritySystem
