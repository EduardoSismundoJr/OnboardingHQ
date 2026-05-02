import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Task } from '@/lib/database.types'

export function useTasks(employeeId?: string) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (employeeId === undefined) return
    const query = supabase
      .from('tasks')
      .select('*')
      .order('due_day', { ascending: true })

    if (employeeId) query.eq('employee_id', employeeId)

    query.then(({ data, error }) => {
      if (error) setError(error.message)
      else setTasks((data as Task[]) ?? [])
      setLoading(false)
    })
  }, [employeeId])

  async function toggleTask(taskId: string, completed: boolean) {
    const completedDate = completed ? new Date().toISOString().split('T')[0] : null
    const { error } = await supabase
      .from('tasks')
      .update({ completed, completed_date: completedDate })
      .eq('id', taskId)

    if (!error) {
      setTasks((prev) =>
        prev.map((t) => t.id === taskId ? { ...t, completed, completed_date: completedDate } : t),
      )
    }
    return { error: error?.message ?? null }
  }

  return { tasks, loading, error, toggleTask }
}
