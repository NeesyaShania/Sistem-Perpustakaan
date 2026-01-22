import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/login", {
        email,
        password,
      });

      // Ambil token & role dari response backend
      const { token, role } = res.data;

      // Simpan ke Local Storage
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      // === LOGIKA REDIRECT (SESUAI APP.JSX BARU) ===
      if (role === "admin" || role === "petugas") {
        // Admin & Petugas masuk ke Dashboard bersama
        navigate("/dashboard");
      } else if (role === "anggota") {
        // Anggota masuk ke halaman khusus anggota
        navigate("/anggota");
      } else {
        alert("Role akun tidak dikenali, hubungi admin.");
      }

    } catch (err) {
      console.error(err);
      // Tampilkan pesan error dari backend jika ada, atau pesan default
      alert(err.response?.data?.message || "Email atau password salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow-lg border-0" style={{ width: "400px" }}>
        
        {/* HEADER */}
        <div
          className="card-header text-white text-center py-3"
          style={{
            // Perbaikan syntax gradient (90deg)
            background: "linear-gradient(90deg, #0d6efd, #0a58ca)", 
          }}
        >
          <h4 className="mb-0 fw-bold">Login Perpustakaan</h4>
        </div>

        {/* BODY */}
        <div className="card-body p-4">
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label fw-bold">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-bold"
              disabled={loading}
            >
              {loading ? (
                <span>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Loading...
                </span>
              ) : (
                "Masuk"
              )}
            </button>
          </form>
        </div>

        {/* FOOTER */}
        <div className="card-footer text-center text-muted small py-3 bg-white border-top-0">
          Sistem Informasi Perpustakaan &copy; 2026
        </div>
      </div>
    </div>
  );
}