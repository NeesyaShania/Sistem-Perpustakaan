import { useState, useEffect } from "react";
import api from "../../services/api";

export default function LaporanPage() {
  const [laporan, setLaporan] = useState([]);
  const [summary, setSummary] = useState({ total_transaksi: 0, total_denda: 0 });
  
  // State Filter
  const [filter, setFilter] = useState({
    start_date: "",
    end_date: "",
    status: ""
  });

  const fetchLaporan = async () => {
    try {
      // Kirim parameter filter ke backend
      const res = await api.get("/laporan", {
        params: {
          start_date: filter.start_date,
          end_date: filter.end_date,
          status: filter.status
        }
      });
      
      setLaporan(res.data.data || []);
      setSummary(res.data.summary || { total_transaksi: 0, total_denda: 0 });
    } catch (error) {
      console.error("Gagal ambil laporan:", error);
    }
  };

  // Load awal (tanpa filter / semua data)
  useEffect(() => {
    fetchLaporan();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchLaporan();
  };

  const handlePrint = () => {
    window.print(); // Fitur bawaan browser untuk mencetak
  };

  return (
    <div className="container-fluid py-4">
      {/* JUDUL & TOMBOL PRINT (Disembunyikan saat mode print) */}
      <div className="d-flex justify-content-between align-items-center mb-4 d-print-none">
        <div>
          <span className="fs-2 me-2">📄</span>
          <h3 className="d-inline fw-bold">Laporan Perpustakaan</h3>
        </div>
        <button className="btn btn-dark" onClick={handlePrint}>
          🖨️ Cetak Laporan
        </button>
      </div>

      {/* FILTER SECTION (Disembunyikan saat mode print) */}
      <div className="card mb-4 shadow-sm border-0 d-print-none">
        <div className="card-body">
          <form onSubmit={handleFilter} className="row g-3 align-items-end">
            <div className="col-md-3">
              <label className="form-label fw-bold">Dari Tanggal</label>
              <input 
                type="date" 
                className="form-control" 
                value={filter.start_date}
                onChange={(e) => setFilter({...filter, start_date: e.target.value})}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label fw-bold">Sampai Tanggal</label>
              <input 
                type="date" 
                className="form-control" 
                value={filter.end_date}
                onChange={(e) => setFilter({...filter, end_date: e.target.value})}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label fw-bold">Status</label>
              <select 
                className="form-select"
                value={filter.status}
                onChange={(e) => setFilter({...filter, status: e.target.value})}
              >
                <option value="">Semua Status</option>
                <option value="dipinjam">Sedang Dipinjam</option>
                <option value="kembali">Sudah Kembali</option>
              </select>
            </div>
            <div className="col-md-3">
              <button type="submit" className="btn btn-primary w-100 fw-bold">
                🔍 Tampilkan Data
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* HEADER KHUSUS PRINT (Hanya muncul saat diprint) */}
      <div className="d-none d-print-block text-center mb-4">
        <h2>LAPORAN PERPUSTAKAAN</h2>
        <p>Periode: {filter.start_date || 'Awal'} s/d {filter.end_date || 'Sekarang'}</p>
        <hr />
      </div>

      {/* SUMMARY BOX */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="alert alert-info border-0 shadow-sm">
            <strong>Total Transaksi:</strong> {summary.total_transaksi} Transaksi
          </div>
        </div>
        <div className="col-md-6">
          <div className="alert alert-success border-0 shadow-sm">
            <strong>Total Pendapatan Denda:</strong> Rp {summary.total_denda.toLocaleString('id-ID')}
          </div>
        </div>
      </div>

      {/* TABEL DATA */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-bordered table-striped mb-0 align-middle">
              <thead className="table-dark">
                <tr>
                  <th>No</th>
                  <th>Peminjam</th>
                  <th>Buku</th>
                  <th>Tgl Pinjam</th>
                  <th>Tgl Kembali (Aktual)</th>
                  <th>Denda</th>
                  <th>Status</th>
                  <th>Petugas</th>
                </tr>
              </thead>
              <tbody>
                {laporan.length === 0 ? (
                  <tr><td colSpan="8" className="text-center py-4">Data tidak ditemukan</td></tr>
                ) : (
                  laporan.map((item, index) => (
                    <tr key={item.id}>
                      <td className="text-center">{index + 1}</td>
                      <td>
                        <div className="fw-bold">{item.anggota?.nama || '-'}</div>
                        <small>{item.anggota?.kode_anggota || '-'}</small>
                      </td>
                      <td>
                        <ul className="m-0 ps-3 small">
                          {item.details?.map((d, i) => (
                            <li key={i}>{d.buku?.judul}</li>
                          ))}
                        </ul>
                      </td>
                      <td>{item.tanggal_pinjam}</td>
                      <td>{item.tanggal_kembali_asli || '-'}</td>
                      <td>
                        {item.denda > 0 ? (
                            <span className="text-danger fw-bold">Rp {item.denda.toLocaleString('id-ID')}</span>
                        ) : '-'}
                      </td>
                      <td className="text-center">
                        <span className={`badge border ${item.status === 'dipinjam' ? 'bg-warning text-dark' : 'bg-light text-success'}`}>
                            {item.status.toUpperCase()}
                        </span>
                      </td>
                      <td>{item.petugas?.nama || 'Admin'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* TANDA TANGAN (Hanya muncul saat print) */}
      <div className="d-none d-print-block mt-5 float-end text-center" style={{ width: '200px' }}>
        <p>Mengetahui,</p>
        <br /><br /><br />
        <p>____________________</p>
        <p>Kepala Perpustakaan</p>
      </div>

    </div>
  );
}