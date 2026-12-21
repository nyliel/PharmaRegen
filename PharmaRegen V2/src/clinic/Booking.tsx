import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Copy, HelpCircle, ReceiptText, Sparkles, UserCheck } from 'lucide-react'
import { DateTime } from 'luxon'
import { money, type Service as PublicService } from '../catalog'
import type { Config } from '../../server/rules'
import './clinic.css'

export type Props = { variant?: number; confirmation?: number }
export type Visit = { id: string; starts: string; visit: number; provider: string; name: string; minutes: number; status: string; reminder: string; sent: boolean }
export type Order = { id: string; title: string; treatment: string; amount: number; quantity: number; contact: { name: string; email: string }; created: string; consult: boolean; deadline: number; visits: Visit[] }
type Catalogue = { services: PublicService[]; settings: Config['settings'] } & Pick<Config['schedule'], 'window' | 'notice' | 'cancel' | 'consultMinutes'> & { today: string }
type Slot = { time: string; provider: string; name: string; minutes: number }
type When = Slot & { date: string }
type Diary = { date: string; slots: Slot[] }

export const uk = (value: string) => DateTime.fromISO(value, { zone: 'Europe/London', locale: 'en-GB' })
export const friendly = (value: string) => uk(value).toFormat("EEE d MMM yyyy · HH:mm ZZZZ")
export const active = (v: Visit) => ['confirmed', 'rescheduled', 'pending'].includes(v.status)

export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message) }
}

export async function request<T = any>(route: string, body?: unknown): Promise<T> {
  let r: Response, data: any
  try {
    r = await fetch('/api/' + route, body === undefined ? { cache: 'no-store' } : {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-clinic': '1' }, body: JSON.stringify(body)
    })
    data = await r.json()
  } catch { throw new ApiError('Connection interrupted. Check your network and try again.', 0) }
  if (!r.ok) throw new ApiError(data.error || 'Request failed. Please try again.', r.status)
  return data
}

export const Notice = ({ error }: { error: string }) => error ? <div className="clinic-warning" role="alert">{error}</div> : null

function newCode() {
  return [...crypto.getRandomValues(new Uint8Array(32))].map(n => n.toString(16).padStart(2, '0')).join('')
}

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const PLACEHOLDER_TIMES = ['09:00', '10:30', '11:30', '13:00', '14:30', '16:00']

