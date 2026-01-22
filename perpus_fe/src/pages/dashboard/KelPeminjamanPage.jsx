import { useEffect, useState } from "react";
import api from "../../services/api";

export default function KelPeminjamanPage() {
  // === STATE ===
  const [peminjaman, setPeminjaman] = useState([]);
  const [anggotaList, setAnggotaList] = useState([]);
  const [bukuList, setBukuList] = useState([]);

  // Form
  const [form, setForm] = useState({
    anggota_id: "",
    tanggal_pinjam: "",
    tanggal_kembali_deadline: "",
  });

  // Keranjang
  const [keranjang, setKeranjang] = useState([]);
  const [selectedBukuId, setSelectedBukuId] = useState("");

  // === FETCH DATA ===
  const fetchData = async () => {
    try {
      const resPinjam = await api.get("/peminjaman");
      const resAnggota = await api.get("/anggota");
      const resBuku = await api.get("/buku");

      setPeminjaman(resPinjam.data.data || []);
      setAnggotaList(resAnggota.data.data || []);
      
      if (Array.isArray(resBuku.data)) {
         setBukuList(resBuku.data);
      } else {
         setBukuList(resBuku.data.data || []);
      }

    } catch (err) {
      console.error("Gagal ambil data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // === HANDLER FORM ===
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // === HANDLER KERANJANG ===
  const tambahKeKeranjang = () => {
    if (!selectedBukuId) return alert("Pilih buku dulu!");
    
    const sudahAda = keranjang.find(item => item.buku_id === parseInt(selectedBukuId));
    if (sudahAda) return alert("Buku ini sudah ada di keranjang!");

    const detailBuku = bukuList.find(b => b.id === parseInt(selectedBukuId));
    if (detailBuku && detailBuku.stok < 1) return alert("Stok buku habis!");

    if (detailBuku) {
        setKeranjang([...keranjang, { 
          buku_id: detailBuku.id, 
          judul: detailBuku.judul 
        }]);
    }
    setSelectedBukuId("");
  };

  const hapusDariKeranjang = (idBuku) => {
    setKeranjang(keranjang.filter(item => item.buku_id !== idBuku));
  };

  // === SUBMIT PEMINJAMAN ===
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (keranjang.length === 0) return alert("Pilih minimal 1 buku!");

    const payload = {
      anggota_id: form.anggota_id,
      tanggal_pinjam: form.tanggal_pinjam,
      tanggal_kembali_deadline: form.tanggal_kembali_deadline,
      buku: keranjang,
    };

    try {
      await api.post("/peminjaman", payload);
      alert("Transaksi Peminjaman Berhasil!");
      setForm({ anggota_id: "", tanggal_pinjam: "", tanggal_kembali_deadline: "" });
      setKeranjang([]);
      fetchData(); 
    } catch (error) {
      console.error(error);
      alert("Gagal: " + (error.response?.data?.message || "Terjadi kesalahan"));
    }
  };

  // === HANDLER PENGEMBALIAN (MODE DEBUG) ===
  const handleKembali = async (id) => {
    if (!window.confirm("Yakin kembalikan buku ini?")) return;

    try {
      const res = await api.post(`/peminjaman/${id}/kembali`);
      
      const data = res.data;
      const debug = data.debug_info || {};

      // KITA TAMPILKAN SEMUA DATA UNTUK CEK ERRORNYA DIMANA
      alert(
        `🔍 DIAGNOSA SISTEM:\n` +
        `-------------------\n` +
        `📅 Tanggal Hari Ini: ${debug.server_today}\n` +
        `📅 Tanggal Deadline: ${debug.server_deadline}\n` +
        `❓ Apakah Terlambat?: ${debug.is_late ? "YA" : "TIDAK"}\n` +
        `🔢 Hitungan Hari: ${data.terlambat_hari} hari\n` +
        `💰 Total Denda: Rp ${data.denda}\n` +
        `-------------------\n` +
        `Pesan: ${data.message}`
      );
      
      fetchData(); 

    } catch (error) {
      console.error(error);
      const errMsg = error.response?.data?.message || "Error Sistem";
      alert(`GAGAL!\n${errMsg}`);
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex align-items-center mb-4">
        <span className="fs-2 me-2">📚</span>
        <h3 className="m-0 fw-bold">Transaksi Peminjaman & Pengembalian</h3>
      </div>

      <div className="row">
        {/* === FORM INPUT === */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h5 className="m-0 card-title">Form Peminjaman</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Peminjam</label>
                  <select className="form-select" name="anggota_id" value={form.anggota_id} onChange={handleChange} required>
                    <option value="">-- Pilih Anggota --</option>
                    {anggotaList?.map((a) => (
                      <option key={a.id} value={a.id}>{a.nama} ({a.kode_anggota})</option>
                    ))}
                  </select>
                </div>

                <div className="row">
                  <div className="col-6 mb-3">
                    <label className="form-label fw-bold">Tgl Pinjam</label>
                    <input type="date" className="form-control" name="tanggal_pinjam" value={form.tanggal_pinjam} onChange={handleChange} required />
                  </div>
                  <div className="col-6 mb-3">
                    <label className="form-label fw-bold">Deadline</label>
                    <input type="date" className="form-control" name="tanggal_kembali_deadline" value={form.tanggal_kembali_deadline} onChange={handleChange} required />
                  </div>
                </div>

                <hr />
                <h6 className="fw-bold mb-3">Pilih Buku</h6>
                <div className="input-group mb-3">
                  <select className="form-select" value={selectedBukuId} onChange={(e) => setSelectedBukuId(e.target.value)}>
                    <option value="">-- Pilih Buku --</option>
                    {bukuList?.map((b) => (
                      <option key={b.id} value={b.id} disabled={b.stok < 1}>
                          {b.judul} (Stok: {b.stok})
                      </option>
                    ))}
                  </select>
                  <button type="button" className="btn btn-secondary" onClick={tambahKeKeranjang}>+</button>
                </div>

                {keranjang.length > 0 && (
                  <ul className="list-group mb-3">
                    {keranjang.map((item, idx) => (
                      <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                        {item.judul}
                        <button type="button" className="btn btn-sm btn-danger py-0" onClick={() => hapusDariKeranjang(item.buku_id)}>&times;</button>
                      </li>
                    ))}
                  </ul>
                )}

                <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">💾 Simpan Transaksi</button>
              </form>
            </div>
          </div>
        </div>

        {/* === TABEL RIWAYAT === */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white py-3">
              <h5 className="m-0 card-title fw-bold">Riwayat Transaksi</h5>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">Peminjam</th>
                      <th>Buku</th>
                      <th>Jadwal Kembali</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(!peminjaman || peminjaman.length === 0) ? (
                      <tr><td colSpan="5" className="text-center py-4 text-muted">Belum ada data</td></tr>
                    ) : (
                      peminjaman?.map((p) => (
                        <tr key={p.id}>
                          <td className="ps-4">
                            <div className="fw-bold">{p.anggota?.nama || '-'}</div>
                            <small className="text-muted">{p.anggota?.kode_anggota || '-'}</small>
                          </td>
                          <td>
                            <ul className="m-0 ps-3 small text-muted">
                              {p.details?.map((d, i) => (
                                <li key={i}>{d.buku?.judul || '-'}</li>
                              ))}
                            </ul>
                          </td>
                          <td>
                             <span className="text-danger fw-bold">{p.tanggal_kembali_deadline}</span>
                             {p.denda > 0 && <div className="badge bg-danger ms-2">Denda: Rp {p.denda.toLocaleString()}</div>}
                          </td>
                          
                          {/* === BAGIAN STATUS (Logic Visualisasi Terlambat) === */}
                          <td>
                            {(() => {
                                const today = new Date().toISOString().split('T')[0];
                                const isTerlambat = p.status === 'dipinjam' && today > p.tanggal_kembali_deadline;

                                if (p.status === 'kembali') {
                                    return <span className="badge bg-success bg-opacity-10 text-success border border-success">✅ Kembali</span>;
                                } else if (isTerlambat) {
                                    return <span className="badge bg-danger">⚠️ Terlambat</span>;
                                } else {
                                    return <span className="badge bg-warning text-dark border border-warning">⏳ Dipinjam</span>;
                                }
                            })()}
                          </td>

                          <td>
                            {p.status === 'dipinjam' && (
                                <button 
                                    className="btn btn-sm btn-success fw-bold"
                                    onClick={() => handleKembali(p.id)}
                                >
                                    ✅ Kembalikan
                                </button>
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
    </div>
  );
}