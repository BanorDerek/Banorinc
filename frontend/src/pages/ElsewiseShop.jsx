import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHead } from '../components/Blocks.jsx'
import { contact } from '../data.js'

// Gem shop for Elsewise readers: type your Player ID (Settings → Your account
// in the app), pick a pack, pay with Paystack, and the gems land in the app.
const API = 'https://api.banorinc.com/api/shop'

const naira = (n) => `₦${Number(n).toLocaleString('en-NG')}`
const PROVIDERS = { apple: 'Apple', google: 'Google', gamecenter: 'Game Center' }

async function api(path, init) {
  const res = await fetch(`${API}${path}`, { headers: { 'Content-Type': 'application/json' }, ...init })
  const body = await res.json().catch(() => null)
  return { ok: res.ok && body?.success, status: res.status, body }
}

/** After Paystack sends the buyer back: keep checking until the payment is settled. */
function OrderResult({ reference, onDone }) {
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let tries = 0
    let timer
    const check = async () => {
      tries += 1
      try {
        const r = await api(`/orders/${encodeURIComponent(reference)}`)
        if (r.ok) {
          setOrder(r.body.data.order)
          if (r.body.data.order.status !== 'pending') return
        } else if (r.status === 404 || r.status === 400) {
          setError('We could not find this payment. If you were charged, contact us with the reference below.')
          return
        }
      } catch {
        /* try again */
      }
      if (tries < 20) timer = setTimeout(check, tries < 5 ? 2000 : 5000)
      else setError('Your payment is still being confirmed. Your gems will arrive automatically once it is; you can close this page.')
    }
    check()
    return () => clearTimeout(timer)
  }, [reference])

  return (
    <div className="form shop-result" role="status" aria-live="polite">
      {order?.status === 'paid' ? (
        <>
          <p className="shop-result__big">{order.gems} gems added</p>
          <p>They are on Player <strong>{order.playerId}</strong>. Open Elsewise and they’ll be there. If the app was already open, close it and open it again.</p>
        </>
      ) : order?.status === 'failed' ? (
        <>
          <p className="shop-result__big">Payment didn’t go through</p>
          <p>No gems were added and, if anything was taken, Paystack will return it. You can try again.</p>
        </>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <p className="shop-result__big">Confirming your payment…</p>
      )}
      <p className="shop-muted">Reference: <code>{reference}</code></p>
      <button type="button" className="btn btn--line" onClick={onDone}>Buy more gems</button>
    </div>
  )
}

