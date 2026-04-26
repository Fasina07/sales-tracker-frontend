import api from "./axios";
import type {
    BillReport,
    CategoryResponse,
    DashboardResponse,
    OrderFormData,
    OrderResponse, ProductReport,
    SalespersonResponse, SalesReport,
    SiteResponse
} from "../types";

export const getCategory = async (): Promise<CategoryResponse[]> => {
    const res = await api.get<CategoryResponse[]>("/dashboard/category");
    return res.data;
};

export const getSalespersons = async (): Promise<SalespersonResponse[]> => {
    const res = await api.get<SalespersonResponse[]>("/dashboard/salespersons");
    return res.data;
};

export const getSites = async (): Promise<SiteResponse[]> => {
    const res = await api.get<SiteResponse[]>("/dashboard/sites");
    return res.data;
};

export const createCategory = async (name: string) => {
    const res =  await api.post<CategoryResponse>("/admin/category", { name });
    return res.data
}

export const createSalesperson = async (name: string) => {
   const res = await api.post<SalespersonResponse>("/admin/salespersons", { name });
   return res.data
}

export const createSite = async (name: string) => {
    const res = await api.post<SiteResponse>("/admin/sites", { name });
    return res.data
}

export const delCategory =  async (id: number) => await api.delete(`/admin/category/${id}`);
export const delSalesperson = async (id: number) => await api.delete(`/admin/salespersons/${id}`);

export const updateCategory = async (id: number, name: string) => {
    const res = await api.put<CategoryResponse>(`/admin/category/${id}`, { name });
    return res.data;
}

export const createOrder = (data: OrderFormData) =>
    api.post("/orders", data);

export const getOrders = async () => {
    const res = await api.get<OrderResponse[]>("/orders");
    return res.data;
}

export const getDashboard = async () => {
    const res = await api.get<DashboardResponse>("/dashboard");
    return res.data;
}

export const getBillReport = async (): Promise<BillReport[]> => {
    const res = await api.get("/reports/bill");
    return res.data;
};

export const getProductReport = async (): Promise<ProductReport[]> => {
    const res = await api.get("/reports/product");
    return res.data;
};

export const getSalesReport = async (): Promise<SalesReport[]> => {
    const res = await api.get("/reports/salesperson");
    return res.data;
};