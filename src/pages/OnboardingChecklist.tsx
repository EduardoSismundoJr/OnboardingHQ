import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, Circle, Laptop, FileText, BookOpen, Users, Package } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { useEmployees } from '@/hooks/useEmployees'
import { useTasks } from '@/hooks/useTasks'
import type { TaskCategory, Employee } from '@/lib/database.types'
import { cn } from '@/lib/utils'

const categoryConfig: Record<TaskCategory, { label: string; icon: React.ElementType; color: string }> = {
  it_setup: { label: 'IT Setup', icon: Laptop, color: 'text-blue-600' },
  hr_documents: { label: 'HR Documents', icon: FileText, color: 'text-violet-600' },
  training: { label: 'Training', icon: BookOpen, color: 'text-amber-600' },
  introductions: { label: 'Introductions', icon: Users, color: 'text-emerald-600' },
  equipment: { label: 'Equipment', icon: Package, color: 'text-rose-600' },
}

const assigneeLabels: Record<string, string> = {
  hr: 'HR', it: 'IT', manager: 'Manager', employee: 'Employee',
}

function EmployeeSidebar({
  employees,
  loading,
  selectedId,
  onSelect,
}: {
  employees: Employee[]
  loading: boolean
  selectedId: string
  onSelect: (id: string) => void
}) {
  if (loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {employees.map((emp) => (
        <button
          key={emp.id}
          onClick={() => onSelect(emp.id)}
          className={cn(
            'w-full text-left p-3 rounded-lg border transition-all',
            emp.id === selectedId
              ? 'border-primary bg-primary/5 shadow-sm'
              : 'border-border hover:border-primary/50 hover:bg-muted/40',
          )}
        >
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarFallback className={`${emp.avatar_color} text-white text-xs font-semibold`}>
                {emp.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{emp.name}</p>
              <p className="text-xs text-muted-foreground truncate">{emp.department}</p>
            </div>
            <span className="text-xs font-semibold text-muted-foreground shrink-0">{emp.progress}%</span>
          </div>
          <Progress value={emp.progress} className="h-1 mt-2" />
        </button>
      ))}
    </div>
  )
}

export function OnboardingChecklist() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { employees, loading: empLoading } = useEmployees()
  const initialId = searchParams.get('employee') ?? employees[0]?.id ?? ''
  const [selectedId, setSelectedId] = useState(initialId)
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const resolvedId = selectedId || employees[0]?.id || ''
  const { tasks, loading: taskLoading, toggleTask } = useTasks(resolvedId)
  const employee = employees.find((e) => e.id === resolvedId)

  const filteredTasks = categoryFilter === 'all' ? tasks : tasks.filter((t) => t.category === categoryFilter)
  const completedCount = tasks.filter((t) => t.completed).length
  const categories = Array.from(new Set(tasks.map((t) => t.category)))

  function handleSelect(id: string) {
    setSelectedId(id)
    setSearchParams({ employee: id })
    setCategoryFilter('all')
  }

  return (
    <div className="flex gap-6 h-full">
      <div className="w-72 shrink-0 space-y-2">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-1 mb-3">Employees</h3>
        <EmployeeSidebar
          employees={employees}
          loading={empLoading}
          selectedId={resolvedId}
          onSelect={handleSelect}
        />
      </div>

      <div className="flex-1 min-w-0 space-y-4">
        {empLoading || !employee ? (
          <>
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-9 w-80" />
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          </>
        ) : (
          <>
            <Card className="border shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className={`${employee.avatar_color} text-white font-semibold`}>
                      {employee.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base font-semibold text-foreground">{employee.name}</h2>
                      <Badge variant="outline" className="text-xs">{employee.department}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{employee.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{employee.progress}%</p>
                    <p className="text-xs text-muted-foreground">{completedCount} of {tasks.length} tasks</p>
                  </div>
                </div>
                <Progress value={employee.progress} className="mt-4 h-2" />
              </CardContent>
            </Card>

            <Tabs value={categoryFilter} onValueChange={setCategoryFilter}>
              <TabsList className="h-9">
                <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                {categories.map((cat) => (
                  <TabsTrigger key={cat} value={cat} className="text-xs">
                    {categoryConfig[cat].label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <Card className="border shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Tasks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pb-4">
                {taskLoading
                  ? Array.from({ length: 5 }).map((_, i) => (
                      <Skeleton key={i} className="h-14 w-full rounded-lg" />
                    ))
                  : filteredTasks.map((task) => {
                      const cat = categoryConfig[task.category]
                      const Icon = cat.icon
                      return (
                        <div
                          key={task.id}
                          className={cn(
                            'flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer',
                            task.completed ? 'bg-muted/30 border-border/50' : 'bg-background border-border hover:bg-muted/20',
                          )}
                          onClick={() => toggleTask(task.id, !task.completed)}
                        >
                          <div className="mt-0.5">
                            {task.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            ) : (
                              <Circle className="w-5 h-5 text-muted-foreground/50" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className={cn('text-sm font-medium', task.completed ? 'line-through text-muted-foreground' : 'text-foreground')}>
                                {task.title}
                              </p>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <Badge variant="outline" className="text-[11px] px-1.5 py-0 h-5 gap-1">
                                  <Icon className={`w-3 h-3 ${cat.color}`} />
                                  {cat.label}
                                </Badge>
                                <Badge variant="outline" className="text-[11px] px-1.5 py-0 h-5">
                                  {assigneeLabels[task.assigned_to]}
                                </Badge>
                              </div>
                            </div>
                            {task.description && (
                              <p className="text-xs text-muted-foreground mt-0.5">{task.description}</p>
                            )}
                            <p className="text-xs text-muted-foreground mt-1">
                              {task.completed && task.completed_date
                                ? `Completed ${new Date(task.completed_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                                : `Due Day ${task.due_day}`}
                            </p>
                          </div>
                        </div>
                      )
                    })}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
