import { useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

interface Category {
    id: number;
    name: string;
}

interface Props {
    data: Category[];
    onDelete: (id: number) => void;
    onEdit: (id: number, newName: string) => void;
}

export default function CategoryList({ data, onDelete, onEdit }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState("");

    const startEdit = (cat: Category) => {
        setEditingId(cat.id);
        setEditValue(cat.name);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditValue("");
    };

    const saveEdit = (id: number) => {
        if (!editValue.trim()) return;
        onEdit(id, editValue);
        cancelEdit();
    };
    return (
        <ul className="list-group rounded-0 p-3 border-top-0 scroll-container">
            {data.map((cat) => (
                <li
                    key={cat.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                >
                    {/* LEFT SIDE */}
                    {editingId === cat.id ? (
                        <input
                            className="form-control me-2"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                        />
                    ) : (
                        <span>{cat.name}</span>
                    )}

                    {/* RIGHT SIDE */}
                    <div>
                        {editingId === cat.id ? (
                            <div className="d-flex">
                                <button
                                    className="btn btn-sm btn-success me-2 d-flex align-items-center"
                                    onClick={() => saveEdit(cat.id)}
                                >
                                    <SaveIcon />
                                    <span className="ms-1">Save</span>

                                </button>
                                <button className="btn btn-sm btn-secondary d-flex align-items-center" onClick={cancelEdit}>
                                    <CancelIcon />
                                    <span className="ms-1">Cancel</span>
                                </button>
                            </div>
                        ) : (
                            <>
                                <button
                                    className="btn btn-sm btn-warning me-2"
                                    onClick={() => startEdit(cat)}
                                >
                                    <EditIcon />
                                    <span className="ms-1">Edit</span>
                                </button>
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => onDelete(cat.id)}
                                >
                                    <DeleteIcon />
                                    <span className="ms-1">Delete</span>
                                </button>
                            </>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}
