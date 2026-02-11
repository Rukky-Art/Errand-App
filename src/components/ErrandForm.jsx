import { useState } from "react";

function ErrandForm({ onAddErrand }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !description) return;

        onAddErrand({
            id: Date.now(),
            title,
            description,
            createdAt: Date.now(),
        });

        setTitle("");
        setDescription("");
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <input
                type="text"
                placeholder="Errand title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">Add Errand</button>
        </form>
    );
}

export default ErrandForm;
