import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AnggotaPage() {
  const navigate = useNavigate();
  
  // State Data
  const [bukuList, setBukuList] = useState([]);
  const [kategoriList, setKategoriList] = useState([]); // State untuk Kategori
  const [loading, setLoading] = useState(true);
  
  // State Filter
  const [search, setSearch] = useState("");
  const [selectedKategori, setSelectedKategori] = useState(""); // Filter Kategori Terpilih
  const [user, setUser] = useState(null);

  // === 1. FETCH DATA (BUKU & KATEGORI) ===
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Ambil Buku
        const resBuku = await api.get("/buku");
        if (Array.isArray(resBuku.data)) {
            setBukuList(resBuku.data);
        } else {
            setBukuList(resBuku.data.data || []);
        }

        // Ambil Kategori (Untuk Dropdown Filter)
        const resKat = await api.get("/kategori");
        setKategoriList(resKat.data.data || resKat.data || []);

      } catch (error) {
        console.error("Gagal ambil data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    const role = localStorage.getItem("role");
    setUser({ name: "Anggota Perpustakaan", role: role }); 
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // === 3. LOGIC FILTER ===
  const filteredBuku = bukuList.filter((b) => {
    // Filter Search (Judul/Pengarang)
    const matchSearch = b.judul.toLowerCase().includes(search.toLowerCase()) ||
                        b.pengarang.toLowerCase().includes(search.toLowerCase());
    
    // Filter Kategori (Jika ada yang dipilih)
    const matchKategori = selectedKategori 
        ? b.kategori_id === parseInt(selectedKategori) 
        : true; // Kalau tidak ada yg dipilih, tampilkan semua

    return matchSearch && matchKategori;
  });

  return (
    <div className="bg-light min-vh-100">
      {/* === NAVBAR === */}
      {/* === NAVBAR === */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
        <div className="container">
          <span className="navbar-brand fw-bold fs-4">
            📚 Perpus Digital
          </span>
          <div className="d-flex align-items-center gap-3">
            {/* LINK MENU RIWAYAT (BARU) */}
            <button 
                onClick={() => navigate("/anggota/riwayat")} 
                className="btn btn-light btn-sm fw-bold text-primary"
            >
                📂 Riwayat Peminjaman
            </button>

            <div className="text-white d-none d-md-block border-start ps-3 ms-2">
              Halo, <strong>{user?.name || 'Anggota'}</strong>
            </div>
            <button 
              onClick={handleLogout} 
              className="btn btn-danger btn-sm fw-bold px-3"
            >
              Logout 🚪
            </button>
          </div>
        </div>
      </nav>

      {/* === HERO SECTION (PENCARIAN & FILTER) === */}
      <div className="bg-white py-5 shadow-sm mb-4">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Temukan Buku Favoritmu</h2>
          <p className="text-muted mb-4">Jelajahi koleksi buku lengkap kami berdasarkan judul atau kategori.</p>
          
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="input-group input-group-lg shadow-sm">
                
                {/* DROPDOWN FILTER KATEGORI */}
                <select 
                    className="form-select border-end-0 bg-light" 
                    style={{ maxWidth: '200px' }}
                    value={selectedKategori}
                    onChange={(e) => setSelectedKategori(e.target.value)}
                >
                    <option value="">📂 Semua Kategori</option>
                    {kategoriList.map((kat) => (
                        <option key={kat.id} value={kat.id}>{kat.nama_kategori}</option>
                    ))}
                </select>

                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Cari judul buku atau pengarang..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="btn btn-primary px-4">🔍 Cari</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === KATALOG BUKU (GRID) === */}
      <div className="container pb-5">
        <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
            <h4 className="fw-bold m-0 border-start border-4 border-primary ps-3">
            📖 Koleksi Buku {selectedKategori ? "(Difilter)" : "Terbaru"}
            </h4>
            <span className="text-muted small">Menampilkan {filteredBuku.length} buku</span>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2 text-muted">Memuat buku...</p>
          </div>
        ) : (
          <div className="row g-4">
            {filteredBuku.length > 0 ? (
              filteredBuku.map((buku) => (
                <div key={buku.id} className="col-md-3 col-sm-6">
                  <div className="card h-100 shadow-sm border-0 hover-card">
                    {/* Placeholder Gambar Buku */}
                    <div 
                      className="card-img-top d-flex align-items-center justify-content-center text-white fw-bold fs-1"
                      style={{ 
                        height: "200px", 
                        background: `linear-gradient(135deg, ${getRandomColor(buku.id)}, #eee)` 
                      }}
                    >
                      {buku.judul.charAt(0)}
                    </div>
                    
                    <div className="card-body d-flex flex-column">
                      <div className="mb-2">
                        <span className="badge bg-light text-primary border border-primary">
                          {buku.kategori_buku?.nama_kategori || 'Umum'}
                        </span>
                      </div>

                      <h6 className="card-title fw-bold text-dark text-truncate-2">
                        {buku.judul}
                      </h6>
                      <p className="card-text text-muted small mb-1">
                        ✍️ {buku.pengarang}
                      </p>
                      <p className="card-text text-muted small mb-3">
                        🏢 {buku.penerbit} ({buku.tahun_terbit})
                      </p>

                      <div className="mt-auto">
                        {buku.stok > 0 ? (
                            <span className="badge bg-success bg-opacity-10 text-success w-100 py-2">
                              ✅ Tersedia: {buku.stok}
                            </span>
                          ) : (
                            <span className="badge bg-danger bg-opacity-10 text-danger w-100 py-2">
                              ❌ Stok Habis
                            </span>
                          )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5 bg-white rounded shadow-sm">
                <h1 className="display-4">📚</h1>
                <h5 className="text-muted mt-3">Tidak ada buku yang cocok dengan filter ini.</h5>
                <button 
                    className="btn btn-outline-primary mt-3"
                    onClick={() => { setSearch(""); setSelectedKategori(""); }}
                >
                    Reset Pencarian
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .hover-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .hover-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important; }
        .text-truncate-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </div>
  );
}

function getRandomColor(id) {
    const colors = ["#0d6efd", "#6610f2", "#6f42c1", "#d63384", "#dc3545", "#fd7e14", "#ffc107", "#198754", "#20c997", "#0dcaf0"];
    return colors[id % colors.length];
}