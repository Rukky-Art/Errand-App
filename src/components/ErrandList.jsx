function ErrandList({ errands, onDeleteErrand }) {
    if (errands.length === 0) {
        return <p className="empty">No errands submitted yet.</p>;
    }

    return (
        <ul className="errand-list">
            {errands.map((errand) => (
                <li key={errand.id} className="errand-item">
                    <div className="errand-left">
                        <h3>{errand.title}</h3>
                        <p>{errand.description}</p>
                    </div>

                    <div className="errand-right">
                        <small>
                            {new Date(errand.createdAt).toLocaleString()}
                        </small>

                        <button
                            className="delete-btn"
                            onClick={() => onDeleteErrand(errand.id)}
                        >
                            Delete
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default ErrandList;
