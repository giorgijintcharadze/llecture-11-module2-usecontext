import { useContext, useState } from "react";
import { AuthContext } from "./context/AuthContext";

const AuthPage = () => {
  const { user, login, logout } = useContext(AuthContext);

  const [username, setusername] = useState("");

  return (
    <div>
      {user ? (
        <>
          <h2>welcome {user}</h2>
          <button onClick={login}>Log Out</button>
        </>
      ) : (
        <>
          <h2>login</h2>
          <input
            type="text"
            placeholder="log in with username "
            value={username}
            onChange={(event) => setusername(event.target.value)}
          />
          <button onClick={() => login(username)}>log in</button>
        </>
      )}
    </div>
  );
};

export default AuthPage;
