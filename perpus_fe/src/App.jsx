import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// === IMPORT HALAMAN PUBLIC ===
import Login from "./pages/Login";

// === IMPORT DASHBOARD (SHARED: ADMIN & PETUGAS) ===
// Pastikan file-file ini ada di folder "src/pages/dashboard/"
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import BukuPage from "./pages/dashboard/BukuPage";
import KategoriPage from "./pages/dashboard/KategoriPage";
import KelAnggotaPage from "./pages/dashboard/KelAnggotaPage";
import KelPeminjamanPage from "./pages/dashboard/KelPeminjamanPage";
import LaporanPage from "./pages/dashboard/LaporanPage"; 
import RiwayatPage from "./pages/RiwayatPage";

// === IMPORT ADMIN ONLY ===
// Pastikan file ini ada di folder "src/pages/admin/"
import KelPetugasPage from "./pages/admin/KelPetugasPage";

// === IMPORT DASHBOARD KHUSUS ANGGOTA (Jika ada) ===
import AnggotaPage from "./pages/AnggotaPage"; 

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* DEFAULT & LOGIN */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />

        {/* ==================================================== */}
        {/* DASHBOARD UTAMA (ADMIN & PETUGAS)                    */}
        {/* ==================================================== */}
        
        {/* 1. Route Induk: Menggunakan DashboardLayout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={["admin", "petugas"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* 2. Child Routes: Isi Konten */}
          
          {/* Dashboard Home */}
          <Route index element={<Dashboard />} />
          
          {/* Manajemen Buku (Admin & Petugas) */}
          <Route 
            path="buku" 
            element={
              <ProtectedRoute roles={["admin", "petugas"]}> 
                <BukuPage /> 
              </ProtectedRoute>
            } 
          />

          {/* Kategori (Admin & Petugas) */}
          <Route 
            path="kategori" 
            element={
                <ProtectedRoute roles={["admin", "petugas"]}> 
                    <KategoriPage /> 
                </ProtectedRoute>
            } 
          />

          {/* Kelola Anggota (Admin & Petugas) */}
          <Route 
            path="kelanggota" 
            element={
                <ProtectedRoute roles={["admin", "petugas"]}> 
                    <KelAnggotaPage /> 
                </ProtectedRoute>
            } 
          />

          {/* Transaksi Peminjaman (Admin & Petugas) */}
          <Route 
            path="peminjaman" 
            element={
                <ProtectedRoute roles={["admin", "petugas"]}> 
                    <KelPeminjamanPage /> 
                </ProtectedRoute>
            } 
          />

          {/* Laporan (Admin & Petugas) - BARU */}
          <Route 
            path="laporan" 
            element={
                <ProtectedRoute roles={["admin", "petugas"]}> 
                    <LaporanPage /> 
                </ProtectedRoute>
            } 
          />

          {/* Kelola Petugas (KHUSUS ADMIN) */}
          <Route 
            path="kelpetugas" 
            element={
              <ProtectedRoute roles={["admin"]}>
                <KelPetugasPage />
              </ProtectedRoute>
            } 
          />
        </Route>


        {/* ==================================================== */}
        {/* HALAMAN ANGGOTA (Layout Terpisah)                    */}
        {/* ==================================================== */}

        <Route
          path="/anggota"
          element={
            <ProtectedRoute roles={["anggota"]}>
              <AnggotaPage />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/anggota/riwayat"
          element={
            <ProtectedRoute roles={["anggota"]}>
              <RiwayatPage />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;