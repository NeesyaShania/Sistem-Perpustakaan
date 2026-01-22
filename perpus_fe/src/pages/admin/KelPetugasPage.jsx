import { useState, useEffect } from "react";
import api from "../../services/api";

export default function KelPetugasPage() {
  const [petugas, setPetugas] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // === STATE FORM (Sesuai dengan PetugasController.php) ===
  const [form, setForm] = useState({
    nama: "",           // Sesuai controller
    email: "",
    password: "",
    kode_petugas: "",   // Baru
    alamat: "",         // Baru
    telepon: ""         // Ganti 'hp' jadi 'telepon'
  });

  // 1. FETCH DATA
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get("/petugas");
      // Sesuai return controller: response()->json(['data' => $petugas])
      setPetugas(res.data.data || []);
    } catch (error) {
      console.error("Gagal ambil petugas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 2. HANDLER INPUT
  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 3. SUBMIT DATA
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/petugas", form);
      alert("Petugas berhasil ditambahkan!");
      
      // Reset Form
      setForm({ 
        nama: "", 
        email: "", 
        password: "", 
        kode_petugas: "", 
        alamat: "", 
        telepon: "" 
      }); 
      
      fetchData(); // Refresh tabel
    } catch (error) {
      console.error(error);
      // Tampilkan pesan error detail dari validasi Laravel
      alert("Gagal: " + (error.response?.data?.message || "Cek inputan Anda"));
    }
  };

  return (
    <div className="container-fluid py-4">
      <h3 className="fw-bold mb-4">👮‍♂️ Kelola Petugas</h3>

      <div className="row">
        {/* === FORM TAMBAH PETUGAS === */}
        <div className="col-md-5 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white">
              <h5 className="m-0 card-title">Tambah Petugas Baru</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                
                {/* Kode & Nama */}
                <div className="row mb-3">
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Kode</label>
                        <input type="text" className="form-control" name="kode_petugas" value={form.kode_petugas} onChange={handleInput} required placeholder="P001" />
                    </div>
                    <div className="col-md-8">
                        <label className="form-label fw-bold">Nama Lengkap</label>
                        <input type="text" className="form-control" name="nama" value={form.nama} onChange={handleInput} required placeholder="Nama Petugas" />
                    </div>
                </div>

                {/* Email & Password (Untuk Login) */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Email (Login)</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={handleInput} required placeholder="email@perpus.com" />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-bold">Password</label>
                  <input type="password" className="form-control" name="password" value={form.password} onChange={handleInput} required placeholder="******" />
                </div>

                {/* Kontak */}
                <div className="mb-3">
                  <label className="form-label fw-bold">No. Telepon</label>
                  <input type="text" className="form-control" name="telepon" value={form.telepon} onChange={handleInput} required placeholder="0812..." />
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-bold">Alamat</label>
                  <textarea className="form-control" name="alamat" rows="2" value={form.alamat} onChange={handleInput} required placeholder="Alamat lengkap..."></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-100 fw-bold">
                  💾 Simpan Petugas
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* === TABEL DATA PETUGAS === */}
        <div className="col-md-7">
          <div className="card shadow-sm border-0">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">Kode</th>
                      <th>Nama & Email</th>
                      <th>Telepon</th>
                      <th>Alamat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr><td colSpan="4" className="text-center py-4">Loading...</td></tr>
                    ) : petugas.length === 0 ? (
                      <tr><td colSpan="4" className="text-center py-4 text-muted">Belum ada data petugas.</td></tr>
                    ) : (
                      petugas.map((item) => (
                        <tr key={item.id}>
                          <td className="ps-4 fw-bold text-primary">{item.kode_petugas}</td>
                          <td>
                            <div className="fw-bold">{item.nama}</div>
                            <small className="text-muted">{item.user?.email || '-'}</small>
                          </td>
                          <td>{item.telepon}</td>
                          <td className="small text-muted">{item.alamat}</td>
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
    </div>
  );
}