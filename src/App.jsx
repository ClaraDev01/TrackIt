import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { UserProvider, useUser } from './contexts/UserContext'
import { TodayProvider } from './contexts/TodayContext'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import HabitsPage from './pages/HabitsPage'
import TodayPage from './pages/TodayPage'

function PrivateRoute({ children }) {
  const { user } = useUser()
  return user ? children : <Navigate to="/" />
}

function PublicRoute({ children }) {
  const { user } = useUser()
  return user ? <Navigate to="/hoje" /> : children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/cadastro" element={<PublicRoute><SignUpPage /></PublicRoute>} />
      <Route path="/habitos" element={<PrivateRoute><HabitsPage /></PrivateRoute>} />
      <Route path="/hoje" element={<PrivateRoute><TodayPage /></PrivateRoute>} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <TodayProvider>
          <AppRoutes />
        </TodayProvider>
      </UserProvider>
    </BrowserRouter>
  )
}