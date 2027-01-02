'use client'

import { useEffect, useRef, useState } from 'react'
import { uploadImage } from '@/services/admin/actions'
import type { Field, Section } from './sections'
import { useAdmin, type Row } from './store'
import { card, danger, input, primary, secondary } from './ui'

/** A dialog built on the browser's own, which handles focus and the Escape key. */
export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])
  return (
    <dialog ref={ref} onClose={onClose} className="m-auto max-h-[90dvh] w-[min(36rem,94vw)] rounded-lg border border-border bg-card p-5 text-foreground backdrop:bg-black/50">
      <h2 className="mb-4 font-display text-2xl font-semibold">{title}</h2>
      {children}
    </dialog>
  )
}

export function Confirm({ title, text, action, onConfirm, onClose }: { title: string; text: string; action: string; onConfirm: () => void; onClose: () => void }) {
  return (
    <Dialog title={title} onClose={onClose}>
      <p className="text-sm text-muted-foreground">{text}</p>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" className={secondary} onClick={onClose} autoFocus>Keep it</button>
        <button type="button" className={danger} onClick={() => { onConfirm(); onClose() }}>{action}</button>
      </div>
    </Dialog>
  )
}

function FieldInput({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const { rows } = useAdmin()
  const common = { value, required: field.required, className: input, onChange: (e: { target: { value: string } }) => onChange(e.target.value) }
  if (field.type === 'readonly') return <span className="whitespace-pre-line break-words rounded-md bg-muted px-3 py-2 text-sm font-normal">{value || '—'}</span>
  if (field.type === 'category')
    return (
      <select {...common}>
        <option value="">Choose a category</option>
        {rows.categories.filter((c) => !c.trashed).map((c) => <option key={c.id} value={String(c.slug)}>{c.name}</option>)}
      </select>
    )
  if (field.type === 'textarea') return <textarea rows={4} {...common} />
  if (field.type === 'select') return <select {...common}>{field.options!.map((o) => <option key={o}>{o}</option>)}</select>
  if (field.type === 'image') return <ImageInput value={value} onChange={onChange} />
  return <input type={field.type ?? 'text'} min={field.type === 'number' ? 0 : undefined} step={field.type === 'number' ? 'any' : undefined} {...common} />
}

/** Shrinks large photos in the browser before upload, to save database space. */
export async function prepareImage(file: File) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/webp', 0.85))
  const form = new FormData()
  form.set('file', blob && blob.size < file.size ? new File([blob], file.name, { type: blob.type }) : file)
  return form
}

function ImageInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { rows, act } = useAdmin()
  return (
      <span className="flex flex-col gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {value && <img src={value} alt="Selected" className="size-28 rounded-md object-cover" />}
        <select className={input} value={value} onChange={(e) => onChange(e.target.value)} aria-label="Choose from media library">
          <option value="">No image</option>
          {value && !rows.media.some((m) => m.image === value) && <option value={value}>Current image</option>}
          {rows.media.filter((m) => !m.trashed).map((m) => <option key={m.id} value={String(m.image)}>{m.name}</option>)}
        </select>
        <input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Upload a new image" className="text-sm"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (!file) return
            let uploaded = ''
            act(async () => {
              const result = await uploadImage(await prepareImage(file))
              uploaded = result.image ?? ''
              return result
            }, () => onChange(uploaded))
          }} />
      </span>
  )
}

