import React, {
  useEffect,
  useState,
} from "react";

import {
  uploadPDF,
  getUserDirectives,
} from "../services/api";

import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  const handleLogout = () => {
      localStorage.removeItem("user");
      navigate("/login");
    };
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [statusFilter, setStatusFilter] =
  useState("all");

  const [selectedFile, setSelectedFile] =
    useState(null);

  const [directives, setDirectives] =
    useState([]);


  // ======================
  // FETCH USER DIRECTIVES
  // ======================

  const fetchDirectives = async () => {

    try {

      const res =
        await getUserDirectives(
          user.id
        );

      setDirectives(res.data);

    } catch (err) {

      console.error(err);
    }
  };


  // ======================
  // INITIAL LOAD
  // ======================

  useEffect(() => {

    if (user?.id) {
      fetchDirectives();
    }

  }, []);


  // ======================
  // UPLOAD
  // ======================

  const handleUpload = async () => {

    if (!selectedFile) {

      alert("Attach a PDF");

      return;
    }

    const formData = new FormData();

    formData.append(
      "file",
      selectedFile
    );

    formData.append(
      "user_id",
      user.id
    );

    try {

      await uploadPDF(formData);

      alert(
        "Uploaded successfully"
      );

      setSelectedFile(null);

      fetchDirectives();

    } catch (err) {

      console.error(err);

      alert("Upload failed");
    }
  };


  // ======================
  // STATUS COLOR
  // ======================

  const getStatusColor = (
    status
  ) => {

    if (status === "approved")
      return "#22c55e";

    if (status === "rejected")
      return "#ef4444";

    return "#f59e0b";
  };


  return (

    <div
      style={{
        padding: "40px",
        background: "#0f172a",
        minHeight: "100vh",
      }}
    >

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >

        <div>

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
      color: "white",
      fontSize: "38px",
      margin: 0,
    }}
  >
    User Dashboard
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
      margin: "40px 50px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "600",
    }}
  >
    Sign Out
  </button>
</div>

          <p
            style={{
              color: "#eeeeee",
            }}
          >
            Welcome, {user?.name}
          </p>

        </div>

      </div>


      {/* UPLOAD CARD */}

      <div
        style={{
          background: "#111111",
          padding: "30px",
          borderRadius: "18px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          marginBottom: "40px",
        }}
      >

        <h2>Upload Judgment PDF</h2>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setSelectedFile(
              e.target.files[0]
            )
          }
        />

        <br />
        <br />

        <button
          type="button"
          onClick={handleUpload}
          style={{
            padding:
              "12px 24px",
            background:
              "#cccccc",
            color: "#111111",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Upload PDF
        </button>

      </div>
    <div className="filter-bar">

  <select
    value={statusFilter}
    onChange={(e) =>
      setStatusFilter(e.target.value)
    }
  >

    <option value="all">
      All Directives
    </option>

    <option value="pending">
      Pending
    </option>

    <option value="approved">
      Approved
    </option>

    <option value="rejected">
      Rejected
    </option>

  </select>

</div>

      {/* DIRECTIVES */}

      <div>

        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          Your Directives
        </h2>


        {directives.length === 0 ? (

          <div
            style={{
              background: "#111111",
              padding: "30px",
              borderRadius: "18px",
            }}
          >
            No directives found.
          </div>

        ) : (

          directives
  .filter((d) => {

    if (statusFilter === "all")
      return true;

    return d.status === statusFilter;
  })
  .map((d) => (

            <div
              key={d.id}
              style={{
                background: "#111111",
                padding: "24px",
                borderRadius: "18px",
                marginBottom: "20px",
                boxShadow:
                  "0 4px 16px rgba(0,0,0,0.06)",
              }}
            >

              <h3
                style={{
                  marginTop: 0,
                }}
              >
                {d.action}
              </h3>

              <p>
                <strong>
                  Responsible Party:
                </strong>{" "}
                {
                  d.responsible_party
                }
              </p>

              <p>
                <strong>
                  Deadline:
                </strong>{" "}
                {d.deadline}
              </p>

              <p>

                <strong>
                  Status:
                </strong>{" "}

                <span
                  style={{
                    color:
                      getStatusColor(
                        d.status
                      ),
                    fontWeight:
                      "bold",
                  }}
                >
                  {d.status}
                </span>

              </p>

            </div>
          ))

        )}

      </div>

    </div>
  );
}

export default UserDashboard;
