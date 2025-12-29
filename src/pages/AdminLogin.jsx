import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AdminAuthContext } from "../context/AdminAuthContext";

function AdminLogin() {
  const { login } = useContext(AdminAuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login();
    navigate("/admin/dashboard");
  };

  return (
    <div className="login-page">
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin} className="login-form">
        <input type="text" placeholder="Username" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default AdminLogin;
