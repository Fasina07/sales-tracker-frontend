import type { SiteResponse } from "../../types";

interface Props {
    data: SiteResponse[];
}

export default function SiteList({ data }: Props) {
    return (
        <ul className="list-group rounded-0 p-3 border-top-0 scroll-container">
            {data.map((sp) => (
                <li
                    key={sp.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                >
                    {sp.name}
                </li>
            ))}
        </ul>
    );
}
