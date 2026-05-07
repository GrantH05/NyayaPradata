import { useState } from "react";
import { createUser } from "../services/api";

function CreateUser() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [role, setRole] = useState("user");

  const submit = async () => {

    await createUser({
      name,
      email,
      password,
      role,
    });

    alert("User Created");
  };

  return (

    <div className="card">

      <h2>Create User</h2>

      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <select onChange={(e) => setRole(e.target.value)}>

        <option value="user">
          User
        </option>

        <option value="admin">
          Admin
        </option>

      </select>

      <button onClick={submit}>
        Create
      </button>

    </div>
  );
}

export default CreateUser;
