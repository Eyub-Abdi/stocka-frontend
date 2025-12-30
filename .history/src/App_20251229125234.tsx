import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './hooks/useAuth'
import ProtectedRoute from './components/ProtectedRoute'
import ToastProvider from './components/ToastProvider'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Orders from './pages/Orders'
import './App.css'

function AppRoutes() {
  const { isAuthenticated } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/products"
        element={
          <ProtectedRoute>
            <Products />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
      <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            className: '',
            style: {
              background: '#fff',
              color: '#111827',
              padding: '16px',
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
              fontSize: '14px',
              fontWeight: '500',
              maxWidth: '420px'
            },
            success: {
              duration: 3000,
              style: {
                background: '#eff6ff',
                border: '1px solid #3b82f6',
                color: '#1e40af'
              },
              iconTheme: {
                primary: '#3b82f6',
                secondary: '#eff6ff'
              }
            },
            error: {
              duration: 5000,
              style: {
                background: '#fef2f2',
                border: '1px solid #ef4444',
                color: '#991b1b'
              },
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fef2f2'
              }
            },
            loading: {
              style: {
                background: '#f9fafb',
                border: '1px solid #d1d5db',
                color: '#374151'
              },
              iconTheme: {
                primary: '#6b7280',
                secondary: '#f9fafb'
              }
            }
          }}
        />
        <AppRoutes />
      </AuthProvider>
    </Router>
  )
}

export default App
