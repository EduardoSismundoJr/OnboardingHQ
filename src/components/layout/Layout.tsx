import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { cn } from '@/lib/utils'

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Overview of all onboarding activity' },
  '/new-hires': { title: 'New Hires', subtitle: 'Manage and track all new employees' },
  '/checklist': { title: 'Onboarding Checklist', subtitle: 'Track task completion per employee' },
  '/departments': { title: 'Department Overview', subtitle: 'Hiring distribution and progress by department' },
  '/timeline': { title: 'Timeline', subtitle: 'Day-by-day onboarding schedule' },
  '/notifications': { title: 'Notifications', subtitle: 'Alerts and activity updates' },
}

export function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const meta = pageMeta[location.pathname] ?? { title: 'OnboardHQ', subtitle: '' }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className={cn('transition-all duration-300', collapsed ? 'ml-16' : 'ml-64')}>
        <Header title={meta.title} subtitle={meta.subtitle} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
