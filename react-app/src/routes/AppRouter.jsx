import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Login from '../pages/auth/Login.jsx';
import Register from '../pages/auth/Register.jsx';
import Dashboard from '../pages/dashboard/Dashboard.jsx';
import EquipementDetail from '../pages/equipements/EquipementDetail.jsx';
import EquipementForm from '../pages/equipements/EquipementForm.jsx';
import SalleList from '../pages/equipements/SalleList.jsx';
import MaterielList from '../pages/equipements/MaterielList.jsx';
import ReservationForm from '../pages/reservations/ReservationForm.jsx';
import ReservationDetail from '../pages/reservations/ReservationDetail.jsx';
import ReservationList from '../pages/reservations/ReservationList.jsx';
import AdminUsers from '../pages/admin/AdminUsers.jsx';
import NotificationsPanel from '../pages/admin/NotificationsPanel.jsx';
import Home from '../pages/home/Home.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/salles" element={<SalleList />} />
        <Route path="/materiels" element={<MaterielList />} />
        <Route path="/salles/nouveau" element={<ProtectedRoute roles={['admin']}><EquipementForm /></ProtectedRoute>} />
        <Route path="/materiels/nouveau" element={<ProtectedRoute roles={['admin']}><EquipementForm /></ProtectedRoute>} />
        <Route path="/salles/:id/modifier" element={<ProtectedRoute roles={['admin']}><EquipementForm /></ProtectedRoute>} />
        <Route path="/materiels/:id/modifier" element={<ProtectedRoute roles={['admin']}><EquipementForm /></ProtectedRoute>} />
        <Route path="/salles/:id" element={<EquipementDetail />} />
        <Route path="/materiels/:id" element={<EquipementDetail />} />
        <Route path="/equipements" element={<Navigate to="/salles" replace />} />
        <Route path="/equipements/nouveau" element={<ProtectedRoute roles={['admin']}><EquipementForm /></ProtectedRoute>} />
        <Route path="/equipements/:id/modifier" element={<ProtectedRoute roles={['admin']}><EquipementForm /></ProtectedRoute>} />
        <Route path="/equipements/:id" element={<EquipementDetail />} />
        <Route path="/reservations" element={<ReservationList />} />
        <Route path="/reservations/nouveau" element={<ReservationForm />} />
        <Route path="/reservations/:id" element={<ReservationDetail />} />
        <Route path="/notifications" element={<ProtectedRoute roles={['admin']}><NotificationsPanel /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
}
