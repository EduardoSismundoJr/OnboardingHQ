import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Employee } from '@/lib/database.types'

export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('employees')
      .select('*')
      .order('start_date', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setEmployees((data as Employee[]) ?? [])
        setLoading(false)
      })
  }, [])

  return { employees, loading, error }
}

export function useEmployee(id: string) {
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    supabase
      .from('employees')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setEmployee(data as Employee)
        setLoading(false)
      })
  }, [id])

  return { employee, loading, error }
}
