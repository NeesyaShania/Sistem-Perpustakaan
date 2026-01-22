import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function RiwayatPage() {
  const navigate = useNavigate();
  const [riwayat, setRiwayat] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // 1. Ambil Data User
    const role = localStorage.getItem("role");
    setUser({ name: "Anggota", role: role });

    // 2. Fetch Riwayat
    const fetchRiwayat = async () => {
      try {
        const res = await api.get("/peminjaman/riwayat");
        setRiwayat(res.data.data || []);
      } catch (error) {
        console.error("Gagal ambil riwayat:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRiwayat();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="bg-light min-vh-100">
      {/* === NAVBAR === */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
        <div className="container">
          <Link to="/anggota" className="navbar-brand fw-bold fs-4">
            📚 Perpus Digital
          </Link>
          <div className="d-flex gap-3">
             {/* Link Kembali ke Katalog */}
            <Link to="/anggota" className="btn btn-outline-light btn-sm fw-bold">
               ⬅️ Katalog Buku
            </Link>
            <button onClick={handleLogout} className="btn btn-danger btn-sm fw-bold">
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* === KONTEN RIWAYAT === */}
      <div className="container py-5">
        <div className="card shadow-sm border-0">
          <div className="card-header bg-white py-3">
            <h4 className="fw-bold m-0">📂 Riwayat Peminjaman Saya</h4>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="ps-4">No</th>
                    <th>Buku Dipinjam</th>
                    <th>Tgl Pinjam</th>
                    <th>Deadline / Kembali</th>
                    <th>Denda</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="6" className="text-center py-5">Memuat data...</td></tr>
                  ) : riwayat.length === 0 ? (
                    <tr><td colSpan="6" className="text-center py-5 text-muted">Belum ada riwayat peminjaman</td></tr>
                  ) : (
                    riwayat.map((item, index) => (
                      <tr key={item.id}>
                        <td className="ps-4">{index + 1}</td>
                        <td>
                          <ul className="m-0 ps-3">
                            {item.details?.map((d, i) => (
                              <li key={i} className="fw-bold text-primary">
                                {d.buku?.judul || 'Judul tdk ada'}
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td>{item.tanggal_pinjam}</td>
                        <td>
                          {item.status === 'kembali' ? (
                             <span className="text-success">{item.tanggal_kembali_asli}</span>
                          ) : (
                             <span className="text-danger fw-bold">{item.tanggal_kembali_deadline}</span>
                          )}
                        </td>
                        <td>
                            {item.denda > 0 ? (
                                <span className="badge bg-danger">Rp {item.denda.toLocaleString('id-ID')}</span>
                            ) : '-'}
                        </td>
                        <td>
                          {item.status === 'dipinjam' ? (
                            <span className="badge bg-warning text-dark border border-warning">
                              ⏳ Dipinjam
                            </span>
                          ) : (
                            <span className="badge bg-success bg-opacity-10 text-success border border-success">
                              ✅ Kembali
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}