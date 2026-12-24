import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedAdminRoute from './components/ProtectedAdminRoute.jsx'
import AdminLayout from './pages/AdminLayout.jsx'
import AdminLoginPage from './pages/AdminLoginPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ContentPage from './pages/ContentPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import HomePage from './pages/HomePage.jsx'
import PublicLayout from './pages/PublicLayout.jsx'
import ReservationPage from './pages/ReservationPage.jsx'
import RoomsPage from './pages/RoomsPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="admin/login" element={<AdminLoginPage />} />
        <Route
          element={(
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          )}
          path="admin"
        >
          <Route index element={<DashboardPage />} />
        </Route>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<ContentPage page="about" />} />
          <Route path="rooms" element={<RoomsPage />} />
          <Route path="facilities" element={<ContentPage page="facilities" />} />
          <Route path="gallery" element={<ContentPage page="gallery" />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="book" element={<ReservationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
