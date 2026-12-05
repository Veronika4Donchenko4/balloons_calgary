'use client'
import { useState } from 'react'
import ColourChips from '@/components/ColourChips'
import { BOW_ADDON } from '@/lib/newSets'

// Optional bow (+$9) with a colour picker. State is owned by the parent so the
// total and cart entry can use it: `value` = { on, colour (index) }.
export default function BowAddon({ value, onChange }) {
  const chosen = BOW_ADDON.colours[value.colour]
  return (
    <div className={`numbers-upsell${value.on ? ' on' : ''}`}>
      <label className="numbers-upsell-head">
        <input type="checkbox" checked={value.on} onChange={(e) => onChange({ ...value, on: e.target.checked })} />
        <span>{BOW_ADDON.label} <em style={{ color: 'var(--gold)', fontStyle: 'normal' }}>{BOW_ADDON.hint}</em></span>
      </label>
      {value.on && (
        <div className="numbers-upsell-body">
          <div className="trio-label">Bow colour: <strong>{chosen.name}</strong></div>
          <ColourChips options={BOW_ADDON.colours} selected={value.colour} onSelect={(i) => onChange({ ...value, colour: i })} label="Bow colour" />
        </div>
      )}
    </div>
  )
}

export const useBow = () => useState({ on: false, colour: 0 })
