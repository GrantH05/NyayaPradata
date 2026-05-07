function UserList({ users, openUser }) {

  return (

    <div>

      <h2>All Users</h2>

      {users.map((u) => (

        <div
          key={u.id}
          className="card"
          onClick={() => openUser(u)}
          style={{ cursor: "pointer" }}
        >

          <h3>{u.name}</h3>

          <p>{u.email}</p>

          <p>{u.role}</p>

        </div>

      ))}

    </div>
  );
}

export default UserList;
