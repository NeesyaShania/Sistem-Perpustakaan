import { useEffect, useState } from "react";
import api from "../../services/api"; // Pastikan path ini benar sesuai struktur foldermu

export default function Dashboard() {
  // State untuk menyimpan data statistik
  const [stats, setStats] = useState({
    total_buku: 0,
    total_kategori: 0,
    total_anggota: 0,
    total_transaksi: 0,
    sedang_dipinjam: 0
  });

  const [loading, setLoading] = useState(true);

  // Fetch Data dari API
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/dashboard");
        setStats(res.data);
      } catch (error) {
        console.error("Gagal ambil data dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="container-fluid py-4">
      <h3 className="fw-bold mb-4">🚀 Dashboard Admin</h3>

      {loading ? (
        <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2 text-muted">Memuat data...</p>
        </div>
      ) : (
        <div className="row g-4">
          
          {/* CARD 1: TOTAL BUKU */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body d-flex align-items-center">
                <div className="bg-primary bg-opacity-10 p-3 rounded me-3">
                  <span className="fs-1">📚</span>
                </div>
                <div>
                  <h6 className="text-muted mb-1">Total Buku</h6>
                  <h3 className="fw-bold m-0 text-primary">{stats.total_buku}</h3>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: TOTAL KATEGORI */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body d-flex align-items-center">
                <div className="bg-warning bg-opacity-10 p-3 rounded me-3">
                  <span className="fs-1">🏷️</span>
                </div>
                <div>
                  <h6 className="text-muted mb-1">Total Kategori</h6>
                  <h3 className="fw-bold m-0 text-warning">{stats.total_kategori}</h3>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3: TOTAL ANGGOTA */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body d-flex align-items-center">
                <div className="bg-success bg-opacity-10 p-3 rounded me-3">
                  <span className="fs-1">👥</span>
                </div>
                <div>
                  <h6 className="text-muted mb-1">Total Anggota</h6>
                  <h3 className="fw-bold m-0 text-success">{stats.total_anggota}</h3>
                </div>
              </div>
            </div>
          </div>

           {/* CARD TAMBAHAN: TRANSAKSI AKTIF (Opsional) */}
           <div className="col-md-6">
            <div className="card shadow-sm border-0 h-100 bg-info bg-opacity-10">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-dark mb-1 fw-bold">Sedang Dipinjam</h6>
                  <h4 className="fw-bold m-0">{stats.sedang_dipinjam} Buku</h4>
                </div>
                <span className="fs-1">⏳</span>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm border-0 h-100 bg-secondary bg-opacity-10">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-dark mb-1 fw-bold">Total Riwayat Transaksi</h6>
                  <h4 className="fw-bold m-0">{stats.total_transaksi} Transaksi</h4>
                </div>
                <span className="fs-1">📝</span>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}