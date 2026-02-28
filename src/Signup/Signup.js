import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/login");   // after signup go to login page
  };

  return (
    <div className="Signup">
      <form onSubmit={handleSignup}>
        <h2>Signup</h2>

        <input type="text" placeholder="Username" required />
        <br></br>
        <input type="password" placeholder="Password" required />
        <br></br>

        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default Signup;
