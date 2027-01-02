'use client'

import Link from 'next/link'
import { useState } from 'react'
import { changePassword, saveSettings, signOutOthers, uploadImage } from '@/services/admin/actions'
import { RecoveryCode } from './auth-form'
import { Confirm, Manager, prepareImage } from './manager'
import { sections } from './sections'
import { useAdmin, type Row } from './store'
import { card, danger, input, primary, secondary } from './ui'

const Title = ({ children }: { children: React.ReactNode }) => <h1 className="mb-4 font-display text-3xl font-semibold">{children}</h1>

export function Section({ slug }: { slug: string }) {
  const section = sections.find((s) => s.slug === slug)!
  if (section.records) return <Manager section={section} />
  const screens: Record<string, React.ReactNode> = {
    media: <Media />, content: <Content />, settings: <Settings />, reports: <Reports />,
    activity: <Activity />, notifications: <Notifications />, account: <Account />,
  }
  return screens[slug]
}

function Stats({ items }: { items: { label: string; value: string | number; href?: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((s) => {
        const body = (<><p className="text-xs text-muted-foreground">{s.label}</p><p className="font-display text-3xl font-semibold">{s.value}</p></>)
        return s.href ? <Link key={s.label} href={s.href} className={`${card} p-4 hover:bg-muted`}>{body}</Link> : <div key={s.label} className={`${card} p-4`}>{body}</div>
      })}
    </div>
  )
}

export function Overview() {
  const { base, rows, log } = useAdmin()
  const live = (k: string) => rows[k].filter((r) => !r.trashed)
  return (
    <div className="flex flex-col gap-6">
      <Title>Overview</Title>
      <Stats items={[
        { label: 'Puppies available', value: live('puppies').filter((p) => p.availability === 'Available').length, href: `${base}/puppies` },
        { label: 'New enquiries', value: live('enquiries').filter((p) => p.progress === 'New').length, href: `${base}/enquiries` },
        { label: 'Open orders', value: live('orders').filter((p) => !['Completed', 'Cancelled'].includes(String(p.progress))).length, href: `${base}/orders` },
        { label: 'Out of stock', value: live('products').filter((p) => Number(p.stock) === 0).length, href: `${base}/products` },
      ]} />
      <section className={`${card} p-4`}>
        <h2 className="mb-2 font-display text-xl font-semibold">Recent activity</h2>
        <ul className="divide-y divide-border text-sm">
          {log.slice(0, 5).map((l) => <li key={l.id} className="flex flex-wrap justify-between gap-2 py-2"><span>{l.action}</span><span className="text-muted-foreground" suppressHydrationWarning>{new Date(l.at).toLocaleString()}</span></li>)}
        </ul>
      </section>
    </div>
  )
}

function Reports() {
  const { rows } = useAdmin()
  const live = (k: string) => rows[k].filter((r) => !r.trashed)
  const orders = live('orders')
  const sum = orders.filter((o) => ['Paid', 'Dispatched', 'Completed'].includes(String(o.progress))).reduce((t, o) => t + Number(o.total), 0)
  return (
    <div>
      <Title>Reports</Title>
      <Stats items={[
        { label: 'Paid sales', value: `$${sum.toFixed(2)}` }, { label: 'Orders', value: orders.length },
        { label: 'Customers', value: live('customers').length }, { label: 'Subscribers', value: live('subscribers').length },
        { label: 'Puppies reserved', value: live('puppies').filter((p) => p.availability === 'Reserved').length },
        { label: 'Puppies adopted', value: live('puppies').filter((p) => p.availability === 'Adopted').length },
        { label: 'Products listed', value: live('products').length }, { label: 'Enquiries', value: live('enquiries').length },
      ]} />
    </div>
  )
}

