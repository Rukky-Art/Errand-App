import { useState, useEffect } from "react";
import ErrandForm from "./ErrandForm";
import ErrandList from "./ErrandList";

function Errands() {
    const [errands, setErrands] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("errands"));
        return saved || [];
    });

    useEffect(() => {
        localStorage.setItem("errands", JSON.stringify(errands));
    }, [errands]);

    const addErrand = (errand) => {
        setErrands((prev) => [...prev, errand]);
    };

    const deleteErrand = (id) => {
        setErrands((prev) => prev.filter((errand) => errand.id !== id));
    };

    const clearAllErrands = () => {
        setErrands([]);
    };

    return (
        <>
            <h1>Errand Submission</h1>

            <ErrandForm onAddErrand={addErrand} />

            {errands.length > 0 && (
                <button onClick={clearAllErrands} className="clear-btn">
                    Clear All Errands
                </button>
            )}

            <ErrandList
                errands={errands}
                onDeleteErrand={deleteErrand}
            />
        </>
    );
}

export default Errands;
