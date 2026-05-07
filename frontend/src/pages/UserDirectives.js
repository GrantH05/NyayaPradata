function UserDirectives({ directives }) {
    return (
        <div>
            {directives.map((d) => (
                <div className="directive-card" key={d.id}>
                    <h3>{d.action}</h3>
                    <p>Status: {d.status}</p>
                </div>
            ))}
        </div>
    );
}
export default UserDirectives;
