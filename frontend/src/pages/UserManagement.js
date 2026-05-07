import { useState } from "react";
import { createUser } from "../services/api";
function UserManagement() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("user");
    const handleCreate = async () => {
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
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <select onChange={(e) => setRole(e.target.value)}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>
            <button onClick={handleCreate}>
                Create User
            </button>
        </div>
    );
}
export default UserManagement;
