export type SalespersonResponse = {
    id: number;
    name: string;
}

export type CategoryResponse = {
    id: number;
    name: string;
}

export type SiteResponse = {
    id: number;
    name: string;
}

export type OrderFormData = {
    billDate?: string;
    billNo?: string;
    billPrice?: number;
    imei?: string;

    // Section B (MANDATORY)
    orderDate: string;
    orderId: string;
    category: string;
    productName: string;
    quantity: number;
    freeGift?: string;

    siteName: number;
    salesperson: number;

    // Status
    status: OrderStatus

    // Return
    isReturn?: boolean;
    returnDate?: string;
    returnNo?: string;
    returnReason?: string;

    // Top-up
    isTopUp?: boolean;
    topUpValue?: number;
    topUpDate?: string;
    topUpAccount?: string;
};

export type OrderResponse = {
    // SECTION A (Optional)
    id: number;
    billDate?: string;
    billNo?: string;
    billPrice?: number;
    imei?: string;

    // SECTION B (MANDATORY)
    orderDate: string;
    orderId: string;
    category: string;
    productName: string;
    quantity: number;

    freeGift?: string;

    // SECTION C & D
    siteName: string;
    salesperson: string;

    // STATUS
    status: OrderStatus;

    // RETURN
    isReturn?: boolean;
    returnDate?: string;
    returnNo?: string;
    returnReason?: string;

    // TOP-UP
    isTopUp?: boolean;
    topUpValue?: number;
    topUpDate?: string;
    topUpAccount?: string;
};

export interface Order {
    id: number;
    billDate?: string;
    billNo?: string;
    orderId: string;
    billPrice?: number;
    productName: string;
    category: string;
    siteName: string;
    salesPerson: string;

    imei?: string;
    status: OrderStatus;
}

export type OrderStatus = "Normal" | "Returned" | "Top_up";

export type DashboardResponse = {
    totalOrders:number;
    totalSalesAmount: number;
    totalReturns: number;
    totalTopUps: number;
    orders: OrderResponse[];
}

export type DashboardSummary = {
    totalOrders:number;
    totalSalesAmount: number;
    totalReturns: number;
    totalTopUps: number;
}

export interface BillReport {
    billNo: string;
    totalOrders: number;
    totalValue: number;
}

export interface ProductReport {
    productName: string;
    quantity: number;
    totalValue: number;
}

export interface SalesReport {
    salesperson: string;
    totalOrders: number;
    totalValue: number;
}
