import { useNavigate } from "react-router-dom";
import LogoutButton from "../components/LogoutButton";

export default function PetugasPage() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      <h1>Dashboard Petugas</h1>
      <LogoutButton />
    </div>
  );
}