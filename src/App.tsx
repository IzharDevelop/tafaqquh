

import React from 'react';
import { HashRouter, Routes, Route, Outlet, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import StaticPage from './pages/StaticPage';
import GaleriFotoPage from './pages/GaleriFotoPage';
import GaleriVideoPage from './pages/GaleriVideoPage';
import PengumumanPage from './pages/PengumumanPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBeritaPage from './pages/admin/AdminBeritaPage';
import AdminGaleriPage from './pages/admin/AdminGaleriPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminPengumumanPage from './pages/admin/AdminPengumumanPage';

const PublicLayout: React.FC = () => {
    const location = useLocation();
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-700">
            <Navbar />
            <main className="flex-grow">
                <div key={location.pathname} className="animate-fade-in">
                    <Outlet />
                </div>
            </main>
            <Footer />
        </div>
    );
};

const ProtectedRoute: React.FC<{ role?: 'MASTER' | 'ADMIN'; children?: React.ReactNode }> = ({ role, children }) => {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }

    if (role === 'MASTER' && user?.role !== 'MASTER') {
        return <Navigate to="/admin/dashboard" replace />;
    }

    // If children are provided, render them (for nested guards). Otherwise, render the layout.
    return children ? <>{children}</> : <AdminLayout><Outlet /></AdminLayout>;
};


const App: React.FC = () => {
  return (
    <DataProvider>
      <AuthProvider>
        <HashRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayout />}>
              <Route index element={<HomePage />} />
              <Route path="profil/sejarah" element={<StaticPage pageKey="sejarah" />} />
              <Route path="profil/visi-misi" element={<StaticPage pageKey="visiMisi" />} />
              <Route path="profil/biografi" element={<StaticPage pageKey="biografi" />} />
              <Route path="profil/sambutan" element={<StaticPage pageKey="sambutan" />} />
              <Route path="profil/struktural" element={<StaticPage pageKey="struktural" />} />
              <Route path="akademik/ulya" element={<StaticPage pageKey="ulya" />} />
              <Route path="akademik/wustho" element={<StaticPage pageKey="wustho" />} />
              <Route path="akademik/ula" element={<StaticPage pageKey="ula" />} />
              <Route path="akademik/idatz" element={<StaticPage pageKey="idatz" />} />
              <Route path="galeri/foto" element={<GaleriFotoPage />} />
              <Route path="galeri/video" element={<GaleriVideoPage />} />
              <Route path="bantuan" element={<StaticPage pageKey="bantuan" />} />
              <Route path="pengumuman" element={<PengumumanPage />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<ProtectedRoute />}>
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="berita" element={<AdminBeritaPage />} />
                <Route path="galeri" element={<AdminGaleriPage />} />
                <Route path="pengumuman" element={<AdminPengumumanPage />} />
                <Route path="users" element={
                    <ProtectedRoute role="MASTER">
                        <AdminUsersPage />
                    </ProtectedRoute>
                } />
            </Route>

            {/* Default redirect to home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </HashRouter>
      </AuthProvider>
    </DataProvider>
  );
};

export default App;