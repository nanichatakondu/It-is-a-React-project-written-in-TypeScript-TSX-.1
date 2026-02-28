import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  return (
    <div className="Login">
      <h2>Login Page</h2>
      <form>
        <input type="email" placeholder="Username" required />
        <input type="password" placeholder="Password" required />
        <br /><br />

        <Link to="/home">
          <button type="button">Login</button>
        </Link>

        <br /><br />

        <Link to="/signup">
          <button type="button">Register</button>
        </Link>
      </form>
    </div>
  );
}
