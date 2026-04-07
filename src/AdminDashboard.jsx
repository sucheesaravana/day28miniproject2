import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/login");
  };

  return (
    <div>
      <h2 style={{color:"red",
        backgroundColor:"green"
      }}>Admin Dashboard</h2>

      <button style={{color:"red"}} onClick={goBack}>Go Back</button>
      <br /><br />
      <button style={{color:"red"}} onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default AdminDashboard;