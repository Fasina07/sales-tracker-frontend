import DeleteIcon from '@mui/icons-material/Delete';

interface Salesperson {
    id: number;
    name: string;
}

interface Props {
    data: Salesperson[];
    onDelete: (id: number) => void;
    
}

export default function SalespersonList({ data, onDelete }: Props) {
    return (
        <ul className="list-group rounded-0 p-3 border-top-0 scroll-container">
            {data.map((sp) => (
                <li
                    key={sp.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                >
                    {sp.name}
                    <button className="btn btn-sm btn-danger" onClick={() => onDelete(sp.id)}>
                        <DeleteIcon />
                        <span className="ms-1">Delete</span>
                    </button>
                </li>
            ))}
        </ul>
    );
}
