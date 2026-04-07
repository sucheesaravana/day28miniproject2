import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Fake login success
    localStorage.setItem("auth", "true");

    navigate("/admin");
  };

  return (
    <div>
      <h2 style={{color: "red"}}>Login Page</h2>

      <form  onSubmit={handleSubmit}>
        <input  type="text" style={{color:"red"}} placeholder="Username" required />
        <br /><br />
        <input type="password" style={{color:"red"}} placeholder="Password" required />
        <br /><br />
        <button style={{color:"red"}} type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginPage;