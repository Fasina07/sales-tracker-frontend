import { useEffect, useState } from "react";
import { getBillReport, getOrders, getProductReport, getSalesReport } from "../api/service.ts";
import { toast } from "react-toastify";
import type { BillReport, OrderResponse, ProductReport, SalesReport } from "../types";


export default function ReportsPage() {
    const [activeTab, setActiveTab] = useState<"bill" | "product" | "sales">("bill");

    const [billReport, setBillReport] = useState<BillReport[]>([]);
    const [productReport, setProductReport] = useState<ProductReport[]>([]);
    const [salesReport, setSalesReport] = useState<SalesReport[]>([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);

                if (activeTab === "bill") {
                    const data = await getBillReport();
                    setBillReport(data);
                }

                if (activeTab === "product") {
                    const data = await getProductReport();
                    setProductReport(data);
                }

                if (activeTab === "sales") {
                    const data = await getSalesReport();
                    setSalesReport(data);
                }

            } catch (err: any) {
                const msg =
                    err?.response?.data?.message || "Failed to load report";
                toast(msg, { type: "error" });
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [activeTab]);

    return (
        <div className="container-fluid my-4">

            <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                    <button
                        className={`nav-link ${activeTab === "bill" ? "active" : ""}`}
                        onClick={() => setActiveTab("bill")}
                    >
                        Bill Report
                    </button>
                </li>
                <li className="nav-item">
                    <button
                        className={`nav-link ${activeTab === "product" ? "active" : ""}`}
                        onClick={() => setActiveTab("product")}
                    >
                        Product Report
                    </button>
                </li>
                <li className="nav-item">
                    <button
                        className={`nav-link ${activeTab === "sales" ? "active" : ""}`}
                        onClick={() => setActiveTab("sales")}
                    >
                        Salesperson Report
                    </button>
                </li>
            </ul>

            {/* REPORT CONTENT */}

            {activeTab === "bill" && (
                <div className="card p-3 shadow-sm rounded-0">
                    <h5>Bill Number Report</h5>
                    <table className="table table-bordered mt-3">
                        <thead>
                        <tr>
                            <th>Bill No</th>
                            <th>Total Orders</th>
                            <th>Total Value</th>
                        </tr>
                        </thead>
                        <tbody>
                        {billReport.map((row: any) => (
                            <tr key={row.billNo}>
                                <td>{row.billNo}</td>
                                <td>{row.totalOrders}</td>
                                <td>₹ {row.totalValue}</td>
                            </tr>
                        ))}
                        </tbody>
                        {billReport.length < 1 && (
                            <div className="w-100 p-4">
                                <h4 className="text-info">No Data available</h4>
                            </div>
                        )}

                    </table>
                </div>
            )}

            {activeTab === "product" && (
                <div className="card p-3 shadow-sm rounded-0">
                    <h5>Product Report</h5>
                    <table className="table table-striped mt-3">
                        <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity Sold</th>
                            <th>Total Value</th>
                        </tr>
                        </thead>
                        <tbody>
                        {productReport.map((row: any) => (
                            <tr key={row.productName}>
                                <td>{row.productName}</td>
                                <td>{row.quantity}</td>
                                <td>₹ {row.totalValue}</td>
                            </tr>
                        ))}
                        </tbody>
                        {productReport.length < 1 && (
                            <div className="w-100 p-4">
                                <h4 className="text-info">No Data available</h4>
                            </div>
                        )}
                    </table>
                </div>
            )}

            {/* 👤 Salesperson Report */}
            {activeTab === "sales" && (
                <div className="card p-3 shadow-sm rounded-0">
                    <h5>Salesperson Report</h5>
                    <table className="table table-hover mt-3">
                        <thead>
                        <tr>
                            <th>Salesperson</th>
                            <th>Total Orders</th>
                            <th>Total Sales</th>
                        </tr>
                        </thead>
                        <tbody>
                        {salesReport.map((row: any) => (
                            <tr key={row.salesperson}>
                                <td>{row.salesperson}</td>
                                <td>{row.totalOrders}</td>
                                <td>₹ {row.totalValue}</td>
                            </tr>
                        ))}
                        </tbody>
                        {salesReport.length < 1 && (
                            <div className="w-100 p-4">
                                <h4 className="text-info">No Data available</h4>
                            </div>
                        )}
                    </table>
                </div>
            )}

        </div>
    );
}