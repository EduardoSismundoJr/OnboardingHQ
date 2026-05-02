import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { useEmployees } from '@/hooks/useEmployees'
import { departmentColors } from '@/data/mockData'

const statusColors = {
  Completed: '#10b981',
  'In Progress': '#8b5cf6',
  Overdue: '#f43f5e',
  'Not Started': '#94a3b8',
}

export function DepartmentOverview() {
  const { employees, loading } = useEmployees()

  const deptStats = employees.reduce<Record<string, { total: number; completed: number; inProgress: number; overdue: number; notStarted: number }>>((acc, e) => {
    if (!acc[e.department]) acc[e.department] = { total: 0, completed: 0, inProgress: 0, overdue: 0, notStarted: 0 }
    acc[e.department].total++
    if (e.status === 'completed') acc[e.department].completed++
    else if (e.status === 'in_progress') acc[e.department].inProgress++
    else if (e.status === 'overdue') acc[e.department].overdue++
    else acc[e.department].notStarted++
    return acc
  }, {})

  const barData = Object.entries(deptStats).map(([dept, s]) => ({
    department: dept,
    Completed: s.completed,
    'In Progress': s.inProgress,
    Overdue: s.overdue,
    'Not Started': s.notStarted,
  }))

  const pieData = Object.entries(deptStats).map(([dept, s]) => ({
    name: dept,
    value: s.total,
    color: departmentColors[dept] ?? '#94a3b8',
  }))

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-lg" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="lg:col-span-2 h-72 rounded-xl" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {Object.entries(deptStats).map(([dept, s]) => (
          <Card key={dept} className="border shadow-sm">
            <CardContent className="p-4">
              <div className="w-3 h-3 rounded-full mb-2" style={{ backgroundColor: departmentColors[dept] ?? '#94a3b8' }} />
              <p className="text-xs font-semibold text-foreground">{dept}</p>
              <p className="text-2xl font-bold mt-1">{s.total}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{s.completed} completed</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Onboarding Status by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={barData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="department" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {Object.entries(statusColors).map(([key, color]) => (
                  <Bar key={key} dataKey={key} stackId="a" fill={color} radius={key === 'Not Started' ? [4, 4, 0, 0] : [0, 0, 0, 0]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Hires by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="text-muted-foreground">{d.name}</span>
                  </div>
                  <span className="font-semibold text-foreground">{d.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(deptStats).map(([dept, s]) => {
          const deptEmployees = employees.filter((e) => e.department === dept)
          const avgProgress = Math.round(deptEmployees.reduce((acc, e) => acc + e.progress, 0) / deptEmployees.length)
          const color = departmentColors[dept] ?? '#94a3b8'
          return (
            <Card key={dept} className="border shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: color }} />
                    <CardTitle className="text-sm font-semibold">{dept}</CardTitle>
                  </div>
                  <div className="flex gap-1.5">
                    {s.overdue > 0 && (
                      <Badge variant="outline" className="text-[11px] bg-rose-50 text-rose-600 border-rose-200">{s.overdue} overdue</Badge>
                    )}
                    {s.completed > 0 && (
                      <Badge variant="outline" className="text-[11px] bg-emerald-50 text-emerald-600 border-emerald-200">{s.completed} done</Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">Avg. Progress</span>
                    <span className="font-semibold">{avgProgress}%</span>
                  </div>
                  <Progress value={avgProgress} className="h-2" />
                </div>
                <div className="space-y-2">
                  {deptEmployees.map((emp) => (
                    <div key={emp.id} className="flex items-center gap-2">
                      <Avatar className="h-6 w-6 shrink-0">
                        <AvatarFallback className={`${emp.avatar_color} text-white text-[10px]`}>
                          {emp.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-foreground flex-1 truncate">{emp.name}</span>
                      <span className="text-xs font-medium text-muted-foreground">{emp.progress}%</span>
                      <div className="w-16"><Progress value={emp.progress} className="h-1" /></div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
