import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { CheckCircle2, Circle, Laptop, FileText, BookOpen, Users, Package } from 'lucide-react'
import { useEmployees } from '@/hooks/useEmployees'
import { useTasks } from '@/hooks/useTasks'
import type { TaskCategory } from '@/lib/database.types'
import { cn } from '@/lib/utils'

const categoryConfig: Record<TaskCategory, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  it_setup: { label: 'IT Setup', icon: Laptop, color: 'text-blue-600', bg: 'bg-blue-50' },
  hr_documents: { label: 'HR Docs', icon: FileText, color: 'text-violet-600', bg: 'bg-violet-50' },
  training: { label: 'Training', icon: BookOpen, color: 'text-amber-600', bg: 'bg-amber-50' },
  introductions: { label: 'Intro', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  equipment: { label: 'Equipment', icon: Package, color: 'text-rose-600', bg: 'bg-rose-50' },
}

const DAY_LABELS: Record<number, string> = {
  1: 'Day 1', 2: 'Day 2', 3: 'Day 3', 5: 'Day 5',
  7: 'Day 7 (Week 1)', 10: 'Day 10 (Week 2)', 14: 'Day 14 (Week 2)', 30: 'Day 30 (Month 1)',
}

export function Timeline() {
  const { employees, loading: empLoading } = useEmployees()
  const [selectedId, setSelectedId] = useState<string>('')
  const resolvedId = selectedId || employees[0]?.id || ''
  const { tasks, loading: taskLoading } = useTasks(resolvedId)
  const employee = employees.find((e) => e.id === resolvedId)

  const days = Array.from(new Set(tasks.map((t) => t.due_day))).sort((a, b) => a - b)
  const tasksByDay = days.reduce<Record<number, typeof tasks>>((acc, day) => {
    acc[day] = tasks.filter((t) => t.due_day === day)
    return acc
  }, {})

  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="space-y-6">
      {/* Employee selector */}
      <Card className="border shadow-sm">
        <CardContent className="p-4">
          {empLoading ? (
            <div className="flex gap-2">
              {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-9 w-24 rounded-lg" />)}
            </div>
          ) : (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {employees.map((emp) => (
                <button
                  key={emp.id}
                  onClick={() => setSelectedId(emp.id)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium whitespace-nowrap transition-all shrink-0',
                    emp.id === resolvedId
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border text-muted-foreground hover:border-primary/40 hover:bg-muted/40',
                  )}
                >
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className={`${emp.avatar_color} text-white text-[10px]`}>
                      {emp.initials}
                    </AvatarFallback>
                  </Avatar>
                  {emp.name.split(' ')[0]}
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Employee header */}
      {employee && (
        <div className="flex items-center gap-4 p-4 rounded-xl border bg-card shadow-sm">
          <Avatar className="h-12 w-12">
            <AvatarFallback className={`${employee.avatar_color} text-white font-semibold`}>
              {employee.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-foreground">{employee.name}</h2>
            <p className="text-sm text-muted-foreground">
              {employee.role} · Started{' '}
              {new Date(employee.start_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm font-semibold text-foreground">{completedCount}/{tasks.length} tasks</p>
            <p className="text-xs text-muted-foreground">{employee.progress}% complete</p>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(categoryConfig).map(([key, cfg]) => {
          const Icon = cfg.icon
          return (
            <div key={key} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.color}`}>
              <Icon className="w-3 h-3" />
              {cfg.label}
            </div>
          )
        })}
      </div>

      {/* Timeline */}
      {taskLoading ? (
        <div className="space-y-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-6">
              <Skeleton className="w-28 h-5" />
              <Skeleton className="w-3 h-3 rounded-full mt-1" />
              <div className="flex-1 grid grid-cols-2 gap-2">
                <Skeleton className="h-14 rounded-lg" />
                <Skeleton className="h-14 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative">
          <div className="absolute left-[7.5rem] top-0 bottom-0 w-px bg-border" />
          <div className="space-y-0">
            {days.map((day, dayIndex) => {
              const dayTasks = tasksByDay[day]
              const allCompleted = dayTasks.every((t) => t.completed)
              const someCompleted = dayTasks.some((t) => t.completed)
              const label = DAY_LABELS[day] ?? `Day ${day}`

              return (
                <div key={day} className={cn('flex gap-6', dayIndex > 0 && 'mt-6')}>
                  <div className="w-28 shrink-0 text-right pt-3">
                    <span className={cn('text-xs font-semibold', allCompleted ? 'text-emerald-600' : someCompleted ? 'text-primary' : 'text-muted-foreground')}>
                      {label}
                    </span>
                  </div>
                  <div className="relative flex items-start pt-3.5">
                    <div className={cn('w-3 h-3 rounded-full border-2 shrink-0 z-10',
                      allCompleted ? 'bg-emerald-500 border-emerald-500' :
                      someCompleted ? 'bg-primary border-primary' :
                      'bg-background border-muted-foreground/40',
                    )} />
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {dayTasks.map((task) => {
                        const cat = categoryConfig[task.category]
                        const Icon = cat.icon
                        return (
                          <div key={task.id} className={cn('flex items-start gap-3 p-3 rounded-lg border',
                            task.completed ? 'bg-muted/30 border-border/50' : 'bg-card border-border',
                          )}>
                            <div className="shrink-0 mt-0.5">
                              {task.completed
                                ? <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                : <Circle className="w-4 h-4 text-muted-foreground/40" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={cn('text-sm font-medium', task.completed ? 'line-through text-muted-foreground' : 'text-foreground')}>
                                {task.title}
                              </p>
                              <div className="flex items-center gap-1.5 mt-1">
                                <span className={`flex items-center gap-1 text-[11px] font-medium ${cat.color}`}>
                                  <Icon className="w-3 h-3" />
                                  {cat.label}
                                </span>
                                <span className="text-muted-foreground/40">·</span>
                                <span className="text-[11px] text-muted-foreground capitalize">{task.assigned_to}</span>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
