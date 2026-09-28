import { useContext, useState } from "react";
import { UserContext } from "../App";

function Login() {
  const { setUser } = useContext(UserContext);
  const [userName, setUsername] = useState("");
  const [passWord, setPass] = useState("");

  return (
    <>
      <h3>Login Page</h3>
      <hr />
      <label htmlFor="">Username : </label>
      <input
        type="text"
        placeholder="Enter Username...."
        onChange={(e) => {
          setUsername(e.target.value);
        }}
      />
      <hr />
      <label htmlFor="">Password : </label>
      <input
        type="password"
        placeholder="Enter Password....."
        onChange={(e) => {
          setPass(e.target.value);
        }}
      />
      <hr />
      <button
        onClick={() => {
          if (userName == "SadikMathakiya" && passWord == "1538") {
            setUser(userName);
          } else {
            alert("!!!Username or Password Is Invalid !!!!");
          }
        }}
      >
        Login
      </button>
    </>
  );
}

export default Login;
