'use client'
import { useState } from 'react'
import { useCartStore } from '@/lib/cartStore'
import { NEW_SETS, BOW_ADDON } from '@/lib/newSets'
import ColourChips from '@/components/ColourChips'
import MediaGallery from '@/components/MediaGallery'
import BowAddon, { useBow } from '@/components/BowAddon'

const slug = (s) => s.replace(/\W+/g, '-').toLowerCase()

// Config-driven product page for the Cat Set, Number Sets and Ceiling Balloons.
// Optional parts (all driven by NEW_SETS[id]): colour scheme chips, number input,
// quantity dropdown with tiered prices, and the +$9 bow add-on.
export default function SetProduct({ id }) {
  const cfg = NEW_SETS[id]
  const addItem = useCartStore((s) => s.addItem)
  const [scheme, setScheme] = useState(0)
  const [digits, setDigits] = useState(cfg.numberField?.initial ?? '')
  const [text, setText] = useState('')
  const [opt, setOpt] = useState(0)
  const [qty, setQty] = useState(cfg.tiers?.[0].qty)
  const [bow, setBow] = useBow()
  const [toast, setToast] = useState(false)

  const option = cfg.options?.[opt]
  const maxDigits = option?.maxDigits ?? cfg.numberField?.maxDigits
  const base = option ? option.price : cfg.tiers ? cfg.tiers.find((t) => t.qty === qty).price : cfg.price
  const bowCost = cfg.bow && bow.on ? BOW_ADDON.price : 0
  const total = base + bowCost
  const digitsOk = (!cfg.numberField || (digits.length >= 1 && digits.length <= maxDigits)) &&
    (!cfg.textField || text.trim().length > 0)
  const schemeName = cfg.schemes?.[scheme]?.name
  const bowName = BOW_ADDON.colours[bow.colour].name

  const add = () => {
    let name = cfg.name
    const lines = []
    if (cfg.numberField) name += ` — ${digits}`
    if (option) name += ` (${option.label})`
    if (cfg.textField) name += ` — “${text.trim()}”`
    if (schemeName) name += `, ${schemeName}`
    if (cfg.tiers) name += ` — ${qty} balloons`
    if (option) lines.push(`Option: ${option.label}`)
    if (cfg.numberField) lines.push(`Number: ${digits}`)
    if (cfg.textField) lines.push(`Text: ${text.trim()}`)
    if (schemeName) lines.push(`${cfg.colourLabel || 'Colour scheme'}: ${schemeName}`)
    if (cfg.tiers) lines.push(`Quantity: ${qty} balloons`)
    if (bowCost) lines.push(`Bow: ${bowName}`)
    addItem({
      id: [cfg.id, option && option.id, cfg.numberField && digits, cfg.textField && slug(text.trim()), schemeName && slug(schemeName), cfg.tiers && qty, bowCost && `bow-${slug(bowName)}`].filter(Boolean).join('-'),
      name,
      price: total,
      image: cfg.image,
      category: cfg.id,
      customizations: { basePrice: base, bowCost, lines },
    })
    setToast(true)
    setTimeout(() => setToast(false), 3000)
  }

  return (
    <div className="trio-layout">
      <div className="trio-media">
        <MediaGallery images={cfg.images} name={cfg.name} focus={cfg.schemes?.[scheme]?.image ? cfg.images.indexOf(cfg.schemes[scheme].image) : undefined} />
        {cfg.photoNote && <p className="trio-number-hint" style={{ marginTop: 12 }}>{cfg.photoNote}</p>}
      </div>
      <div className="trio-info">
        <h1>{cfg.name}</h1>
        <div className="trio-price">
          ${total} CAD
          {cfg.tiers && <small className="trio-price-note"> {qty} balloons</small>}
        </div>
        <p>{cfg.blurb}</p>

        {cfg.options && (
          <div className="form-group" style={{ maxWidth: 280, marginBottom: 20 }}>
            <label htmlFor="set-option">Option</label>
            <select id="set-option" value={opt} onChange={(e) => { const i = Number(e.target.value); setOpt(i); setDigits((d) => d.slice(0, cfg.options[i].maxDigits)) }}>
              {cfg.options.map((o, i) => (
                <option key={o.id} value={i}>{o.label} — ${o.price}</option>
              ))}
            </select>
          </div>
        )}

        {cfg.numberField && (
          <div className="form-group trio-number">
            <label htmlFor="set-digits">Your number</label>
            <input
              id="set-digits"
              inputMode="numeric"
              maxLength={maxDigits}
              value={digits}
              onChange={(e) => setDigits(e.target.value.replace(/\D/g, '').slice(0, maxDigits))}
              placeholder={cfg.numberField.initial}
            />
            <small className="trio-number-hint">{maxDigits === 1 ? 'One digit, 0–9' : 'One or two digits, 0–99'}</small>
          </div>
        )}

        {cfg.textField && (
          <div className="form-group trio-number">
            <label htmlFor="set-text">{cfg.textField.label}</label>
            <input
              id="set-text"
              type="text"
              maxLength={cfg.textField.maxLength}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={cfg.textField.placeholder}
            />
            <small className="trio-number-hint">Up to {cfg.textField.maxLength} characters</small>
          </div>
        )}

        {cfg.schemes && (
          <>
            <div className="trio-label">{cfg.colourLabel || 'Colour scheme'}: <strong>{schemeName}</strong></div>
            <ColourChips options={cfg.schemes} selected={scheme} onSelect={setScheme} label="Colour scheme" />
          </>
        )}

        {cfg.tiers && (
          <div className="form-group" style={{ maxWidth: 280, marginBottom: 20 }}>
            <label htmlFor="set-qty">Quantity</label>
            <select id="set-qty" value={qty} onChange={(e) => setQty(Number(e.target.value))}>
              {cfg.tiers.map((t) => (
                <option key={t.qty} value={t.qty}>{t.qty} balloons — ${t.price}</option>
              ))}
            </select>
          </div>
        )}

        {cfg.bow && <BowAddon value={bow} onChange={setBow} />}

        <div className="trio-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={add} disabled={!digitsOk}>
            Add to Cart — ${total}
          </button>
        </div>
        <div className="trio-delivery">{cfg.deliveryIncluded ? 'Prices include delivery in Calgary. ' : ''}Same-day delivery available in Calgary.{cfg.deliveryIncluded ? '' : ' Free on orders $100+'}</div>
        {toast && <div className="toast">Added {cfg.name} to cart</div>}
      </div>
    </div>
  )
}
