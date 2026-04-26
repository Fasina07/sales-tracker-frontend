import React from "react";

type Props = {
    readonly title: string
    readonly value: number
    readonly bg: string
    readonly icon: React.ReactNode
}

const SummaryCard = ({ icon, bg, value, title }: Props) => {
    return (
        <div className="col-md-3">
            <div className={`card rounded-0 text-white bg-${bg} shadow`}>
                <div className="card-body">
                    <div className="d-flex align-items-start justify-content-between">
                        <div>
                            <h6 className="mb-3">{title}</h6>
                            <h1 className="mb-3">{value}</h1>
                        </div>
                        <div className="ms-2">
                            {icon}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SummaryCard;