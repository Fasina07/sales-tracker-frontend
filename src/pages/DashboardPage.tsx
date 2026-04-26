import SummaryCards from "../features/dashboard/SummaryCards.tsx";
import OrdersTable from "../features/dashboard/OrdersTable.tsx";
import { useEffect, useState } from "react";
import type { DashboardSummary, Order } from "../types";
import { getDashboard } from "../api/service.ts";
import { toast } from "react-toastify";


const DashboardPage = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [summary, setSummary] = useState<DashboardSummary>({
        totalTopUps:0,
        totalReturns: 0,
        totalOrders: 0,
        totalSalesAmount: 0
    });

    useEffect(() => {
        const loadData = async () => {
            try {
                const dashboardData = await getDashboard();

                setSummary({
                    totalSalesAmount: dashboardData.totalSalesAmount,
                    totalOrders: dashboardData.totalOrders,
                    totalReturns: dashboardData.totalReturns,
                    totalTopUps: dashboardData.totalTopUps
                })
                const mappedOrders: Order[] = dashboardData.orders.map(o => ({
                    id: o.id,
                    billDate: o.billDate,
                    billNo: o.billNo,
                    billPrice: o.billPrice,
                    orderId: o.orderId,
                    imei: o.imei,
                    productName: o.productName,
                    category: o.category,
                    salesPerson: o.salesperson,
                    siteName: o.siteName,
                    status: o.status
                }));

                setOrders(mappedOrders);
            } catch (error) {
                toast("Failed to load orders data", { type: "error"});
                console.error("Failed to load orders:", error);
            }
        };

        loadData();
    }, []);

    return (
        <div className="my-4">
            <SummaryCards data={summary} />
            <OrdersTable data={orders as Order[]} />
        </div>
    );
};

export default DashboardPage;