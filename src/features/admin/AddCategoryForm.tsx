interface Props {
    value: string;
    setValue: (val: string) => void;
    onAdd: () => void;
}

export default function AddCategoryForm({ value, setValue, onAdd }: Props) {
    return (
        <div className="d-flex p-3">
            <input
                className="form-control me-2"
                placeholder="Enter category..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
            <button className="btn btn-primary rounded-0" onClick={onAdd}>
                Add
            </button>
        </div>
    );
}