function Media() {
  const { rows, setTrashed, destroy, save, act, busy } = useAdmin()
  const [trash, setTrash] = useState(false)
  const [removing, setRemoving] = useState<Row | null>(null)
  const uses = (m: Row) => ['puppies', 'products', 'categories', 'journal'].flatMap((k) => rows[k]).filter((r) => [r.image, r.image2, r.image3].includes(String(m.image))).map((r) => String(r.name ?? r.title))
  const list = rows.media.filter((m) => !!m.trashed === trash)

  function upload(file: File, replace?: Row) {
    act(async () => {
      const form = await prepareImage(file)
      if (replace) form.set('replace', replace.id)
      return uploadImage(form)
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <Title>Media library</Title>
      <div className="flex flex-wrap gap-2">
        <label className={`${primary} cursor-pointer`}>
          Upload image
          <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" disabled={busy} onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) upload(file)
            e.target.value = ''
          }} />
        </label>
        <button type="button" className={secondary} aria-pressed={trash} onClick={() => setTrash(!trash)}>{trash ? 'Back to library' : `Trash (${rows.media.filter((m) => m.trashed).length})`}</button>
      </div>
      {list.length === 0 && <p className={`${card} p-8 text-center text-sm text-muted-foreground`}>Nothing to show.</p>}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {list.map((m) => (
          <li key={m.id} className={`${card} flex flex-col gap-2 p-2`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={String(m.image)} alt={String(m.alt)} className="aspect-square w-full rounded-md object-cover" />
            <p className="truncate text-xs">{m.name}</p>
            <p className="truncate text-xs text-muted-foreground">{uses(m).length ? `Used by ${uses(m).join(', ')}` : 'Not used'}</p>
            <input aria-label={`Description of ${m.name}`} placeholder="Image description" defaultValue={String(m.alt)} onBlur={(e) => e.target.value !== m.alt && save('media', { ...m, alt: e.target.value })} className={input} />
            {trash ? (
              <>
                <button type="button" className={secondary} onClick={() => setTrashed('media', m, false)}>Restore</button>
                <button type="button" className={danger} onClick={() => setRemoving(m)}>Delete forever</button>
              </>
            ) : (
              <>
                <label className={`${secondary} cursor-pointer`}>
                  Replace
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], m)} />
                </label>
                <button type="button" className={danger} onClick={() => setRemoving(m)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      {removing && (
        <Confirm title={removing.trashed ? 'Delete forever?' : 'Delete this image?'}
          text={uses(removing).length ? `Warning: it is still used by ${uses(removing).join(', ')}.` : removing.trashed ? 'This cannot be undone.' : 'It moves to Trash, where you can restore it.'}
          action={removing.trashed ? 'Delete forever' : 'Move to Trash'} onClose={() => setRemoving(null)}
          onConfirm={() => (removing.trashed ? destroy('media', removing) : setTrashed('media', removing, true))} />
      )}
    </div>
  )
}

type FormField = { key: string; label: string; type?: string; long?: boolean }

function SettingsForm({ kind, fields, buttons }: { kind: 'contact' | 'content'; fields: FormField[]; buttons: { label: string; done: string; publish: boolean; style: string }[] }) {
  const { settings, act, busy } = useAdmin()
  const [draft, setDraft] = useState<Record<string, string>>(() => Object.fromEntries(fields.map((f) => [f.key, settings[kind][f.key] ?? ''])))
  const [message, setMessage] = useState('')
  return (
    <form className={`${card} flex max-w-2xl flex-col gap-3 p-4`} onSubmit={(e) => {
      e.preventDefault()
      const button = buttons[Number((e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') ?? 0)]
      setMessage('')
      act(() => saveSettings(kind, draft, button.publish), () => setMessage(button.done))
    }}>
      {fields.map((f) => (
        <label key={f.key} className="flex flex-col gap-1 text-sm font-medium">
          {f.label}
          {f.long ? (
            <textarea rows={3} className={input} value={draft[f.key]} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} />
          ) : (
            <input type={f.type ?? 'text'} pattern={f.type === 'url' ? 'https://.*' : undefined} className={input} value={draft[f.key]} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} />
          )}
        </label>
      ))}
      <div className="flex flex-wrap gap-2">
        {buttons.map((b, i) => <button key={b.label} value={i} className={b.style} disabled={busy}>{b.label}</button>)}
        <button type="button" className={danger} onClick={() => { setDraft(Object.fromEntries(fields.map((f) => [f.key, '']))); setMessage('Fields cleared. Save to keep the change.') }}>Clear all</button>
      </div>
      {message && <p role="status" className="text-sm text-success">{message}</p>}
    </form>
  )
}

function Settings() {
  return (
    <div>
      <Title>Settings</Title>
      <p className="mb-3 text-sm text-muted-foreground">These show on the Contact page and footer. Empty fields are hidden.</p>
      <SettingsForm kind="contact" buttons={[{ label: 'Save details', done: 'Saved. The website is updated.', publish: true, style: primary }]} fields={[
        { key: 'email', label: 'Business email', type: 'email' }, { key: 'phone', label: 'Business phone', type: 'tel' },
        { key: 'address', label: 'Address' }, { key: 'hours', label: 'Opening hours', long: true }, { key: 'area', label: 'Service area' },
        { key: 'instagram', label: 'Instagram link', type: 'url' }, { key: 'facebook', label: 'Facebook link', type: 'url' }, { key: 'youtube', label: 'YouTube link', type: 'url' },
      ]} />
    </div>
  )
}

function Content() {
  return (
    <div>
      <Title>Website content</Title>
      <SettingsForm kind="content" buttons={[
        { label: 'Save draft', done: 'Draft saved. Visitors do not see it yet.', publish: false, style: secondary },
        { label: 'Publish', done: 'Published.', publish: true, style: primary },
      ]} fields={[
        { key: 'announcement', label: 'Announcement bar' }, { key: 'heroTitle', label: 'Homepage heading' },
        { key: 'heroText', label: 'Homepage text', long: true }, { key: 'about', label: 'Business story (About page)', long: true },
      ]} />
    </div>
  )
}

function Activity() {
  const { log, act } = useAdmin()
  const [flagged, setFlagged] = useState(false)
  const list = log.filter((l) => !flagged || l.flag)
  return (
    <div className="flex flex-col gap-4">
      <Title>Activity log</Title>
      <p className="text-sm text-muted-foreground">Entries cannot be edited or deleted. Location is approximate and a VPN can hide it. It shows as unknown on your own computer.</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={flagged ? primary : secondary} aria-pressed={flagged} onClick={() => setFlagged(!flagged)}>Suspicious only</button>
        <button type="button" className={danger} onClick={() => act(signOutOthers)}>Sign out all other devices</button>
      </div>
      <ul className="flex flex-col gap-2">
        {list.map((l) => (
          <li key={l.id} className={`${card} p-3 text-sm ${l.flag ? 'border-destructive/50' : ''}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="font-medium">{l.action}</strong>
              {l.flag && <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive">{l.flag}</span>}
            </div>
            <p className="text-muted-foreground" suppressHydrationWarning>{new Date(l.at).toLocaleString()} · {l.device}</p>
            <p className="text-muted-foreground">Location: {l.city}, {l.country} · IP: {l.ip}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Notifications() {
  const { rows, save, destroy } = useAdmin()
  return (
    <div className="flex flex-col gap-4">
      <Title>Notifications</Title>
      {rows.notifications.length === 0 && <p className={`${card} p-8 text-center text-sm text-muted-foreground`}>No notifications.</p>}
      {rows.notifications.map((n) => (
        <div key={n.id} className={`${card} flex flex-wrap items-center justify-between gap-2 p-3 text-sm`}>
          <span className={n.read ? 'text-muted-foreground' : 'font-medium'}>{n.text}</span>
          <span className="flex gap-2">
            {!n.read && <button type="button" className={secondary} onClick={() => save('notifications', { ...n, read: 'yes' })}>Mark as read</button>}
            <button type="button" className={danger} onClick={() => destroy('notifications', n)}>Delete</button>
          </span>
        </div>
      ))}
    </div>
  )
}

function Account() {
  const { act, busy } = useAdmin()
  const [message, setMessage] = useState('')
  const [code, setCode] = useState('')
  return (
    <div className="flex max-w-md flex-col gap-3">
      <Title>Account</Title>
      {code && <RecoveryCode code={code} />}
      <form className={`${card} flex flex-col gap-3 p-4`} onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        const data = new FormData(form)
        setMessage('')
        setCode('')
        if (data.get('next') !== data.get('confirm')) return setMessage('The new passwords do not match.')
        act(() => changePassword(String(data.get('current')), String(data.get('next'))), (r) => {
          form.reset()
          setCode(r.recoveryCode ?? '')
          setMessage('Password changed. Other devices were signed out.')
        })
      }}>
        {[['current', 'Current password'], ['next', 'New password (12 characters or more)'], ['confirm', 'Repeat new password']].map(([name, label]) => (
          <label key={name} className="flex flex-col gap-1 text-sm font-medium">
            {label}
            <input name={name} type="password" required minLength={name === 'current' ? 1 : 12} autoComplete={name === 'current' ? 'current-password' : 'new-password'} className={input} />
          </label>
        ))}
        <button className={primary} disabled={busy}>Change password</button>
        {message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}
      </form>
    </div>
  )
}
