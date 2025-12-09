import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext'; // Sesuaikan path jika AuthContext ada di folder contexts

export default function ProtectedRoute({ children }) {
    const { isLoggedIn } = useAuth();
    const location = useLocation();

    if (!isLoggedIn) {
        // Jika BELUM login, arahkan ke halaman login
        // 'replace' memastikan pengguna tidak bisa kembali ke halaman yang dilindungi dengan tombol back
        // 'state' menyimpan lokasi tujuan asli
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Jika SUDAH login, tampilkan halaman yang diminta
    return children;
}