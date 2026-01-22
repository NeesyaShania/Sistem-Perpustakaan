import { useNavigate } from "react-router-dom";
import LogoutButton from "../components/LogoutButton";

export default function AdminPage() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      <h1>Dashboard Admin</h1>
      <LogoutButton />
    </div>
  );
}