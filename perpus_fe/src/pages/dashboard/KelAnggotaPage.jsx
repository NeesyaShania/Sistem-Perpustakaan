import { useEffect, useState } from "react";
import api from "../../services/api";

export default function KelAnggotaPage() {
  const [anggota, setAnggota] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  // Sesuaikan state dengan database
  const [form, setForm] = useState({
    nama: "",
    email: "",
    password: "",
    alamat: "",
    telepon: "",      // Ganti no_hp jadi telepon
    kode_anggota: "", // Ganti nis jadi kode_anggota
  });

  const fetchAnggota = async () => {
    try {
      const res = await api.get("/anggota");
      setAnggota(res.data.data);
    } catch (err) {
      console.error("Gagal ambil data:", err);
    }
  };

  useEffect(() => {
    fetchAnggota();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        // Logic Edit nanti disesuaikan
        await api.put(`/anggota/${editId}`, form);
      } else {
        // Logic Tambah
        await api.post('/anggota', form); // Kirim form langsung karena nama field sudah sama
      }

      alert("Berhasil disimpan!");
      setForm({ nama: "", email: "", password: "", alamat: "", telepon: "", kode_anggota: "" });
      setIsEdit(false);
      fetchAnggota();
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan: " + (error.response?.data?.message || "Cek console"));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus?")) return;
    try {
      await api.delete(`/anggota/${id}`);
      fetchAnggota();
    } catch (err) {
      alert("Gagal hapus");
    }
  };

  return (
    <div className="container mt-4">
      <h3>👥 Kelola Anggota</h3>

      {/* FORM */}
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <input className="form-control" name="kode_anggota" placeholder="Kode Anggota" value={form.kode_anggota} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="nama" placeholder="Nama Lengkap" value={form.nama} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input type="email" className="form-control" name="email" placeholder="Email (Login)" value={form.email} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input type="password" className="form-control" name="password" placeholder="Password" value={form.password} onChange={handleChange} required={!isEdit} />
              </div>
              <div className="col-md-6">
                <input className="form-control" name="telepon" placeholder="Nomor Telepon" value={form.telepon} onChange={handleChange} />
              </div>
              <div className="col-12">
                <textarea className="form-control" name="alamat" placeholder="Alamat" value={form.alamat} onChange={handleChange} />
              </div>
            </div>
            <button className="btn btn-primary mt-3">Simpan Data</button>
          </form>
        </div>
      </div>

      {/* TABLE */}
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>No</th>
            <th>Kode</th>
            <th>Nama</th>
            <th>Email (User)</th>
            <th>Telepon</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {anggota.map((a, i) => (
            <tr key={a.id}>
              <td>{i + 1}</td>
              <td>{a.kode_anggota}</td>
              {/* Ambil nama dari tabel anggota saja sesuai DB */}
              <td>{a.nama}</td> 
              {/* Email tetap dari relasi user */}
              <td>{a.user?.email || '-'}</td>
              <td>{a.telepon}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}