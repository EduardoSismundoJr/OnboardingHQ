import { Users, CheckCircle2, AlertTriangle, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { useEmployees } from '@/hooks/useEmployees'
import { useNotifications } from '@/hooks/useNotifications'
import { useNavigate } from 'react-router-dom'
import type { EmployeeStatus } from '@/lib/database.types'

const statusConfig: Record<EmployeeStatus, { label: string; className: string }> = {
  not_started: { label: 'Not Started', className: 'bg-slate-100 text-slate-600 border-slate-200' },
  in_progress: { label: 'In Progress', className: 'bg-violet-100 text-violet-700 border-violet-200' },
  completed: { label: 'Completed', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  overdue: { label: 'Overdue', className: 'bg-rose-100 text-rose-700 border-rose-200' },
}

export function Dashboard() {
  const navigate = useNavigate()
  const { employees, loading: empLoading } = useEmployees()
  const { notifications, loading: notifLoading } = useNotifications()

  const stats = [
    { label: 'Total New Hires', value: employees.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Completed', value: employees.filter((e) => e.status === 'completed').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'In Progress', value: employees.filter((e) => e.status === 'in_progress').length, icon: Clock, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Overdue', value: employees.filter((e) => e.status === 'overdue').length, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50' },
  ]

  const recentNotifications = notifications.filter((n) => !n.read).slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {empLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="border shadow-sm">
                <CardContent className="p-5">
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-12" />
                </CardContent>
              </Card>
            ))
          : stats.map((s) => (
              <Card key={s.label} className="border shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">{s.label}</p>
                      <p className="text-3xl font-bold text-foreground mt-1">{s.value}</p>
                    </div>
                    <div className={`p-2 rounded-lg ${s.bg}`}>
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Hires */}
        <Card className="lg:col-span-2 border shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Recent New Hires</CardTitle>
              <button onClick={() => navigate('/new-hires')} className="text-xs text-primary hover:underline font-medium">
                View all
              </button>
            </div>
          </CardHeader>
          <CardContent>
            {empLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-9 w-9 rounded-full" />
                    <div className="flex-1 space-y-1">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                    <Skeleton className="h-2 w-24" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {employees.slice(0, 5).map((emp) => {
                  const cfg = statusConfig[emp.status]
                  return (
                    <div key={emp.id} className="flex items-center gap-4">
                      <Avatar className="h-9 w-9 shrink-0">
                        <AvatarFallback className={`${emp.avatar_color} text-white text-xs font-semibold`}>
                          {emp.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-medium text-foreground truncate">{emp.name}</p>
                          <Badge variant="outline" className={`text-xs shrink-0 ${cfg.className}`}>
                            {cfg.label}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {emp.role} · {emp.department}
                        </p>
                      </div>
                      <div className="w-24 shrink-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">{emp.progress}%</span>
                        </div>
                        <Progress value={emp.progress} className="h-1.5" />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card className="border shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Alerts</CardTitle>
              <button onClick={() => navigate('/notifications')} className="text-xs text-primary hover:underline font-medium">
                View all
              </button>
            </div>
          </CardHeader>
          <CardContent>
            {notifLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-lg" />
                ))}
              </div>
            ) : recentNotifications.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No new alerts</p>
            ) : (
              <div className="space-y-3">
                {recentNotifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-lg border bg-muted/40 cursor-pointer hover:bg-muted transition-colors"
                    onClick={() => navigate('/notifications')}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${
                        n.type === 'overdue' ? 'bg-rose-500' :
                        n.type === 'new_hire' ? 'bg-blue-500' :
                        n.type === 'upcoming' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} />
                      <p className="text-xs font-semibold text-foreground">{n.title}</p>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{n.message}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Overall progress */}
      <Card className="border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Onboarding Progress Overview</CardTitle>
        </CardHeader>
        <CardContent>
          {empLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-20 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {employees.map((emp) => (
                <div
                  key={emp.id}
                  className="p-3 rounded-lg border bg-muted/20 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => navigate('/checklist')}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className={`${emp.avatar_color} text-white text-[10px] font-semibold`}>
                        {emp.initials}
                      </AvatarFallback>
                    </Avatar>
                    <p className="text-xs font-medium text-foreground truncate">{emp.name.split(' ')[0]}</p>
                  </div>
                  <Progress value={emp.progress} className="h-1.5 mb-1" />
                  <p className="text-[11px] text-muted-foreground">{emp.progress}% done</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