export function Manager({ section }: { section: Section }) {
  const { rows, save, setTrashed, destroy, error, busy } = useAdmin()
  const config = section.records!
  const [tab, setTab] = useState<'active' | 'trash'>('active')
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Row | null>(null)
  const [removing, setRemoving] = useState<Row | null>(null)

  const all = rows[section.slug] ?? []
  const trashCount = all.filter((r) => r.trashed).length
  const list = all.filter((r) => !!r.trashed === (tab === 'trash') && Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase()))
  const labelOf = (key: string) => config.fields.find((f) => f.key === key)!.label
  const statusField = config.fields.find((f) => f.key === config.status)
  const display = (key: string, row: Row) => (key === 'category' ? rows.categories.find((c) => c.slug === row[key])?.name : row[key]) || '—'

  function blank(): Row {
    const row: Row = { id: crypto.randomUUID() }
    for (const f of config.fields) row[f.key] = f.type === 'select' ? f.options![f.key === 'state' ? 1 : 0] : ''
    return row
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">{section.label}</h1>
        {config.canAdd && <button type="button" className={primary} onClick={() => setEditing(blank())}>Add {config.singular}</button>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {(['active', 'trash'] as const).map((t) => (
          <button key={t} type="button" aria-pressed={tab === t} className={tab === t ? primary : secondary} onClick={() => setTab(t)}>
            {t === 'active' ? 'All' : `Trash (${trashCount})`}
          </button>
        ))}
        <input type="search" placeholder="Search" aria-label={`Search ${section.label}`} value={query} onChange={(e) => setQuery(e.target.value)} className={`${input} sm:ml-auto sm:w-64`} />
      </div>

      {list.length === 0 ? (
        <p className={`${card} p-8 text-center text-sm text-muted-foreground`}>{tab === 'trash' ? 'Trash is empty.' : 'Nothing to show.'}</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {list.map((row) => (
            <li key={row.id} className={`${card} flex flex-col gap-3 p-3 md:flex-row md:items-center`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {row.image && <img src={String(row.image)} alt="" className="size-14 shrink-0 rounded-md object-cover" />}
              <dl className="grid min-w-0 flex-1 grid-cols-2 gap-2 md:grid-flow-col md:auto-cols-fr md:grid-cols-none">
                {config.columns.map((key) => (
                  <div key={key} className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{labelOf(key)}</dt>
                    <dd className="truncate text-sm">
                      {key === config.status && !row.trashed ? (
                        <select aria-label={labelOf(key)} value={String(row[key])} onChange={(e) => save(section.slug, { ...row, [key]: e.target.value })} className="w-full rounded border border-input bg-card py-1 text-sm">
                          {statusField!.options!.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : (String(display(key, row)))}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex shrink-0 gap-2">
                {row.trashed ? (
                  <>
                    <button type="button" className={secondary} onClick={() => setTrashed(section.slug, row, false)}>Restore</button>
                    <button type="button" className={danger} onClick={() => setRemoving(row)}>Delete forever</button>
                  </>
                ) : (
                  <>
                    <button type="button" className={secondary} onClick={() => setEditing(row)}>{config.canAdd ? 'Edit' : 'Open'}</button>
                    <button type="button" className={danger} onClick={() => setRemoving(row)}>Delete</button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <Dialog title={`${all.some((r) => r.id === editing.id) ? 'Edit' : 'Add'} ${config.singular}`} onClose={() => setEditing(null)}>
          {error && <p role="alert" className="mb-3 text-sm text-destructive">{error}</p>}
          <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); save(section.slug, editing, () => setEditing(null)) }}>
            {config.fields.map((f) => (
              <label key={f.key} className="flex flex-col gap-1 text-sm font-medium">
                {f.label}
                <FieldInput field={f} value={String(editing[f.key] ?? '')} onChange={(v) => setEditing((r) => r && { ...r, [f.key]: v })} />
              </label>
            ))}
            <div className="mt-2 flex justify-end gap-2">
              <button type="button" className={secondary} onClick={() => setEditing(null)}>Cancel</button>
              <button className={primary} disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
            </div>
          </form>
        </Dialog>
      )}

      {removing && (removing.trashed ? (
        <Confirm title="Delete forever?" text="This cannot be undone." action="Delete forever" onClose={() => setRemoving(null)} onConfirm={() => destroy(section.slug, removing)} />
      ) : (
        <Confirm title={`Delete this ${config.singular}?`} text="It moves to Trash, where you can restore it." action="Move to Trash" onClose={() => setRemoving(null)} onConfirm={() => setTrashed(section.slug, removing, true)} />
      ))}
    </div>
  )
}
