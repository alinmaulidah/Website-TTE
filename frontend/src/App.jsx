import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard"; 
import DisplayPage from "./pages/DisplayPage"; 
import EditProfile from "./pages/EditProfile"; 
import PengaduanPage from "./pages/PengaduanPage"; 
import MainPage from "./pages/MainPage";

import StatusPage from "./pages/StatusPage"; 
import HelpPage from "./pages/HelpPage";
import KomentarAdminPage from "./pages/KomentarAdminPage";
import LaporanPengaduanPage from "./pages/LaporanPengaduanPage";
import AnnouncementDetailPage from "./pages/AnnouncementDetailPage";



function PrivateRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <Notifications />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainPage />} />
            
            
            <Route path="/status" element={<StatusPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/pengumuman/:id" element={<AnnouncementDetailPage />} />

            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/laporan-pengaduan"
              element={
                 
                  <LaporanPengaduanPage />
                
              }
            />
            <Route path="/display" element={
              <PrivateRoute>
              <DisplayPage />
              </PrivateRoute>
              } 
              />
            <Route path="/edit-profile" element={
              <PrivateRoute>
              <EditProfile/>
              </PrivateRoute>
              } 
              />
            <Route
              path="/website-report"
              element={
              <PrivateRoute>
                <PengaduanPage />
                </PrivateRoute>
                }
            />
            <Route
              path="/admin-komentar"
              element={
                <PrivateRoute>
              <KomentarAdminPage />
              </PrivateRoute>
            }
            />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </MantineProvider>
  );
}
