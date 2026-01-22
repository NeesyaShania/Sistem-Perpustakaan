import { useState, useEffect } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);

  // STATE UNTUK ROLE USER (Agar judul & menu dinamis)
  const [userRole, setUserRole] = useState("");

  // === LOGIC INITIALIZATION ===
  useEffect(() => {
    // 1. Ambil Role dari Local Storage
    const role = localStorage.getItem("role");
    setUserRole(role);

    // 2. Logic Otomatis Buka/Tutup Sidebar
    if (location.pathname === "/dashboard") {
      setIsOpen(true);
    }
  }, [location.pathname]);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.clear(); // Hapus semua data (token & role)
    navigate("/login");
  };

  // === STYLES ===
  const sidebarStyle = {
    width: isOpen ? "260px" : "0px",
    minWidth: isOpen ? "260px" : "0px",
    height: "100vh",
    position: "fixed",
    top: 0,
    left: 0,
    backgroundColor: "#212529",
    color: "white",
    overflowX: "hidden",
    transition: "width 0.3s ease",
    zIndex: 1050,
    whiteSpace: "nowrap",
  };

  const contentStyle = {
    marginLeft: isOpen ? "260px" : "0px",
    transition: "margin-left 0.3s ease",
    minHeight: "100vh",
    backgroundColor: "#f8f9fa",
    width: "auto", 
  };

  // Logic Active Link
  const isActive = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard"
        ? "bg-primary text-white shadow-sm rounded" 
        : "text-white opacity-75 hover-opacity-100";
    }
    return location.pathname.startsWith(path) 
      ? "bg-primary text-white shadow-sm rounded" 
      : "text-white opacity-75 hover-opacity-100";
  };

  return (
    <div>
      {/* 1. SIDEBAR WRAPPER */}
      {/* Tambahkan 'd-print-none' agar sidebar hilang saat nge-print laporan */}
      <div style={sidebarStyle} className="d-flex flex-column d-print-none">
        <div className="d-flex flex-column h-100 p-3">
          
          <div className="d-flex align-items-center mb-4 px-2">
            <span className="fs-4 me-2">📚</span>
            {/* JUDUL DINAMIS SESUAI ROLE */}
            <h5 className="m-0 fw-bold text-capitalize">
              {userRole === "admin" ? "Admin Perpus" : "Petugas Perpus"}
            </h5>
          </div>

          <ul className="nav flex-column flex-grow-1 gap-2">
            
            <li className="nav-item">
              <Link className={`nav-link px-3 py-2 d-flex align-items-center ${isActive("/dashboard")}`} to="/dashboard">
                <span className="me-3">📊</span> Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link px-3 py-2 d-flex align-items-center ${isActive("/dashboard/buku")}`} to="/dashboard/buku">
                <span className="me-3">📖</span> Manajemen Buku
              </Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link px-3 py-2 d-flex align-items-center ${isActive("/dashboard/kategori")}`} to="/dashboard/kategori">
                <span className="me-3">🏷️</span> Kategori Buku
              </Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link px-3 py-2 d-flex align-items-center ${isActive("/dashboard/kelanggota")}`} to="/dashboard/kelanggota">
                <span className="me-3">👥</span> Kelola Anggota
              </Link>
            </li>

            <li className="nav-item">
              <Link className={`nav-link px-3 py-2 d-flex align-items-center ${isActive("/dashboard/peminjaman")}`} to="/dashboard/peminjaman">
                <span className="me-3">🔄</span> Peminjaman
              </Link>
            </li>

            {/* Menu Laporan */}
            <li className="nav-item">
              <Link className={`nav-link px-3 py-2 d-flex align-items-center ${isActive("/dashboard/laporan")}`} to="/dashboard/laporan">
                <span className="me-3">📄</span> Laporan
              </Link>
            </li>

            {/* Menu Khusus Admin: Kelola Petugas */}
            {/* HANYA MUNCUL JIKA ROLE === ADMIN */}
            {userRole === "admin" && (
              <li className="nav-item mt-3 pt-3 border-top border-secondary">
                <small className="text-muted ms-3 mb-2 d-block text-uppercase" style={{fontSize: '0.7rem'}}>Admin Area</small>
                <Link className={`nav-link px-3 py-2 d-flex align-items-center ${isActive("/dashboard/kelpetugas")}`} to="/dashboard/kelpetugas">
                  <span className="me-3">👮‍♂️</span> Kelola Petugas
                </Link>
              </li>
            )}

          </ul>

          <div className="mt-auto pt-3 border-top border-secondary">
            <button 
              className="btn btn-danger w-100 d-flex align-items-center justify-content-center gap-2" 
              onClick={handleLogout}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT WRAPPER */}
      <div style={contentStyle}>
        {/* Navbar juga diberi 'd-print-none' agar hilang saat print */}
        <nav className="navbar navbar-light bg-white shadow-sm px-4 py-3 sticky-top d-print-none">
          <div className="d-flex align-items-center gap-3">
            {!isOpen && (
              <button 
                className="btn btn-light border shadow-sm d-flex align-items-center justify-content-center" 
                onClick={toggleSidebar}
                style={{ width: "40px", height: "40px" }}
              >
                <span className="h5 m-0">☰</span>
              </button>
            )}
            {isOpen && (
              <button 
                className="btn btn-light border-0 d-flex align-items-center justify-content-center" 
                onClick={toggleSidebar}
              >
                <span className="h5 m-0">◀</span>
              </button>
            )}
            <div>
              <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Selamat Datang,</small>
              <h5 className="m-0 fw-bold text-dark">Sistem Perpustakaan</h5>
            </div>
          </div>
        </nav>

        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}