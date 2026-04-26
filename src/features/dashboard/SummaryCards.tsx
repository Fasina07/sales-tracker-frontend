import AddIcon from '@mui/icons-material/Add';
import SummaryCard from "./SummaryCard.tsx";
import type { DashboardSummary } from "../../types";

type Props = {
    data: DashboardSummary
}

const SummaryCards = ({ data }: Props) => {
    return (
        <>
            <div className="container-fluid">
                <div className="h4">Summary</div>
                <div className="row">
                    <SummaryCard icon={<AddIcon fontSize="large" />} title="Total Order" bg="warning" value={data.totalOrders} />
                    <SummaryCard icon={<AddIcon fontSize="large" />} title="Total Sales Amount" bg="success" value={data.totalSalesAmount} />
                    <SummaryCard icon={<AddIcon fontSize="large" />} title="Total Returns" bg="primary" value={data.totalReturns} />
                    <SummaryCard icon={<AddIcon fontSize="large" />} title="Total Top-ups" bg="secondary" value={data.totalTopUps} />
                </div>
            </div>
        </>
    );
};

export default SummaryCards;