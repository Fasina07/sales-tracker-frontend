import dayjs, { Dayjs } from "dayjs";
import { useMemo, useState } from "react";
import { MaterialReactTable, type MRT_ColumnDef } from "material-react-table";
import { TextField, MenuItem } from "@mui/material";
import { includesCI, normalize, toEndOfDayMs, toStartOfDayMs } from "../../helpers.ts";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import type { Order } from "../../types";


type Props = {
    data: Order[];
};
type Filters = {
    startDate: Dayjs | null;
    endDate: Dayjs | null;
    siteName: string;
    salesPerson: string;
    billNo: string;
    orderId: string;
    productName: string;
};

const DEFAULT_FILTERS: Filters = {
    startDate: null,
    endDate: null,
    siteName: "",
    salesPerson: "",
    billNo: "",
    orderId: "",
    productName: "",
};

const OrdersTable = ({ data }: Props) => {
    const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
    const isResetDisabled =
        filters.startDate === null &&
        filters.endDate === null &&
        filters.siteName === "" &&
        filters.salesPerson === "" &&
        filters.billNo === "" &&
        filters.orderId === "" &&
        filters.productName === "";

    const siteOptions = useMemo(() => {
        const set = new Set<string>();
        if (!data) return [];
        for (const order of data) {
            const val = normalize(order.siteName);
            set.add(val);
        }
        return Array.from(set).sort((a, b) => a.localeCompare(b));
    }, [data]);

    const salesPersonOptions = useMemo(() => {
        const set = new Set<string>();
        if (!data) return [];
        for (const order of data) {
            const val = normalize(order.salesPerson);
            set.add(val);
        }
        return Array.from(set).sort((a, b) => a.localeCompare(b));
    }, [data]);

    const filteredData = useMemo(() => {
        const { startDate, endDate } = filters;

        const hasDateFilter = Boolean(startDate && endDate);
        const startMs = startDate ? toStartOfDayMs(startDate) : null;
        const endMs = endDate ? toEndOfDayMs(endDate) : null;


        if (!data) return []

        return data.filter((row) => {
            if (hasDateFilter) {
                const rowDateMs = dayjs(row.billDate).valueOf();
                if (!Number.isFinite(rowDateMs)) return false;
                if (startMs && rowDateMs < startMs) return false;
                if (endMs && rowDateMs > endMs) return false;
            }
            if (filters.siteName && normalize(row.siteName) !== normalize(filters.siteName)) {
                return false;
            }
            if (filters.salesPerson &&
                normalize(row.salesPerson) !== normalize(filters.salesPerson)
            ) {
                return false;
            }
            if (!includesCI(row.billNo, filters.billNo)) return false;
            if (!includesCI(String(row.orderId), filters.orderId)) return false;
            if (!includesCI(row.productName, filters.productName)) return false;

            return true;
        });
    }, [data, filters]);

    const columns = useMemo<MRT_ColumnDef<Order>[]>(
        () => [
            { accessorKey: "billDate", header: "Bill Date", size:100 },
            { accessorKey: "billNo", header: "Bill No",size:100 },
            { accessorKey: "orderId", header: "Order ID",size:100 },
            { accessorKey: "productName", header: "Product Name",size:150 },
            { accessorKey: "category", header: "Category",size:100  },
            { accessorKey: "siteName", header: "Site Name",size:150 },
            { accessorKey: "salesPerson", header: "Sales Person",size:150},
            { accessorKey: "billPrice", header: "Price",size:100  },
            { accessorKey: "imei", header: "IMEI",size:100  },
            { accessorKey: "status", header: "Status",size:100  },
        ],
        [],
    );
    const handleReset = () => {
        setFilters(DEFAULT_FILTERS);
    };

    return (
        <div className="container-fluid my-2">
            <div className="card mb-3 rounded-0">
                <div className="card-header">Filters</div>
                <div className="card-body">
                    <div className="d-flex gap-2">
                        <button
                            className="btn btn-sm btn-secondary"
                            onClick={handleReset}
                            disabled={isResetDisabled}
                        >
                            Reset
                        </button>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                label="Start Date"
                                value={filters.startDate}
                                onChange={(newValue) => {
                                    setFilters((prevValue) => {
                                        const nextStart = newValue;
                                        const nextEnd =
                                            prevValue.endDate && nextStart && newValue.isBefore(nextStart, 'day') 
                                                ? newValue
                                                : prevValue.endDate;
                                        return { ...prevValue, startDate: nextStart, endDate: nextEnd };
                                    });
                                }}
                                slotProps={{ textField: { size: "small", fullWidth: true } }}
                            />
                            <DatePicker
                                label="End Date"
                                value={filters.endDate}
                                onChange={(date) => setFilters((prevValue) => ({ ...prevValue, endDate: date }))}
                                slotProps={{ textField: { size: "small", fullWidth: true } }}
                            />
                        </LocalizationProvider>
                        <TextField
                            select
                            fullWidth
                            size="small"
                            label="Site Name"
                            value={filters.siteName}
                            onChange={(e) =>
                                setFilters((f) => ({ ...f, siteName: e.target.value }))
                            }
                        >
                            <MenuItem value="">All</MenuItem>
                            {siteOptions.map((option) => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField
                            select
                            fullWidth
                            size="small"
                            label="Sales Person"
                            value={filters.salesPerson}
                            onChange={(e) =>
                                setFilters((f) => ({ ...f, salesPerson: e.target.value }))
                            }
                        >
                            <MenuItem value="">All</MenuItem>
                            {salesPersonOptions.map((option) => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField
                            label="Bill No"
                            size="small"
                            fullWidth
                            value={filters.billNo}
                            onChange={(e) => setFilters((f) => ({ ...f, billNo: e.target.value }))}
                        />
                        <TextField
                            label="Order ID"
                            size="small"
                            fullWidth
                            value={filters.orderId}
                            onChange={(e) => setFilters((f) => ({ ...f, orderId: e.target.value }))}
                        />
                        <TextField
                            label="Product Name"
                            size="small"
                            fullWidth
                            value={filters.productName}
                            onChange={(e) =>
                                setFilters((f) => ({ ...f, productName: e.target.value }))
                            }
                        />
                    </div>
                </div>
            </div>

            <MaterialReactTable
                columns={columns}
                data={filteredData}
                enableColumnFilters={false}
                enableGlobalFilter={false}
                enableKeyboardShortcuts={false}
                enableColumnActions={false}
                enableColumnFilterModes={false}
                enableGlobalFilterModes={false}
                enableFilters={false}
                enableFullScreenToggle={false}
                enableStickyHeader={false}
                enableStickyFooter={false}
                enableDensityToggle={false}
                enableHiding={false}
                initialState={{
                    density: "compact",
                    pagination: {
                        pageIndex: 0,
                        pageSize: 10,
                    },
                }}
            />
        </div>
    );
};

export default OrdersTable;
