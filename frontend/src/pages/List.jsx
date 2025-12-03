import axios from "axios";
import { useEffect, useState } from "react";

function List() {
    const [list, setList] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [pername, setPername] = useState("");
    const [perage, setPerage] = useState("");

    // Inline style objects
    const containerStyle = {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
    };

    const cardStyle = {
        border: "1px solid #e74c3c",
        borderRadius: "8px",
        margin: "8px",
        padding: "20px",
        width: "280px",
        boxShadow: "0px 3px 6px rgba(0, 0, 0, 0.15)",
        backgroundColor: "#fff",
    };

    const headingStyle = {
        textAlign: "center",
        padding: "10px",
        color: "#333",
        fontSize: "2rem",
    };

    const inputStyle = {
        height: "30px",
        width: "90%",
        margin: "6px 0",
        padding: "4px",
        border: "1px solid #ccc",
        borderRadius: "4px",
    };

    const buttonStyle = {
        height: "30px",
        width: "70px",
        backgroundColor: "#ffafba",
        border: "1px solid #f08a8c",
        borderRadius: "4px",
        cursor: "pointer",
        margin: "3px",
        color:"black",
        fontSize: "14px",
    };

    const buttonContainerStyle = {
        display: "flex",
        justifyContent: "space-between",
        marginTop: "10px",
    };

    useEffect(() => {
        async function getdata() {
            const res = await axios.get("http://localhost:4000/");
            setList(res.data);
        }
        getdata();
    }, []);

    const handleEdit = (u) => {
        setEditingId(u.id);
        setPername(u.name);
        setPerage(u.age);
    };

    const handlesave = async (id) => {
        await axios.put(`http://localhost:4000/${id}`, {
            name: pername,
            age: perage,
        });

        setList(
            list.map((u) =>
                u.id === id ? { ...u, name: pername, age: perage } : u
            )
        );
        setEditingId(null);
    };

    const deleterecord = async (id) => {
        await axios.delete(`http://localhost:4000/${id}`);
        setList(list.filter((u) => u.id !== id));
    };

    return (
        <div style={containerStyle}>
            <h1 style={headingStyle}>🤵 Uncles Information 👷‍♂️</h1>

            {list.map((u) => (
                <div key={u.id} style={cardStyle}>
                    {editingId === u.id ? (
                        <>
                            <input
                                type="text"
                                style={inputStyle}
                                placeholder="Update name"
                                value={pername}
                                onChange={(e) => setPername(e.target.value)}
                            />
                            <input
                                type="number"
                                style={inputStyle}
                                placeholder="Update age"
                                value={perage}
                                onChange={(e) => setPerage(e.target.value)}
                            />
                            <button
                                style={buttonStyle}
                                onClick={() => handlesave(u.id)}
                            >
                                Save
                            </button>
                        </>
                    ) : (
                        <>
                            <h3>{u.name}</h3>
                            <h3>{u.age}</h3>
                            <div style={buttonContainerStyle}>
                                <button
                                    style={buttonStyle}
                                    onClick={() => handleEdit(u)}
                                >
                                    Edit
                                </button>

                                <button
                                    style={buttonStyle}
                                    onClick={() => deleterecord(u.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

export default List;
