import { useState } from "react";

function Login({ setUser }) {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Librarian credentials
    if (
      role === "Librarian" &&
      username === "SadikMathakiya" &&
      password === "0707"
    ) {
      setUser({
        role: "Librarian",
        username: username,
      });
    }

    // User credentials
    else if (
      role === "User" &&
      username === "Radhe" &&
      password === "4545"
    ) {
      setUser({
        role: "User",
        username: username,
      });
    }

    else {
      alert("Wrong username or password");
    }
  };

  return (
    <div>
      <h1>Library Management System</h1>

      {/* FIRST STEP */}
      <select className="select"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option className="select" value="">Select Role</option>
        <option className="select" value="Librarian">Librarian</option>
        <option className="select" value="User">User</option>
      </select>

      {/* LOGIN FORM */}
      {role !== "" && (
        <form onSubmit={handleLogin}>

          <h2>{role} Login</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <br /><br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <br /><br />

          <button className="login" type="submit">
            Login
          </button>

        </form>
      )}
    </div>
  );
}

export default Login;