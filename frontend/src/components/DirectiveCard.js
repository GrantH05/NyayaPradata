function DirectiveCard({ directive, onApprove, onReject }) {
    return (
        <div className="directive-card">
            <h3>{directive.action}</h3>
            <p>
            <strong>Deadline:</strong> {directive.deadline}
            </p>
            <p>
                <strong>Status:</strong> {directive.status}
            </p>
            {onApprove && (
                <button onClick={() => onApprove(directive.id)}>
                    Approve
                </button>
            )}
            {onReject && (
                <button onClick={() => onReject(directive.id)}>
                    Reject
                </button>
            )}
        </div>
    );
}
export default DirectiveCard;
