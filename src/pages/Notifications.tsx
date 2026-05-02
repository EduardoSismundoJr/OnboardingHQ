import { AlertTriangle, Bell, CheckCircle2, UserPlus, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { useNotifications } from '@/hooks/useNotifications'
import { useEmployees } from '@/hooks/useEmployees'
import { useState } from 'react'
import type { NotificationType } from '@/lib/database.types'
import { cn } from '@/lib/utils'

const typeConfig: Record<NotificationType, { icon: React.ElementType; label: string; color: string; dot: string; iconBg: string }> = {
  overdue: { icon: AlertTriangle, label: 'Overdue', color: 'text-rose-600', dot: 'bg-rose-500', iconBg: 'bg-rose-50' },
  upcoming: { icon: Clock, label: 'Upcoming', color: 'text-amber-600', dot: 'bg-amber-500', iconBg: 'bg-amber-50' },
  completed: { icon: CheckCircle2, label: 'Completed', color: 'text-emerald-600', dot: 'bg-emerald-500', iconBg: 'bg-emerald-50' },
  new_hire: { icon: UserPlus, label: 'New Hire', color: 'text-blue-600', dot: 'bg-blue-500', iconBg: 'bg-blue-50' },
}

const badgeClass: Record<NotificationType, string> = {
  overdue: 'bg-rose-50 text-rose-600 border-rose-200',
  upcoming: 'bg-amber-50 text-amber-600 border-amber-200',
  completed: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  new_hire: 'bg-blue-50 text-blue-600 border-blue-200',
}

function timeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime()
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(hours / 24)
  if (days > 0) return `${days}d ago`
  if (hours > 0) return `${hours}h ago`
  return 'Just now'
}

export function Notifications() {
  const { notifications, loading, markRead, markAllRead, unreadCount } = useNotifications()
  const { employees } = useEmployees()
  const [tab, setTab] = useState<string>('all')

  const filtered =
    tab === 'all' ? notifications :
    tab === 'unread' ? notifications.filter((n) => !n.read) :
    notifications.filter((n) => n.type === tab)

  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">{unreadCount} unread</span>
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" className="text-xs" onClick={markAllRead}>
            Mark all as read
          </Button>
        )}
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
          <TabsTrigger value="unread" className="text-xs gap-1">
            Unread
            {unreadCount > 0 && (
              <Badge className="h-4 px-1 text-[10px] bg-destructive text-destructive-foreground ml-1">{unreadCount}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="overdue" className="text-xs">Overdue</TabsTrigger>
          <TabsTrigger value="new_hire" className="text-xs">New Hires</TabsTrigger>
          <TabsTrigger value="upcoming" className="text-xs">Upcoming</TabsTrigger>
          <TabsTrigger value="completed" className="text-xs">Completed</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-2">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20 w-full rounded-xl" />)
        ) : filtered.length === 0 ? (
          <Card className="border shadow-sm">
            <CardContent className="py-16 text-center">
              <Bell className="w-8 h-8 mx-auto mb-3 text-muted-foreground/30" />
              <p className="text-sm font-medium text-muted-foreground">No notifications</p>
            </CardContent>
          </Card>
        ) : filtered.map((n) => {
          const cfg = typeConfig[n.type]
          const Icon = cfg.icon
          const emp = employees.find((e) => e.id === n.employee_id)

          return (
            <Card
              key={n.id}
              className={cn('border shadow-sm transition-colors cursor-pointer', !n.read ? 'bg-primary/[0.02] border-primary/20' : '')}
              onClick={() => markRead(n.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-5 h-5 mt-0.5 shrink-0">
                    {!n.read
                      ? <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                      : <span className="w-2 h-2 rounded-full bg-transparent" />}
                  </div>
                  <div className={`p-2 rounded-lg shrink-0 ${cfg.iconBg}`}>
                    <Icon className={`w-4 h-4 ${cfg.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <p className="text-sm font-semibold text-foreground">{n.title}</p>
                      <Badge variant="outline" className={`text-[11px] shrink-0 ${badgeClass[n.type]}`}>
                        {cfg.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{n.message}</p>
                    <div className="flex items-center gap-3 mt-2">
                      {emp && (
                        <div className="flex items-center gap-1.5">
                          <Avatar className="h-5 w-5">
                            <AvatarFallback className={`${emp.avatar_color} text-white text-[10px]`}>
                              {emp.initials}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground">{n.employee_name}</span>
                        </div>
                      )}
                      <span className="text-xs text-muted-foreground/60">{timeAgo(n.timestamp)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
