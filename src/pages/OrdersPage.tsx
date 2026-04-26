import { useForm, useWatch } from "react-hook-form";
import { useEffect, useState } from "react";
import { createOrder, getSalespersons, getSites } from "../api/service.ts";
import type { OrderFormData, SalespersonResponse, SiteResponse } from "../types";
import { toast } from 'react-toastify';

export default function OrderForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
        control
    } = useForm<OrderFormData>();

    const billNo = useWatch({ control, name: "billNo" });
    const isReturn = useWatch({ control, name: "isReturn" });
    const isTopUp = useWatch({ control, name: "isTopUp" });

    const [salespersons, setSalespersons] = useState<SalespersonResponse[]>([]);
    const [sites, setSites] = useState<SiteResponse[]>([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [salesPersonData, sitesData] = await Promise.all([
                    getSalespersons(),
                    getSites()
                ]);
                setSalespersons(salesPersonData);
                setSites(sitesData);
                toast("Form values has been loaded successfully", { type: "info"});
            } catch (err) {
                console.error("Failed to load dropdown data", err);
                toast("Failed to load dropdown data", { type: "error"});
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);


    const onSubmit = async (data: OrderFormData) => {
        try {
            await createOrder(data);
            toast("Order saved successfully", { type: "success"});
            reset()
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (_) {
            toast("Error saving order", { type: "error"});
        }
    };

    return (
        <div className="container-fluid my-4">
            <div className="card p-4 shadow-sm rounded-0">
                <div className="card-header mb-4">
                    <h4>Order Entry Form</h4>
                </div>

                {/* SECTION A */}
                <h5>Billing Info</h5>
                <div className="row mb-3">
                    <div className="col-md-3">
                        <label htmlFor="billDate" className="input-label">
                            Bill Date
                        </label>
                        <input id="billDate" type="date" {...register("billDate")} className="form-control" />
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="billNo" className="input-label">
                            Bill No
                        </label>
                        <input id="billNo" {...register("billNo")} className="form-control" />
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="billPrice" className="input-label">
                            Bill Price
                        </label>
                        <input id="billPrice" type="number"{...register("billPrice")} className="form-control" />
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="imei" className="input-label">
                            IMEI
                        </label>
                        <input
                            id="imei"
                            className={`form-control ${errors.imei ? "is-invalid" : ""}`}
                            {...register("imei", {
                                validate: (value) => {
                                    if (billNo && !value) {
                                        return "IMEI is required when Bill No is entered";
                                    }
                                    return true;
                                }
                            })}
                        />
                        <div className="invalid-feedback">{errors.imei?.message as string}</div>
                    </div>
                </div>

                {/* SECTION B */}
                <h5>Order Details *</h5>
                <div className="row mb-3">
                    <div className="col-md-3">
                        <label htmlFor="orderDate" className="input-label">
                            Order Date
                        </label>
                        <input
                            id="orderDate"
                            type="date"
                            className={`form-control ${errors.orderDate ? "is-invalid" : ""}`}
                            {...register("orderDate", { required: "Order Date is required" })}
                        />
                        <div className="invalid-feedback">
                            {errors.orderDate?.message as string}
                        </div>
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="orderId" className="input-label">
                            Order ID
                        </label>
                        <input
                            id="orderId"
                            className={`form-control ${errors.orderId ? "is-invalid" : ""}`}
                            {...register("orderId", { required: "Order ID is required" })}
                        />
                        <div className="invalid-feedback">{errors.orderId?.message as string}</div>
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="category" className="input-label">
                            Category
                        </label>
                        <input
                            id="category"
                            className={`form-control ${errors.category ? "is-invalid" : ""}`}
                            {...register("category", { required: "Category is required" })}
                        />
                        <div className="invalid-feedback">{errors.category?.message as string}</div>
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="productName" className="input-label">
                            Product Name
                        </label>
                        <input
                            id="productName"
                            className={`form-control ${errors.productName ? "is-invalid" : ""}`}
                            {...register("productName", { required: "Product Name is required" })}
                        />
                        <div className="invalid-feedback">
                            {errors.productName?.message as string}
                        </div>
                    </div>
                </div>

                <div className="row mb-3">
                    <div className="col-md-3">
                        <label htmlFor="quantity" className="input-label">
                            Quantity
                        </label>
                        <input
                            id="quantity"
                            type="number"
                            placeholder="Quantity"
                            className={`form-control ${errors.quantity ? "is-invalid" : ""}`}
                            {...register("quantity", { required: "Quantity is required" })}
                        />
                        <div className="invalid-feedback">
                            {errors.quantity?.message as string}
                        </div>
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="freeGift" className="input-label">
                            Free Gift
                        </label>
                        <input
                            id="freeGift"
                            placeholder="Free Gift"
                            className="form-control"
                            {...register("freeGift")}
                        />
                    </div>
                </div>

                {/* SECTION C */}
                <h5>Site Name</h5>
                <div className="mb-2">
                    <select
                        className={`form-select ${errors.siteName ? "is-invalid" : ""}`}
                        {...register("siteName", { required: "Site is required" })}
                    >
                        <option value="">
                            {loading ? "Loading..." : ""}
                        </option>
                        {sites.map((sp) => (
                            <option key={sp.id} value={sp.id}>
                                {sp.name}
                            </option>
                        ))}
                    </select>
                    <div className="invalid-feedback d-block mt-0">{errors.siteName?.message as string}</div>
                </div>

                {/* SECTION D */}
                <h5>Salesperson</h5>
                <div className="mb-2">
                    <select
                        className={`form-select ${errors.salesperson ? "is-invalid" : ""}`}
                        {...register("salesperson", { required: "Salesperson is required" })}
                    >
                        <option value="">
                            {loading ? "Loading..." : ""}
                        </option>
                        {salespersons.map((sp) => (
                            <option key={sp.id} value={sp.id}>
                                {sp.name}
                            </option>
                        ))}
                    </select>
                    <div className="invalid-feedback d-block mt-0">
                        {errors.salesperson?.message as string}
                    </div>
                </div>

                {/* RETURN */}
                <div className="form-check mb-2">
                    <input id="isReturn" type="checkbox" {...register("isReturn")} className="form-check-input" disabled={isTopUp} />
                    <label htmlFor="isReturn" className="form-check-label">Return</label>
                </div>

                {isReturn && (
                    <div className="row mb-3">
                        <div className="col-md-4">
                            <label htmlFor="returnDate" className="input-label">
                                Return Date
                            </label>
                            <input
                                id="returnDate"
                                type="date"
                                className={`form-control ${errors.returnDate ? "is-invalid" : ""}`}
                                {...register("returnDate", { required: "Return Date required" })}
                            />
                            <div className="invalid-feedback">
                                {errors.returnDate?.message as string}
                            </div>
                        </div>

                        <div className="col-md-4">
                            <label htmlFor="returnNo" className="input-label">
                                Return No
                            </label>
                            <input
                                id="returnNo"
                                className={`form-control ${errors.returnNo ? "is-invalid" : ""}`}
                                {...register("returnNo", { required: "Return No required" })}
                            />
                            <div className="invalid-feedback">
                                {errors.returnNo?.message as string}
                            </div>
                        </div>

                        <div className="col-md-4">
                            <label htmlFor="returnReason" className="input-label">
                                Return Reason
                            </label>
                            <input
                                id="returnReason"
                                className={`form-control ${errors.returnReason ? "is-invalid" : ""}`}
                                {...register("returnReason", { required: "Reason required" })}
                            />
                            <div className="invalid-feedback">
                                {errors.returnReason?.message as string}
                            </div>
                        </div>
                    </div>
                )}

                {/* TOP-UP */}
                <div className="form-check mb-2">
                    <input id="isTopUp" type="checkbox" {...register("isTopUp")} className="form-check-input"  disabled={isReturn} />
                    <label htmlFor="isTopUp" className="form-check-label">Top-up</label>
                </div>

                {isTopUp && (
                    <div className="row mb-3">
                        <div className="col-md-4">
                            <label htmlFor="topUpDate" className="input-label">
                                Top-up Date
                            </label>
                            <input
                                id="topUpDate"
                                type="date"
                                className={`form-control ${errors.topUpDate ? "is-invalid" : ""}`}
                                {...register("topUpDate", { required: "Top-up date required" })}
                            />
                            <div className="invalid-feedback">
                                {errors.topUpDate?.message as string}
                            </div>
                        </div>
                        <div className="col-md-4">
                            <label htmlFor="topUpValue" className="input-label">
                                Top-up Value
                            </label>
                            <input
                                id="topUpValue"
                                className={`form-control ${errors.topUpValue ? "is-invalid" : ""}`}
                                {...register("topUpValue", { required: "Top-up value required" })}
                            />
                            <div className="invalid-feedback">
                                {errors.topUpValue?.message as string}
                            </div>
                        </div>
                        <div className="col-md-4">
                            <label htmlFor="account" className="input-label">
                                Account
                            </label>
                            <input
                                id="account"
                                className={`form-control ${errors.topUpAccount ? "is-invalid" : ""}`}
                                {...register("topUpAccount", { required: "Account required" })}
                            />
                            <div className="invalid-feedback">
                                {errors.topUpAccount?.message as string}
                            </div>
                        </div>
                    </div>
                )}

                {/* SUBMIT */}
                <button className="btn btn-success rounded-0" onClick={handleSubmit(onSubmit)}>
                    Save Order
                </button>
            </div>
        </div>
    );
}
