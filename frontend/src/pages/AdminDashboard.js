import { useEffect, useState } from "react";
import {
  getUsers,
  getAllDirectives,
  getUserDirectives,
  updateDirective,
  createUser
} from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("users");
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [directives, setDirectives] = useState([]);
  
  const [selectedUser, setSelectedUser] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const [createData, setCreateData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const handleLogout = () => {
  localStorage.removeItem("user");
  navigate("/login");
};
  useEffect(() => {
    fetchUsers();
    fetchDirectives();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchDirectives = async () => {
    try {
      const res = await getAllDirectives();
      setDirectives(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUserClick = async (userId) => {
    setActiveTab("directives");

    try {
      const res = await getUserDirectives(userId);
      setDirectives(res.data || []);
      setSelectedUser(userId);
    } catch (err) {
      console.log(err);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateDirective(id, status);
      fetchDirectives();
    } catch (err) {
      console.log(err);
    }
  };

  const handleCreateUser = async () => {
    try {
      await createUser(createData);

      alert("User created successfully");

      setCreateData({
        name: "",
        email: "",
        password: "",
        role: "user",
      });

      fetchUsers();
    } catch (err) {
      console.log(err);
      alert("Error creating user");
    }
  };

  const filteredDirectives = directives.filter((d) => {
  const userMatch =
    selectedUser === "all" ||
    d.userName === selectedUser;

  const statusMatch =
    selectedStatus === "all" ||
    d.status === selectedStatus;

  return userMatch && statusMatch;
});

  const navButtonStyle = (tab) => ({
    padding: "12px 22px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.2s",
    backgroundColor:
      activeTab === tab ? "#1e3a8a" : "#ffffff",
    color:
      activeTab === tab ? "#ffffff" : "#1e293b",
    boxShadow:
      activeTab === tab
        ? "0 4px 12px rgba(0,0,0,0.2)"
        : "0 2px 8px rgba(0,0,0,0.08)",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        padding: "30px",
      }}
    >
    <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: "40px",
  }}
>
      <h1
        style={{
          fontSize: "38px",
          color: "#ffffff",
          marginBottom: "25px",
        }}
      >
        Admin Dashboard
      </h1>
<button
    onClick={handleLogout}
    style={{
      position: "absolute",
      top: 0,
      right: 0,
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "12px 20px",
      margin: "60px 50px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "600",
    }}
  >
    Sign Out
  </button>
</div>
      {/* NAVBAR */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        <button
          style={navButtonStyle("users")}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>

        <button
          style={navButtonStyle("directives")}
          onClick={() => {
            setActiveTab("directives");
            fetchDirectives();
          }}
        >
          Directives
        </button>

        <button
          style={navButtonStyle("create")}
          onClick={() => setActiveTab("create")}
        >
          Create User
        </button>
      </div>

      {/* USERS TAB */}
      {activeTab === "users" && (
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "25px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ color: "#0f172a" }}>All Users</h2>

          <div
            style={{
              marginTop: "20px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {users.map((u) => (
              <div
                key={u.id}
                onClick={() => handleUserClick(u.id)}
                style={{
                  background: "#444444",
                  padding: "20px",
                  borderRadius: "14px",
                  cursor: "pointer",
                  border: "1px solid #cbd5e1",
                  transition: "0.2s",
                }}
              >
                <h3 style={{ color: "#ffffff" }}>
                  {u.name}
                </h3>
                <p style={{ color: "#ffffff" }}>
                  Email: {u.email}
                </p>
                <p style={{ color: "#ffffff" }}>
                  Role: {u.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DIRECTIVES TAB */}
      {activeTab === "directives" && (
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "25px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ color: "#0f172a" }}>
            All Directives
          </h2>

          {/* FILTERS */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "20px",
              marginBottom: "25px",
              flexWrap: "wrap",
            }}
          >
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              style={{
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                minWidth: "220px",
              }}
            >
              <option value="all">All Users</option>

              {users
  .filter((u) => u.role === "user")
  .map((u) => (
                <option key={u.id} value={u.name}>
  {u.name}
</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(e.target.value)
              }
              style={{
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                minWidth: "220px",
              }}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* TABLE */}
          <div
            style={{
              overflowX: "auto",
            }}
          >
            <table
              style={{
                background: "#444444",
                width: "100%",
                borderCollapse: "colla11pse",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#1e293b",
                    color: "white",
                  }}
                >
                  <th style={{ padding: "14px" }}>User</th>
                  <th style={{ padding: "14px" }}>Action</th>
                  <th style={{ padding: "14px" }}>
                    Responsible Party
                  </th>
                  <th style={{ padding: "14px" }}>Deadline</th>
                  <th style={{ padding: "14px" }}>Status</th>
                  <th style={{ padding: "14px" }}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDirectives.map((d) => (
                  <tr
                    key={d.id}
                    style={{
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    <td style={{ padding: "14px" }}>
                      {d.userName || "Unknown"}
                    </td>

                    <td style={{ padding: "14px" }}>
                      {d.action}
                    </td>

                    <td style={{ padding: "14px" }}>
                      {d.responsible_party}
                    </td>

                    <td style={{ padding: "14px" }}>
                      {d.deadline}
                    </td>

                    <td style={{ padding: "14px" }}>
                      <span
                        style={{
                          padding: "6px 12px",
                          borderRadius: "999px",
                          background:
                            d.status === "approved"
                              ? "#dcfce7"
                              : d.status === "rejected"
                              ? "#fee2e2"
                              : "#fef3c7",
                          color:
                            d.status === "approved"
                              ? "#166534"
                              : d.status === "rejected"
                              ? "#991b1b"
                              : "#92400e",
                          fontWeight: "600",
                        }}
                      >
                        {d.status}
                      </span>
                    </td>

                    <td style={{ padding: "14px" }}>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                        }}
                      >
                        <button
                          onClick={() =>
                            handleStatusUpdate(
                              d.id,
                              "approved"
                            )
                          }
                          style={{
                            background: "#16a34a",
                            color: "white",
                            border: "none",
                            padding: "10px 14px",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            handleStatusUpdate(
                              d.id,
                              "rejected"
                            )
                          }
                          style={{
                            background: "#dc2626",
                            color: "white",
                            border: "none",
                            padding: "10px 14px",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE USER TAB */}
      {activeTab === "create" && (
 <div
    style={{
      alignItems: "center",
      display: "flex",
      justifyContent: "center",
      width: "100%",
    }}
  >
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "30px",
            flexShrink: 0,
            width: "400px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ color: "#0f172a" }}>
            Create User
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              marginTop: "20px",
            }}
          >
            <input
              placeholder="Username"
              value={createData.name}
              onChange={(e) =>
                setCreateData({
                  ...createData,
                  name: e.target.value,
                })
              }
              style={{
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
              }}
            />

            <input
              placeholder="Email ID"
              value={createData.email}
              onChange={(e) =>
                setCreateData({
                  ...createData,
                  email: e.target.value,
                })
              }
              style={{
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
              }}
            />

            <input
              type="password"
              placeholder="Password"
              value={createData.password}
              onChange={(e) =>
                setCreateData({
                  ...createData,
                  password: e.target.value,
                })
              }
              style={{
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
              }}
            />

            <select
              value={createData.role}
              onChange={(e) =>
                setCreateData({
                  ...createData,
                  role: e.target.value,
                })
              }
              style={{
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
              }}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button
              onClick={handleCreateUser}
              style={{
                background: "#1e3a8a",
                color: "white",
                padding: "14px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Create User
            </button>
          </div>
        </div>
        </div>
      )}
    </div>
  );
}
