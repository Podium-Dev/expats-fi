'use client'

import { useEffect, useState } from 'react'
import { save } from '@/components/QuoteLetter'
import { listItems, shoppingKey, shoppingText } from './shopping-list'
import './basket.css'

export function useBasket() {
  const [list, setList] = useState<string[]>([])
  const [temporary, setTemporary] = useState(false)
  useEffect(() => {
    function restore() {
      try {
        const rows = listItems(JSON.parse(localStorage.getItem(shoppingKey) || '[]'))
        setList(rows.map((r) => r.name))
      } catch {
        setTemporary(true)
      }
    }
    restore()
    window.addEventListener('storage', restore)
    return () => window.removeEventListener('storage', restore)
  }, [])
  function change(next: string[]) {
    setList(next)
    try {
      if (next.length) localStorage.setItem(shoppingKey, JSON.stringify(next))
      else localStorage.removeItem(shoppingKey)
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }
  function toggle(name: string) {
    change(list.includes(name) ? list.filter((n) => n !== name) : [...list, name])
  }
  return { list, toggle, temporary, clear: () => change([]) }
}

export function Basket({ basket }: { basket: ReturnType<typeof useBasket> }) {
  const { list, toggle, temporary, clear } = basket
  const rows = listItems(list)
  const [status, setStatus] = useState('')
  const [confirm, setConfirm] = useState(false)
  if (!rows.length) return null
  const text = shoppingText(list)
  return (
    <section className="la-list" aria-label="My shopping list">
      <small>Ostoslista · Shopping list ({rows.length})</small>
      <ul>
        {rows.map(({ fi, en, name }) => (
          <li key={name}>
            <span>
              <b lang="fi">{fi}</b> · {en}
            </span>
            <button
              type="button"
              aria-label={'Remove ' + name}
              onClick={() => {
                toggle(name)
                setStatus('')
                setConfirm(false)
              }}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <p>
        {temporary
          ? 'Browser storage unavailable. Download your list before leaving.'
          : 'Saved in this browser. Remove an item with ×.'}
      </p>
      <div className="la-list-actions">
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text)
              setStatus('List copied.')
            } catch {
              setStatus('Clipboard unavailable. Download your list instead.')
            }
          }}
        >
          Copy list
        </button>
        <button type="button" onClick={() => save(text, 'expats-fi-ostoslista.txt')}>
          Download list
        </button>
        <button
          type="button"
          onClick={() => {
            document.body.classList.add('printing-basket')
            try {
              window.print()
            } finally {
              document.body.classList.remove('printing-basket')
            }
          }}
        >
          Print list
        </button>
        {confirm ? (
          <>
            <button
              type="button"
              onClick={() => {
                clear()
                setConfirm(false)
                setStatus('')
              }}
            >
              Remove all items
            </button>
            <button type="button" onClick={() => setConfirm(false)}>
              Keep list
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirm(true)}>
            Clear list
          </button>
        )}
      </div>
      <span role="status">{status}</span>
    </section>
  )
}

export function ShoppingList({ name }: { name: string }) {
  const basket = useBasket()
  const selected = basket.list.includes(name)
  return (
    <>
      <button className="la-add" type="button" onClick={() => basket.toggle(name)}>
        {selected ? '✓ Remove from list' : '+ Add to shopping list'}
      </button>
      <Basket basket={basket} />
    </>
  )
}
