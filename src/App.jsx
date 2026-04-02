import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout.jsx'
import { DarkDashboard } from './pages/dark-dashboard/DarkDashboard.jsx'
import { LightDashboard } from './pages/light-dashboard/LightDashboard.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dark" replace />} />
          <Route path="/dark" element={<DarkDashboard />} />
          <Route path="/light" element={<LightDashboard />} />
          <Route path="*" element={<Navigate to="/dark" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

