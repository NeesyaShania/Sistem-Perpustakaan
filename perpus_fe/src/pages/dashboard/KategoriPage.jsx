import { useEffect, useState } from "react";
import api from "../../services/api";

export default function KategoriPage() {
  const [kategori_buku, setKategori] = useState([]);
  const [namaKategori, setNamaKategori] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  // ================= FETCH =================
  const fetchKategori = async () => {
    try {
      const res = await api.get("/kategori");
      setKategori(res.data.data);
    } catch (err) {
      console.error(err);
      setKategori([]);
    }
  };

  useEffect(() => {
    fetchKategori();
  }, []);

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await api.put(`/kategori/${editId}`, {
          nama_kategori: namaKategori,
        });
        alert("Kategori berhasil diperbarui");
      } else {
        await api.post("/kategori", {
          nama_kategori: namaKategori,
        });
        alert("Kategori berhasil ditambahkan");
      }

      setNamaKategori("");
      setIsEdit(false);
      setEditId(null);
      fetchKategori();
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Gagal menyimpan kategori");
    }
  };

  // ================= EDIT =================
  const handleEdit = (k) => {
    setIsEdit(true);
    setEditId(k.id);
    setNamaKategori(k.nama_kategori);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus kategori ini?")) return;

    try {
      await api.delete(`/kategori/${id}`);
      alert("Kategori berhasil dihapus");
      fetchKategori();
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Gagal menghapus kategori");
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">📚 Kelola Kategori Buku</h3>

      {/* ===== FORM ===== */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">
            {isEdit ? "Edit Kategori" : "Tambah Kategori"}
          </h5>

          <form onSubmit={handleSubmit} className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Nama Kategori"
              value={namaKategori}
              onChange={(e) => setNamaKategori(e.target.value)}
              required
            />

            <button type="submit" className="btn btn-primary">
              {isEdit ? "Update" : "Tambah"}
            </button>

            {isEdit && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setIsEdit(false);
                  setEditId(null);
                  setNamaKategori("");
                }}
              >
                Batal
              </button>
            )}
          </form>
        </div>
      </div>

      {/* ===== TABLE ===== */}
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-bordered table-hover text-center align-middle">
            <thead className="table-dark">
              <tr>
                <th>No</th>
                <th>Nama Kategori</th>
                <th style={{ width: "200px" }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {kategori_buku.length === 0 ? (
                <tr>
                  <td colSpan="3">Data kategori kosong</td>
                </tr>
              ) : (
                kategori_buku.map((k, i) => (
                  <tr key={k.id}>
                    <td>{i + 1}</td>
                    <td>{k.nama_kategori}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(k)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(k.id)}
                      >
                        Hapus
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
  );
}
