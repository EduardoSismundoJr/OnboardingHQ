import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AuthProvider } from '@/lib/auth'
import { AuthGuard } from '@/components/auth/AuthGuard'
import { Layout } from '@/components/layout/Layout'
import { Login } from '@/pages/Login'
import { Dashboard } from '@/pages/Dashboard'
import { NewHires } from '@/pages/NewHires'
import { OnboardingChecklist } from '@/pages/OnboardingChecklist'
import { DepartmentOverview } from '@/pages/DepartmentOverview'
import { Timeline } from '@/pages/Timeline'
import { Notifications } from '@/pages/Notifications'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TooltipProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<AuthGuard />}>
              <Route element={<Layout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/new-hires" element={<NewHires />} />
                <Route path="/checklist" element={<OnboardingChecklist />} />
                <Route path="/departments" element={<DepartmentOverview />} />
                <Route path="/timeline" element={<Timeline />} />
                <Route path="/notifications" element={<Notifications />} />
              </Route>
            </Route>
          </Routes>
        </TooltipProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
