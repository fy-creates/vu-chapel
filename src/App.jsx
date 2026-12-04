import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'
import DemoSwitcher from './components/demo/DemoSwitcher'
import { DEMO_MODE } from './config/demo'

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      {DEMO_MODE && <DemoSwitcher />}
    </AuthProvider>
  )
}
