'use client'

import { createContext, useContext, useState, useTransition } from 'react'
import { deleteRecord, saveRecord, trashRecord, type Result } from '@/services/admin/actions'
import type { Row } from '@/lib/db/types'

export type { Row }
export type Log = { id: number; at: string; action: string; ip: string; city: string; country: string; device: string; flag: string | null }
export type Snapshot = { rows: Record<string, Row[]>; log: Log[]; settings: Record<string, Record<string, string>> }

/** The data comes from the server; each saved change refreshes it. */
function useStore(base: string, data: Snapshot) {
  const [error, setError] = useState('')
  const [busy, start] = useTransition()

  function act(action: () => Promise<Result>, done?: (r: Result) => void) {
    setError('')
    start(async () => {
      const result = await action().catch((): Result => ({ error: 'Could not reach the server.' }))
      if (result.error) setError(result.error)
      else done?.(result)
    })
  }

  return {
    ...data, base, error, busy, act,
    clearError: () => setError(''),
    save: (section: string, row: Row, done?: () => void) => act(() => saveRecord(section, row), done),
    setTrashed: (section: string, row: Row, trashed: boolean) => act(() => trashRecord(section, row.id, trashed)),
    destroy: (section: string, row: Row) => act(() => deleteRecord(section, row.id)),
  }
}

const Context = createContext<ReturnType<typeof useStore> | null>(null)

export function AdminProvider({ base, data, children }: { base: string; data: Snapshot; children: React.ReactNode }) {
  return <Context.Provider value={useStore(base, data)}>{children}</Context.Provider>
}

export function useAdmin() {
  const value = useContext(Context)
  if (!value) throw new Error('useAdmin must be used inside AdminProvider')
  return value
}
