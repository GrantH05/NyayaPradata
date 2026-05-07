function DirectiveTable({
  directives,
  approve,
  reject,
}) {

  return (

    <table className="directive-table">

      <thead>
      <tr>
        <th>User</th>
        <th>Action</th>
        <th>Responsible Party</th>
        <th>Deadline</th>
        <th>Status</th>
        <th>Approve</th>
        <th>Reject</th>
      </tr>
    </thead>

      <tbody>

        {directives.map((d) => (

          <tr key={d.id}>

              <td>{d.userName}</td>

              <td>{d.action}</td>

              <td>{d.responsible_party}</td>

              <td>{d.deadline}</td>

              <td>{d.status}</td>

              <td>
                <button onClick={() => approve(d.id)}>
                  Approve
                </button>
              </td>

              <td>
                <button onClick={() => reject(d.id)}>
                  Reject
                </button>
              </td>

            </tr>

        ))}

      </tbody>

    </table>
  );
}

export default DirectiveTable;
