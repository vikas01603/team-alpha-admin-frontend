import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AdminAuthContext } from "../../context/AdminAuthContext";

function Topbar() {
  const { logout } = useContext(AdminAuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <header className="topbar">
      <h3>Admin Panel</h3>
      <button onClick={handleLogout}>Logout</button>
    </header>
  );
}

export default Topbar;