export default function ElsewiseShop() {
  const [params, setParams] = useSearchParams()
  const reference = params.get('reference') || params.get('trxref')

  const [packs, setPacks] = useState(null)
  const [packsError, setPacksError] = useState(false)
  const [playerInput, setPlayerInput] = useState(params.get('player') || '')
  const [player, setPlayer] = useState(null)
  const [lookupMsg, setLookupMsg] = useState(null)
  const [looking, setLooking] = useState(false)
  const [packId, setPackId] = useState('medium')
  const [email, setEmail] = useState('')
  const [paying, setPaying] = useState(false)
  const [payMsg, setPayMsg] = useState(null)

  useEffect(() => {
    document.title = 'Elsewise gem shop · Banorinc'
    api('/packs').then((r) => (r.ok ? setPacks(r.body.data.packs) : setPacksError(true))).catch(() => setPacksError(true))
  }, [])

  const pack = useMemo(() => packs?.find((p) => p.id === packId), [packs, packId])

  async function findPlayer(e) {
    e.preventDefault()
    setLooking(true)
    setLookupMsg(null)
    setPlayer(null)
    try {
      const r = await api(`/player/${encodeURIComponent(playerInput.trim())}`)
      if (r.ok) setPlayer(r.body.data.player)
      else if (r.status === 429) setLookupMsg('Too many tries. Wait a minute and try again.')
      else setLookupMsg('No reader has that Player ID. Check it in the app: Settings → Your account.')
    } catch {
      setLookupMsg('Could not connect. Check your internet and try again.')
    } finally {
      setLooking(false)
    }
  }

  async function payNow(e) {
    e.preventDefault()
    setPaying(true)
    setPayMsg(null)
    try {
      const r = await api('/checkout', {
        method: 'POST',
        body: JSON.stringify({ playerId: player.playerId, packId, email: email.trim() }),
      })
      if (r.ok) {
        window.location.assign(r.body.data.authorizationUrl)
        return
      }
      setPayMsg(r.body?.error?.message || 'Payment could not be started. Please try again.')
    } catch {
      setPayMsg('Could not connect. Check your internet and try again.')
    }
    setPaying(false)
  }

  if (reference) {
    return (
      <>
        <PageHead crumbs={[[null, 'Elsewise gems']]} title="Elsewise gems" />
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap shop">
            <OrderResult reference={reference} onDone={() => setParams({})} />
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHead
        crumbs={[[null, 'Elsewise gems']]}
        title="Elsewise gems"
        lede="Top up your gems with your card, bank transfer or USSD. They arrive in the app straight away."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap shop">
          <form className="form" onSubmit={findPlayer}>
            <h2 className="shop-step"><span>1</span> Your Player ID</h2>
            <p className="shop-muted">In Elsewise, open <strong>Settings → Your account</strong>. It looks like <code>K7QM-3XPA</code>.</p>
            <div className="shop-lookup">
              <div className="field">
                <label htmlFor="player">Player ID</label>
                <input
                  id="player"
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck="false"
                  maxLength={12}
                  required
                  value={playerInput}
                  onChange={(e) => {
                    setPlayerInput(e.target.value)
                    setPlayer(null)
                  }}
                  placeholder="XXXX-XXXX"
                />
              </div>
              <button type="submit" className="btn btn--ink" disabled={looking}>{looking ? 'Finding…' : 'Find me'}</button>
            </div>
            {lookupMsg && <p role="status" className="form__status form__status--error">{lookupMsg}</p>}
            {player && (
              <p role="status" className="form__status form__status--ok">
                Found <strong>Player {player.playerId}</strong>, reading since {new Date(`${player.readerSince}-01`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                {player.linked.length > 0 && <>, linked to {player.linked.map((p) => PROVIDERS[p] || p).join(' and ')}</>}.
                {' '}Not you? Check the ID and try again.
              </p>
            )}
          </form>

          <form className="form" onSubmit={payNow} aria-disabled={!player}>
            <h2 className="shop-step"><span>2</span> Choose your gems</h2>
            {packsError && <p className="form__status form__status--error">The shop isn’t available right now. Please try again later.</p>}
            {!packs && !packsError && <p className="shop-muted">Loading…</p>}
            {packs && (
              <fieldset className="shop-packs" disabled={!player || paying}>
                <legend className="sr-only">Gem packs</legend>
                {packs.map((p) => (
                  <label key={p.id} className={`shop-pack ${packId === p.id ? 'is-on' : ''}`}>
                    <input type="radio" name="pack" value={p.id} checked={packId === p.id} onChange={() => setPackId(p.id)} />
                    <span className="shop-pack__gems">{p.gems + p.bonus} gems</span>
                    <span className="shop-pack__name">{p.name}{p.bonus > 0 && <> · includes {p.bonus} bonus</>}</span>
                    <span className="shop-pack__price">{naira(p.price)}</span>
                  </label>
                ))}
              </fieldset>
            )}
            <div className="field" style={{ marginTop: 24 }}>
              <label htmlFor="email">Email for your receipt</label>
              <input id="email" type="email" autoComplete="email" required disabled={!player || paying} value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <button type="submit" className="btn btn--solid" disabled={!player || !pack || paying}>
              {paying ? 'Opening Paystack…' : pack ? `Pay ${naira(pack.price)}` : 'Pay'}
            </button>
            {!player && <p className="shop-muted" style={{ marginTop: 12 }}>Find your Player ID first.</p>}
            {payMsg && <p role="status" className="form__status form__status--error">{payMsg}</p>}
            <p className="shop-muted shop-small">
              Payments are handled securely by Paystack; we never see your card details.
              Questions or a problem with a payment? Email <a href={contact.emailHref}>{contact.email}</a> with your Player ID.
            </p>
          </form>
        </div>
      </section>
    </>
  )
}
