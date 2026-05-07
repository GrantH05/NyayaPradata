function UserCard({ user }) {
    return (
        <div className="card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.role}</p>
        </div>
    );
}
export default UserCard;
