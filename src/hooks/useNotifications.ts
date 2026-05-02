import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Notification } from '@/lib/database.types'

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('notifications')
      .select('*')
      .order('timestamp', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setNotifications((data as Notification[]) ?? [])
        setLoading(false)
      })
  }, [])

  async function markRead(id: string) {
    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', id)

    if (!error) {
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
    }
  }

  async function markAllRead() {
    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('read', false)

    if (!error) {
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return { notifications, loading, error, markRead, markAllRead, unreadCount }
}
