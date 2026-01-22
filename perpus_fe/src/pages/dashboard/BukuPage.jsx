import { useState, useEffect } from "react";
import api from "../../services/api";

export default function BukuPage() {
  // === STATE ===
  const [buku, setBuku] = useState([]); // Default array kosong
  const [kategori, setKategori] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""); // State untuk pencarian

  // State Modal & Form
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    kode_buku: "",
    judul: "",
    kategori_id: "",
    pengarang: "",
    penerbit: "",
    tahun_terbit: "",
    stok: "",
  });

  // === 1. FETCH DATA (DENGAN PERBAIKAN) ===
  const fetchData = async () => {
    setLoading(true);
    try {
      const resBuku = await api.get("/buku");
      const resKategori = await api.get("/kategori");

      // DEBUG: Cek isi data di console
      console.log("Data Buku:", resBuku.data);

      // PERBAIKAN: Pastikan yang diambil adalah Array
      // Jika resBuku.data.data ada isinya, pakai itu. Jika tidak, pakai []
      let dataBuku = resBuku.data.data || resBuku.data;
      
      // Paksa jadi array jika ternyata bukan array (untuk mencegah error .filter)
      if (!Array.isArray(dataBuku)) {
        dataBuku = [];
      }

      setBuku(dataBuku);
      setKategori(resKategori.data.data || resKategori.data || []);
      
    } catch (error) {
      console.error("Gagal ambil data:", error);
      setBuku([]); // Jika error, set ke array kosong agar tidak crash
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // === 2. HANDLER FORM ===
  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openModalAdd = () => {
    setIsEdit(false);
    setForm({
      kode_buku: "",
      judul: "",
      kategori_id: "",
      pengarang: "",
      penerbit: "",
      tahun_terbit: "",
      stok: "",
    });
    setShowModal(true);
  };

  const openModalEdit = (item) => {
    setIsEdit(true);
    setEditId(item.id);
    setForm({
      kode_buku: item.kode_buku,
      judul: item.judul,
      kategori_id: item.kategori_id,
      pengarang: item.pengarang,
      penerbit: item.penerbit,
      tahun_terbit: item.tahun_terbit,
      stok: item.stok,
    });
    setShowModal(true);
  };

  // === 3. SIMPAN DATA ===
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await api.put(`/buku/${editId}`, form);
        alert("Buku berhasil diperbarui!");
      } else {
        await api.post("/buku", form);
        alert("Buku berhasil ditambahkan!");
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan: " + (error.response?.data?.message || "Cek inputan anda"));
    }
  };

  // === 4. HAPUS DATA ===
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus buku ini?")) return;

    try {
      await api.delete(`/buku/${id}`);
      alert("Buku berhasil dihapus!");
      fetchData();
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus buku (Mungkin sedang dipinjam).");
    }
  };

  // === 5. LOGIC FILTER PENCARIAN (PERBAIKAN UTAMA) ===
  // Kita cek dulu: Apakah 'buku' itu array? Jika ya, filter. Jika tidak, kembalikan array kosong.
  const filteredBuku = Array.isArray(buku) 
    ? buku.filter((item) => 
        item.judul?.toLowerCase().includes(search.toLowerCase()) || 
        item.pengarang?.toLowerCase().includes(search.toLowerCase()) ||
        item.kode_buku?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold m-0">📖 Manajemen Buku</h3>
        <button className="btn btn-primary fw-bold" onClick={openModalAdd}>
          + Tambah Buku
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="mb-3">
        <input
            type="text"
            className="form-control"
            placeholder="Cari judul, pengarang, atau kode buku..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* === TABEL BUKU === */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-4">No</th>
                  <th>Kode</th>
                  <th>Judul Buku</th>
                  <th>Kategori</th>
                  <th>Pengarang / Penerbit</th>
                  <th>Stok</th>
                  <th className="text-end pe-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="7" className="text-center py-4">Loading...</td></tr>
                ) : filteredBuku.length === 0 ? (
                  <tr><td colSpan="7" className="text-center py-4">Tidak ada data buku</td></tr>
                ) : (
                  filteredBuku.map((item, index) => (
                    <tr key={item.id}>
                      <td className="ps-4">{index + 1}</td>
                      <td><span className="badge bg-secondary">{item.kode_buku}</span></td>
                      <td>
                        <div className="fw-bold">{item.judul}</div>
                        <small className="text-muted">{item.tahun_terbit}</small>
                      </td>
                      <td>{item.kategori_buku?.nama_kategori || '-'}</td>
                      <td>
                        <div className="small">{item.pengarang}</div>
                        <div className="small text-muted">{item.penerbit}</div>
                      </td>
                      <td>
                        {item.stok > 0 ? (
                            <span className="badge bg-success">{item.stok}</span>
                        ) : (
                            <span className="badge bg-danger">Habis</span>
                        )}
                      </td>
                      <td className="text-end pe-4">
                        <button 
                            className="btn btn-sm btn-warning me-2 text-white"
                            onClick={() => openModalEdit(item)}
                        >
                            ✏️
                        </button>
                        <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(item.id)}
                        >
                            🗑️
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* === MODAL FORM === */}
      {showModal && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  {isEdit ? "Edit Buku" : "Tambah Buku Baru"}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="row">
                    {/* Kode Buku & Judul */}
                    <div className="col-md-4 mb-3">
                        <label className="form-label">Kode Buku</label>
                        <input type="text" className="form-control" name="kode_buku" value={form.kode_buku} onChange={handleInput} required placeholder="Contoh: B001" disabled={isEdit} />
                        {isEdit && <small className="text-muted">*Kode tidak bisa diubah</small>}
                    </div>
                    <div className="col-md-8 mb-3">
                        <label className="form-label">Judul Buku</label>
                        <input type="text" className="form-control" name="judul" value={form.judul} onChange={handleInput} required />
                    </div>

                    {/* Kategori & Tahun */}
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Kategori</label>
                        <select className="form-select" name="kategori_id" value={form.kategori_id} onChange={handleInput} required>
                            <option value="">-- Pilih Kategori --</option>
                            {kategori.map((kat) => (
                                <option key={kat.id} value={kat.id}>{kat.nama_kategori}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Tahun Terbit</label>
                        <input type="number" className="form-control" name="tahun_terbit" value={form.tahun_terbit} onChange={handleInput} required placeholder="2024" />
                    </div>

                    {/* Detail Lain */}
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Pengarang</label>
                        <input type="text" className="form-control" name="pengarang" value={form.pengarang} onChange={handleInput} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Penerbit</label>
                        <input type="text" className="form-control" name="penerbit" value={form.penerbit} onChange={handleInput} required />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label className="form-label">Stok Awal</label>
                        <input type="number" className="form-control" name="stok" value={form.stok} onChange={handleInput} required min="0" />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
                  <button type="submit" className="btn btn-primary fw-bold">Simpan</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}