export function Calendar({
  catalogue, treatment, consult, duration, onChange, choice, visit, code, reloadKey = 0
}: {
  catalogue: Pick<Catalogue, 'today' | 'window'>
  treatment?: string
  consult: boolean
  duration?: number
  onChange: (s?: When) => void
  choice?: When
  visit?: Visit
  code?: string
  reloadKey?: number
}) {
  const todayDt = uk(catalogue.today).startOf('day')
  const maxDate = todayDt.plus({ days: catalogue.window })
  const minMonth = todayDt.startOf('month')
  const maxMonth = maxDate.startOf('month')

  const [viewMonth, setViewMonth] = useState<string>(() => {
    const initial = choice ? uk(choice.date).startOf('month') : minMonth
    return (initial < minMonth ? minMonth : initial > maxMonth ? maxMonth : initial).toISODate()!
  })
  const [selected, setDate] = useState<string | undefined>(choice?.date)
  const [days, setDays] = useState<Diary[]>([])
  const [loading, setLoading] = useState(Boolean(treatment))
  const [reload, setReload] = useState(0)
  const [error, fail] = useState('')
  const manualNav = useRef(false)

  useEffect(() => {
    manualNav.current = false
    if (!choice) {
      setViewMonth(minMonth.toISODate()!)
      setDate(undefined)
    } else {
      const m = uk(choice.date).startOf('month')
      setViewMonth((m < minMonth ? minMonth : m > maxMonth ? maxMonth : m).toISODate()!)
      setDate(choice.date)
    }
  }, [treatment, consult])

  const monthStart = uk(viewMonth).startOf('month')
  const monthEnd = monthStart.endOf('month').startOf('day')
  const queryStart = monthStart < todayDt ? todayDt : monthStart
  const queryEnd = monthEnd > maxDate ? maxDate : monthEnd
  const queryCount = queryStart <= queryEnd ? Math.round(queryEnd.diff(queryStart, 'days').days) + 1 : 0

  useEffect(() => {
    if (!treatment || queryCount <= 0) {
      setDays([])
      setLoading(false)
      fail('')
      return
    }
    let stale = false
    setLoading(true)
    fail('')
    request<Diary[]>('slots', {
      treatment,
      consult,
      date: queryStart.toISODate(),
      count: queryCount,
      visit: visit?.id,
      code
    }).then(rows => {
      if (stale) return
      const filtered = rows.map(r => ({
        date: r.date,
        slots: r.slots.filter(s => s.time !== visit?.starts)
      }))
      const hasAny = filtered.some(r => r.slots.length > 0)
      if (!hasAny && !manualNav.current && !choice) {
        const nextM = monthStart.plus({ months: 1 })
        if (nextM <= maxMonth) {
          setViewMonth(nextM.toISODate()!)
          return
        }
      }
      setDays(filtered)
      setDate(current =>
        filtered.find(x => x.date === current && x.slots.length)?.date ??
        filtered.find(x => x.slots.length)?.date
      )
    }).catch(e => {
      if (!stale) fail(e.message)
    }).finally(() => {
      if (!stale) setLoading(false)
    })
    return () => { stale = true }
  }, [viewMonth, treatment, consult, reload, reloadKey, visit?.id, visit?.starts, code])

  const canPrev = monthStart > minMonth
  const canNext = monthStart < maxMonth

  const goMonth = (delta: number) => {
    manualNav.current = true
    onChange()
    setDate(undefined)
    setViewMonth(monthStart.plus({ months: delta }).toISODate()!)
  }

  const slotMap = new Map(days.map(d => [d.date, d.slots]))
  const leadingEmpty = monthStart.weekday - 1
  const daysInMonth = monthStart.daysInMonth ?? 30
  const currentSlots = selected ? (slotMap.get(selected) ?? []) : []
  const multiProvider = new Set(currentSlots.map(s => s.provider)).size > 1

  return (
    <div className="booking-picker">
      <div className="booking-cal-col">
        <div className="booking-cal-label">Choose a date</div>
        <div className="booking-month-nav">
          <button
            type="button"
            className="booking-nav-circle"
            disabled={!canPrev}
            onClick={() => goMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft size={16} />
          </button>
          <strong className="booking-month-title">{monthStart.toFormat('MMMM yyyy')}</strong>
          <button
            type="button"
            className="booking-nav-circle"
            disabled={!canNext}
            onClick={() => goMonth(1)}
            aria-label="Next month"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="booking-weekdays" aria-hidden="true">
          {WEEKDAYS.map((d, i) => <span key={i}>{d}</span>)}
        </div>

        <div className="booking-grid" role="group" aria-label={monthStart.toFormat('MMMM yyyy')}>
          {Array.from({ length: leadingEmpty }, (_, i) => (
            <span key={'empty-' + i} className="booking-day-spacer" aria-hidden="true" />
          ))}
          {Array.from({ length: daysInMonth }, (_, idx) => {
            const d = monthStart.plus({ days: idx })
            const iso = d.toISODate()!
            const inWindow = d >= todayDt && d <= maxDate
            const daySlots = slotMap.get(iso) ?? []
            const hasSlots = Boolean(treatment) && !loading && inWindow && daySlots.length > 0
            const isSelected = selected === iso && hasSlots
            const isAvailable = hasSlots
            const label = d.toFormat('cccc d MMMM yyyy') + (
              !treatment ? ', select a treatment first' :
              !inWindow ? ', unavailable' :
              daySlots.length ? `, ${daySlots.length} time${daySlots.length === 1 ? '' : 's'} available` : ', no times available'
            )
            return (
              <button
                key={iso}
                type="button"
                className={'booking-day' + (isAvailable ? ' is-available' : '') + (isSelected ? ' is-selected' : '')}
                disabled={!isAvailable}
                aria-pressed={isSelected}
                aria-label={label}
                onClick={() => {
                  onChange()
                  setDate(iso)
                }}
              >
                {d.day}
              </button>
            )
          })}
        </div>
      </div>

      <div className="booking-times-col">
        <div className="booking-times-head">
          <span className="booking-cal-label">Available times</span>
          <small className="booking-tz">UK time</small>
        </div>

        {!treatment ? (
          <>
            <p className="booking-times-hint">Select a treatment to view live times.</p>
            <div className="booking-times-placeholder" aria-hidden="true">
              {PLACEHOLDER_TIMES.map(t => <div key={t} className="booking-slot-ghost">{t}</div>)}
            </div>
          </>
        ) : error ? (
          <div className="booking-times-error">
            <Notice error={error} />
            <button className="clinic-link" type="button" onClick={() => setReload(x => x + 1)}>Try again</button>
          </div>
        ) : loading ? (
          <div className="booking-times-loading" role="status">
            <p className="booking-times-hint">Checking live availability…</p>
            <div className="booking-times-placeholder" aria-hidden="true">
              {PLACEHOLDER_TIMES.map(t => <div key={t} className="booking-slot-ghost is-pulse">{t}</div>)}
            </div>
          </div>
        ) : !selected || !currentSlots.length ? (
          <p className="booking-times-hint" role="status">
            No times available in {monthStart.toFormat('MMMM')}. Try another month or contact the clinic.
          </p>
        ) : (
          <>
            <p className="booking-times-hint">
              {uk(selected).toFormat('EEE d MMM')}
              {duration ? ` · ${duration} min` : ''}
            </p>
            <div className="booking-times-grid">
              {currentSlots.map(s => {
                const pressed = choice?.time === s.time && choice?.provider === s.provider
                return (
                  <button
                    key={s.provider + s.time}
                    type="button"
                    className="booking-slot"
                    aria-pressed={pressed}
                    onClick={() => onChange({ ...s, date: selected })}
                  >
                    <span>{uk(s.time).toFormat('HH:mm')}</span>
                    {multiProvider && <small>{s.name}</small>}
                  </button>
                )
              })}
            </div>
          </>
        )}

        <p className="booking-suitability-note">
          {consult
            ? 'First visit is an initial consultation. Your practitioner will assess suitability before any treatment.'
            : 'Your practitioner will confirm treatment suitability.'}
        </p>
      </div>
    </div>
  )
}

function BookingForm({
  c,
  manual = false,
  onComplete,
  onRefreshCatalog
}: {
  c: Catalogue
  manual?: boolean
  onComplete?: (order: Order, code: string) => void
  onRefreshCatalog?: () => Promise<void>
}) {
  const [query] = useState(() => {
    try { return new URLSearchParams(!manual && JSON.parse(sessionStorage.getItem('pr-choice') || '{}') || {}) }
    catch { return new URLSearchParams() }
  })
  useEffect(() => { if (!manual) sessionStorage.removeItem('pr-choice') }, [manual])

  const trap = useRef<HTMLInputElement>(null)
  const offered = c.services.filter(s => s.enabled)
  const hairServices = offered.filter(s => s.category === 'hair')
  const skinServices = offered.filter(s => s.category === 'skin')
  const consultServices = offered.filter(s => s.consult)

  const key = 'clinic.pending'
  const pending = !manual && sessionStorage.getItem(key)

  const [id, select] = useState(() => {
    const qId = query.get('t') || ''
    return offered.some(s => s.id === qId) ? qId : ''
  })
  const s = offered.find(t => t.id === id)
  const [n, choose] = useState<1 | 3 | 6>(() => {
    const qN = Number(query.get('n'))
    return qN === 3 || qN === 6 ? qN : 1
  })
  const qty: 1 | 3 | 6 = s?.prices[n] ? n : 1

  const [unsure, setUnsure] = useState(() => !manual && new URLSearchParams(location.search).has('consultation'))
  const [menuOpen, setMenuOpen] = useState(false)
  const [stage, setStage] = useState<'select' | 'details'>('select')
  const [choice, pick] = useState<When>()
  const [contact, setContact] = useState({ name: '', email: '' })
  const [accepted, setAccepted] = useState(false)
  const [error, fail] = useState('')
  const [busy, setBusy] = useState(false)
  const [retry, setRetry] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const detailsHeadingRef = useRef<HTMLHeadingElement>(null)
  const selectorWrapRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const code = useRef('')

  const amount = s?.prices[qty] ?? 0
  const duration = s ? (s.consult ? c.consultMinutes : s.minutes) : 0

  useEffect(() => {
    if (!menuOpen) return
    const onPointer = (e: PointerEvent) => {
      if (!selectorWrapRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        triggerRef.current?.focus()
        return
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const items = [...(selectorWrapRef.current?.querySelectorAll<HTMLButtonElement>('#booking-treatment-menu button') ?? [])]
        if (!items.length) return
        const idx = items.indexOf(document.activeElement as HTMLButtonElement)
        const next = e.key === 'ArrowDown'
          ? items[(idx + 1) % items.length]
          : items[(idx - 1 + items.length) % items.length]
        e.preventDefault()
        next?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const chooseTreatment = (nextId: string) => {
    setUnsure(false)
    setMenuOpen(false)
    fail('')
    if (nextId !== id) {
      select(nextId)
      choose(1)
      pick(undefined)
    }
  }

  const openDetails = () => {
    if (!s || !choice) return
    fail('')
    setStage('details')
    requestAnimationFrame(() => detailsHeadingRef.current?.focus())
  }

  const backToSelect = () => {
    fail('')
    setStage('select')
  }

  const complete = (o: Order, k: string) => {
    if (onComplete) return onComplete(o, k)
    sessionStorage.removeItem(key)
    sessionStorage.setItem('clinic.access', k)
    location.assign('/confirmation')
  }

  async function reserve() {
    if (busy || !s || !choice) return
    setBusy(true)
    fail('')
    const k = code.current || newCode()
    code.current = k
    if (!manual) sessionStorage.setItem(key, k)
    try {
      const order = await request<Order>(manual ? 'manual' : 'reserve', {
        ...choice,
        code: k,
        treatment: s.id,
        quantity: qty,
        amount,
        contact,
        consult: s.consult,
        deadline: c.cancel,
        accepted: true,
        website: trap.current?.value ?? ''
      })
      complete(order, k)
    } catch (e: any) {
      fail(e.message)
      if (e.status && e.status < 500) {
        if (!manual) sessionStorage.removeItem(key)
        code.current = ''
        if (e.status === 409) {
          pick(undefined)
          setReloadKey(r => r + 1)
          setStage('select')
          void onRefreshCatalog?.()
        }
      } else {
        setRetry(true)
      }
    } finally {
      setBusy(false)
    }
  }

  async function restore() {
    if (!pending) return
    setBusy(true)
    try {
      complete(await request('manage', { code: pending }), pending)
    } catch (e: any) {
      if (e.status === 404) sessionStorage.removeItem(key)
      fail(e.message)
    } finally {
      setBusy(false)
    }
  }

  const card = (
    <div className="booking-card">
      {pending && !code.current && (
        <div className="booking-restore" role="status">
          <span>An earlier confirmation was interrupted.</span>
          <button type="button" className="clinic-link" disabled={busy} onClick={restore}>Check reservation</button>
        </div>
      )}

      {stage === 'select' ? (
        <div key="select" className="booking-stage-panel">
          <div className="booking-field-group" ref={selectorWrapRef}>
            <label className="booking-field-label" htmlFor="booking-treatment-trigger">Treatment</label>
            <div className="booking-select-wrap">
              <button
                id="booking-treatment-trigger"
                ref={triggerRef}
                type="button"
                className={'booking-trigger' + (menuOpen ? ' is-open' : '') + (s || unsure ? ' has-value' : '')}
                aria-expanded={menuOpen}
                aria-controls="booking-treatment-menu"
                onClick={() => setMenuOpen(v => !v)}
              >
                <span className="booking-trigger-main">
                  {unsure ? (
                    <>
                      <span className="booking-trigger-name">Not sure which treatment?</span>
                      <span className="booking-trigger-meta">Consultation guidance</span>
                    </>
                  ) : s ? (
                    <>
                      <span className="booking-trigger-name">{s.name}</span>
                      <span className="booking-trigger-meta">
                        {duration} min · {money(amount)}
                      </span>
                    </>
                  ) : (
                    <span className="booking-trigger-placeholder">Select a treatment</span>
                  )}
                </span>
                <ChevronDown size={18} className="booking-chevron" aria-hidden="true" />
              </button>

              {menuOpen && (
                <div id="booking-treatment-menu" className="booking-menu" role="region" aria-label="Treatment options">
                  {([
                    ['Hair and Scalp', hairServices],
                    ['Skin and Facial Aesthetics', skinServices]
                  ] as const).map(([groupTitle, list]) => list.length > 0 && (
                    <div key={groupTitle} className="booking-menu-group">
                      <div className="booking-menu-heading">{groupTitle}</div>
                      {list.map(item => {
                        const activeItem = !unsure && item.id === s?.id
                        const itemDuration = item.consult ? c.consultMinutes : item.minutes
                        return (
                          <button
                            key={item.id}
                            type="button"
                            className={'booking-menu-item' + (activeItem ? ' is-active' : '')}
                            aria-pressed={activeItem}
                            onClick={() => chooseTreatment(item.id)}
                          >
                            <span className="booking-item-info">
                              <span className="booking-item-name">{item.name}</span>
                              <small className="booking-item-meta">
                                {itemDuration} min{item.consult ? ' · Initial consultation' : ''}
                              </small>
                            </span>
                            <span className="booking-item-price">{money(item.prices[1])}</span>
                          </button>
                        )
                      })}
                    </div>
                  ))}

                  {!offered.length && (
                    <p className="booking-menu-empty">Online reservations are currently unavailable. Please contact the clinic.</p>
                  )}

                  <div className="booking-menu-divider" />
                  <button
                    type="button"
                    className={'booking-menu-item is-unsure' + (unsure ? ' is-active' : '')}
                    aria-pressed={unsure}
                    onClick={() => {
                      setUnsure(true)
                      setMenuOpen(false)
                      pick(undefined)
                      fail('')
                    }}
                  >
                    <span className="booking-item-info">
                      <span className="booking-item-name">Not sure which treatment?</span>
                      <small className="booking-item-meta">Explore a consultation or compare options</small>
                    </span>
                    <HelpCircle size={17} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {s && !unsure && (
              <div className="booking-service-meta">
                <span><Clock size={14} aria-hidden="true" /> {duration} min</span>
                {s.practitioners && s.practitioners.length > 0 && (
                  <span><UserCheck size={14} aria-hidden="true" /> {s.practitioners.map(p => p.name).join(', ')}</span>
                )}
                {s.consult && (
                  <span className="booking-pill-tag"><Sparkles size={13} aria-hidden="true" /> Initial consultation</span>
                )}
              </div>
            )}

            {s && !unsure && Object.keys(s.prices).length > 1 && (
              <div className="booking-packages" role="group" aria-label="Number of sessions">
                {Object.entries(s.prices).map(([num, price]) => {
                  const numVal = Number(num) as 1 | 3 | 6
                  return (
                    <button
                      key={num}
                      type="button"
                      className="booking-pack-pill"
                      aria-pressed={qty === numVal}
                      onClick={() => choose(numVal)}
                    >
                      <span>{num} session{num === '1' ? '' : 's'}</span>
                      <b>{money(price)}</b>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="booking-divider" />

          {!s && !unsure ? (
            <p className="booking-intro">Choose a treatment to see its price, session options and available times. <a href="/booking?consultation">Not sure where to start?</a></p>
          ) : unsure ? (
            <div className="booking-unsure-panel">
              <h2>Start with a clinical conversation</h2>
              <p>
                Every visit begins with a suitability assessment and never commits you to treatment.
                The clinic is still confirming its fees, so you can’t yet book a standalone consultation online.
              </p>
              {consultServices.length > 0 && (
                <div className="booking-consult-list">
                  <div className="booking-cal-label">Treatments starting with a consultation</div>
                  <div className="booking-consult-pills">
                    {consultServices.map(cs => (
                      <button key={cs.id} type="button" className="booking-pack-pill" onClick={() => chooseTreatment(cs.id)}>
                        <span>{cs.name}</span>
                        <b>{c.consultMinutes} min</b>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="booking-unsure-actions">
                <a className="clinic-button" href="/contact">Contact clinic for a consultation <ArrowRight size={16} /></a>
                <a className="clinic-light" href="/compare">Compare treatments</a>
                <button type="button" className="clinic-link" onClick={() => { setUnsure(false); setMenuOpen(true) }}>
                  Choose a treatment instead
                </button>
              </div>
              {(c.settings.email || c.settings.phone) && (
                <p className="booking-unsure-contact">
                  {c.settings.email && <a href={'mailto:' + c.settings.email}>{c.settings.email}</a>}
                  {c.settings.email && c.settings.phone && ' · '}
                  {c.settings.phone && <a href={'tel:' + c.settings.phone.replace(/[^+0-9]/g, '')}>{c.settings.phone}</a>}
                </p>
              )}
            </div>
          ) : (
            <Calendar
              catalogue={c}
              treatment={s?.id}
              consult={Boolean(s?.consult)}
              duration={duration}
              onChange={pick}
              choice={choice}
              reloadKey={reloadKey}
            />
          )}

          <Notice error={error} />

          {s && !unsure && <><div className="booking-divider" />

          <div className="booking-footer">
            <div className="booking-summary" aria-live="polite">
              <span className="booking-summary-label">
                {s?.consult ? 'Your consultation request' : 'Your appointment'}
              </span>
              {choice ? (
                <div className="booking-summary-value">
                  <strong>{s.name}{qty > 1 ? ` · ${qty} sessions` : ''}</strong>
                  <span>
                    {uk(choice.time).toFormat('EEE d MMM yyyy · HH:mm')} · {choice.minutes} min · <b>{money(amount)}</b>
                  </span>
                </div>
              ) : (
                <div className="booking-summary-value">
                  <strong>{s.name}{qty > 1 ? ` · ${qty} sessions` : ''} · {money(amount)}</strong>
                  <span>{qty>1?'Package total. Choose your first visit now and arrange the rest later.':'Choose a date and time above to continue.'}</span>
                </div>
              )}
            </div>

            <button
              type="button"
              className="booking-continue"
              disabled={busy || !s || !choice || unsure || Boolean(pending && !code.current)}
              onClick={openDetails}
            >
              Continue <ArrowRight size={16} />
            </button>
          </div></>}
        </div>
      ) : (
        <form
          key="details"
          className="booking-stage-panel"
          onSubmit={e => {
            e.preventDefault()
            void reserve()
          }}
        >
          <label className="clinic-vh" aria-hidden="true">
            Leave blank
            <input type="text" name="website" ref={trap} tabIndex={-1} autoComplete="off" />
          </label>

          <h2 ref={detailsHeadingRef} tabIndex={-1} className="booking-details-heading">
            {s?.consult ? 'Complete your consultation request' : 'Complete your appointment request'}
          </h2>

          {s && choice && (
            <div className="booking-recap">
              <div className="booking-recap-info">
                <span className="booking-pill-tag">
                  {s.consult ? 'Initial consultation' : 'Appointment request'}
                </span>
                <strong>{s.name}{qty > 1 ? ` · ${qty} sessions` : ''} · {money(amount)}</strong>
                <span>{friendly(choice.time)} · {choice.name} · {choice.minutes} min</span>
              </div>
              <button type="button" className="clinic-light booking-change-btn" disabled={busy || retry} onClick={backToSelect}>
                Change
              </button>
            </div>
          )}

          <p className="booking-privacy-lead">
            Private preview — please use fictional details only and omit medical details.
          </p>

          <div className="booking-form-grid">
            <label>
              Full name
              <input
                required
                type="text"
                autoComplete="off"
                minLength={2}
                maxLength={80}
                value={contact.name}
                onChange={e => setContact({ ...contact, name: e.target.value })}
              />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                autoComplete="off"
                maxLength={254}
                value={contact.email}
                onChange={e => setContact({ ...contact, email: e.target.value })}
              />
            </label>
          </div>

          <p className="booking-terms-note">
            Change or cancel online up to {c.cancel} hours before your visit. No payment is taken today.
            {s?.consult ? ' Your first visit is a consultation; any treatment fee is unconfirmed until assessment.' : ''}
          </p>

          <label className="clinic-check booking-consent">
            <input type="checkbox" required checked={accepted} onChange={e => setAccepted(e.target.checked)} />
            <span>
              I have read the <a className="clinic-link" href="/terms" target="_blank" rel="noreferrer">booking terms</a> and{' '}
              <a className="clinic-link" href="/privacy" target="_blank" rel="noreferrer">privacy notice</a>. I understand this is an appointment request (demonstration only) — any treatment requires a clinical suitability assessment and separate consent.
            </span>
          </label>

          <Notice error={error} />

          <div className="booking-details-actions">
            <button type="button" className="clinic-light" disabled={busy || retry} onClick={backToSelect}>
              <ArrowLeft size={16} /> Edit appointment
            </button>
            <button type="submit" className="booking-continue" disabled={busy || !s || !choice}>
              {busy ? 'Checking availability…' : retry ? 'Retry confirmation' : s?.consult ? 'Request consultation' : 'Confirm appointment request'}
              <ArrowRight size={16} />
            </button>
          </div>
        </form>
      )}
    </div>
  )

  if (manual) return card

  return (
    <div className="booking-stage">
      <div className="booking-bloom champagne" aria-hidden="true" />
      <div className="booking-shell">
        <header className="booking-header">
          <h1>Book your appointment.</h1>
          <p className="booking-subtitle">Private preview · Use fictional details only. No payment is taken.</p>
        </header>
        {card}
        <div className="booking-below">
          <div className="booking-manage-pill">
            <span>Already booked?</span>
            <a href="/manage">Manage your booking</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export function PrivateLink({ code }: { code: string }) {
  const [copied, done] = useState(false)
  return (
    <div className="booking-private-link">
      <p>Anyone with your private link can view and change this reservation. Store it securely.</p>
      <label>Private code<input readOnly value={code} onFocus={e => e.target.select()} /></label>
      <button type="button" className="clinic-light" onClick={async () => {
        try { await navigator.clipboard.writeText(location.origin + '/manage#' + code); done(true) } catch { done(false) }
      }}><Copy size={15} />{copied ? 'Link copied' : 'Copy private link'}</button>
    </div>
  )
}

export function ManageVisits({ c, o, code, update, staff = false }: { c: Pick<Catalogue, 'today' | 'window'>; o: Order; code?: string; update: (o: Order) => void; staff?: boolean }) {
  const [editing, edit] = useState<Visit | 'next'>()
  const [choice, pick] = useState<When>()
  const [error, fail] = useState('')
  const [busy, setBusy] = useState(false)
  const visits = o.visits.filter(v => v.status !== 'cancelled')
  const last = visits.at(-1)
  const n = last ? last.visit + 1 : o.consult ? 0 : 1
  const next = (!last || last.status === 'completed') && n <= o.quantity

  const change = async (action: string, v?: Visit) => {
    if (busy) return
    if (['cancelled', 'no-show', 'completed'].includes(action) && !window.confirm(action === 'cancelled' ? 'Cancel this appointment?' : 'Mark this appointment as ' + action + '?')) return
    setBusy(true); fail('')
    try {
      const result = await request<Order>(staff ? 'edit' : 'change', { code, order: o.id, id: v?.id, previous: v?.starts, action, when: choice })
      edit(undefined); pick(undefined); update(result)
    } catch (e: any) { fail(e.message) } finally { setBusy(false) }
  }

  return (
    <>
      <h2>{o.title}</h2>
      <p>{o.quantity} session{o.quantity > 1 ? 's' : ''} · {money(o.amount)} · {o.visits.filter(v => v.visit && v.status === 'completed').length} completed</p>
      <p>{o.contact.name}<br />{o.contact.email}</p>
      {o.visits.map(v => (
        <div className="clinic-visit" key={v.id}>
          <div className="clinic-row">
            <strong>{v.visit ? 'Session ' + v.visit : 'Consultation'}</strong>
            <small>{v.status}</small>
          </div>
          <p>{friendly(v.starts)}<br />{v.name} · {v.minutes} minutes</p>
          {active(v) && !editing && (staff || +uk(v.starts) - Date.now() >= o.deadline * 3600000 ? (
            <div className="clinic-actions">
              <button className="clinic-light" disabled={busy} onClick={() => edit(v)}>Reschedule</button>
              <button className="clinic-link" disabled={busy} onClick={() => change('cancelled', v)}>Cancel visit</button>
              {staff && [v.status === 'pending' ? 'confirmed' : 'pending', 'completed', 'no-show', ...(!v.sent ? ['sent'] : [])].map(a =>
                <button className="clinic-link" key={a} disabled={busy} onClick={() => change(a, v)}>Mark {a === 'sent' ? 'reminder sent' : a}</button>)}
            </div>
          ) : <p>The online deadline has passed. Please contact the clinic.</p>)}
        </div>
      ))}
      {next && !editing && <button className="clinic-button" onClick={() => edit('next')}>Arrange {n ? 'session ' + n : 'a consultation'}</button>}
      {editing && (
        <div className="booking-reschedule">
          <Calendar
            catalogue={c}
            treatment={o.treatment}
            consult={editing === 'next' ? n === 0 : !editing.visit}
            choice={choice}
            onChange={pick}
            visit={editing === 'next' ? undefined : editing}
            code={code}
          />
          <div className="clinic-actions">
            <button className="clinic-light" disabled={busy} onClick={() => { pick(undefined); edit(undefined) }}>Keep details</button>
            <button className="clinic-button" disabled={!choice || busy} onClick={() => editing === 'next' ? change('next') : change('rescheduled', editing)}>Confirm new time</button>
          </div>
        </div>
      )}
      <Notice error={error} />
      <small>Online changes close {o.deadline} hours before each visit.</small>
    </>
  )
}

function Manage({ c, variant, error: catalogError }: { c?: Catalogue; variant: number; error: string }) {
  const confirmation = location.pathname === '/confirmation'
  const [code, setCode] = useState('')
  const [o, set] = useState<Order>()
  const [error, fail] = useState('')

  const load = async (k: string) => {
    fail('')
    try {
      set(await request('manage', { code: k }))
      sessionStorage.setItem('clinic.access', k)
    } catch (e: any) { fail(e.message) }
  }

  useEffect(() => {
    function openLink() {
      const k = location.hash.slice(1) || sessionStorage.getItem('clinic.access')
      if (location.hash) history.replaceState(null, '', location.pathname)
      if (k) { set(undefined); setCode(k); void load(k) }
    }
    openLink()
    window.addEventListener('hashchange', openLink)
    return () => window.removeEventListener('hashchange', openLink)
  }, [])

  const isConsult = Boolean(o && (o.consult || o.visits[0]?.visit === 0))

  return (
    <div className="booking-stage">
      <div className="booking-bloom champagne" aria-hidden="true" />
      <div className="booking-shell booking-shell-manage" data-variant={variant}>
        <header className="booking-header">
          {o && confirmation && <div className="clinic-tick booking-tick-centre"><Check /></div>}
          <h1>
            {o
              ? confirmation
                ? isConsult ? 'Consultation request received' : 'Appointment request received'
                : 'Manage your visit'
              : 'Find your visit'}
          </h1>
          <p className="booking-subtitle">
            {o && confirmation
              ? 'Suitability assessment and consent are discussed separately before any treatment.'
              : 'Private demonstration · Fictional details only'}
          </p>
        </header>

        <div className="booking-card booking-manage-card">
          {catalogError ? (
            <><Notice error={catalogError} /><button className="clinic-link" onClick={() => location.reload()}>Reload</button></>
          ) : !c ? (
            <p role="status">Opening the diary…</p>
          ) : o ? (
            <div className="booking-manage-grid">
              <div className="booking-manage-main">
                <ManageVisits c={c} o={o} update={set} code={code} />
              </div>
              <aside className="booking-manage-side">
                <div className="booking-manage-side-head"><ReceiptText size={18} /><h2>Keep your link</h2></div>
                <PrivateLink code={code} />
                <p className="booking-manage-note">This preview saves a fictional reservation only. No email has been sent.</p>
                <button className="clinic-link" onClick={() => { sessionStorage.removeItem('clinic.access'); location.replace('/manage') }}>
                  Close private view
                </button>
              </aside>
            </div>
          ) : (
            <form className="booking-lookup-form" onSubmit={e => { e.preventDefault(); void load(code) }}>
              <label>Private code<input required type="password" value={code} autoComplete="off" onChange={e => setCode(e.target.value.trim())} /></label>
              <Notice error={error} />
              <div className="booking-details-actions">
                <a className="clinic-light" href="/booking">Book an appointment</a>
                <button className="booking-continue">View reservation <ArrowRight size={16} /></button>
              </div>
              <p className="booking-manage-note">You’ll find your code on the confirmation screen. Please keep it confidential.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Booking({ variant = 1, confirmation = 1, onComplete }: Props & { onComplete?: (o: Order, code: string) => void }) {
  const [c, set] = useState<Catalogue>()
  const [error, fail] = useState('')
  const loadCatalog = async () => {
    try { set(await request<Catalogue>('catalog')) }
    catch (e: any) { fail(e.message) }
  }
  useEffect(() => { void loadCatalog() }, [])

  const isBookingView = location.pathname === '/booking' || location.pathname === '/studio/website' || Boolean(onComplete)

  return (
    <section className="clinic-ui clinic-book" data-variant={variant}>
      {isBookingView ? (
        onComplete ? (
          error ? <><Notice error={error} /><button className="clinic-link" onClick={() => location.reload()}>Reload</button></> :
          !c ? <p role="status">Opening the diary…</p> :
          <BookingForm c={c} manual onComplete={onComplete} onRefreshCatalog={loadCatalog} />
        ) : !c ? (
          <div className="booking-stage">
            <div className="booking-bloom champagne" aria-hidden="true" />
            <div className="booking-shell">
              <header className="booking-header">
                <h1>Book your appointment.</h1>
                <p className="booking-subtitle">Private preview · Use fictional details only. No payment is taken.</p>
              </header>
              <div className="booking-card">
                {error ? <><Notice error={error} /><button className="clinic-link" onClick={() => location.reload()}>Reload</button></> : <p role="status">Opening the diary…</p>}
              </div>
            </div>
          </div>
        ) : (
          <BookingForm c={c} onRefreshCatalog={loadCatalog} />
        )
      ) : (
        <Manage c={c} variant={confirmation} error={error} />
      )}
    </section>
  )
}
