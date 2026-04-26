import { useEffect, useState } from "react";
import AddSalespersonForm from "../features/admin/AddSalespersonForm";
import SalespersonList from "../features/admin/SalespersonList";
import AddCategoryForm from "../features/admin/AddCategoryForm";
import CategoryList from "../features/admin/CategoryList";
import AddSiteForm from "../features/admin/AddSiteplatformForm.tsx";
import SiteList from "../features/admin/SiteList.tsx";
import type { CategoryResponse, SalespersonResponse, SiteResponse } from "../types";
import {
    createCategory,
    createSalesperson,
    createSite, delCategory, delSalesperson,
    getCategory,
    getSalespersons,
    getSites, updateCategory
} from "../api/service.ts";
import { toast } from "react-toastify";


const AdminPage = () => {

    const [salespersons, setSalespersons] = useState<SalespersonResponse[]>([]);
    const [categories, setCategories] = useState<CategoryResponse[]>([]);
    const [sites, setSites] = useState<SiteResponse[]>([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [sp, cat, site] = await Promise.all([
                    getSalespersons(),
                    getCategory(),
                    getSites()
                ]);

                setSalespersons(sp);
                setCategories(cat);
                setSites(site);
                toast("Form values has been loaded successfully", { type: "info" });

                // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (_) {
                toast("Failed to load dropdown data", { type: "error" });
            }
        };

        loadData();
    }, []);

    const [newSalesperson, setNewSalesperson] = useState("");
    const [newCategory, setNewCategory] = useState("");
    const [newSite, setNewSite] = useState("");

    const addSalesperson = async () => {
        if (!newSalesperson.trim()) return;

        try {
            const created = await createSalesperson(newSalesperson);

            setSalespersons((prev) => [...prev, created]);
            setNewSalesperson("");
            toast("Salesperson added successfully", { type: "success" });
        } catch (err: any) {
            const message =
                err?.response?.data?.message ||
                err?.response?.data ||
                err?.message ||
                "Failed to add salesperson";

            console.error("Add salesperson error:", message);
            toast(message, { type: "error" });

        }
    };

    const deleteSalesperson = async (id: number) => {
        try {
            await delSalesperson(id);

            setSalespersons((prev) => prev.filter((sp) => sp.id !== id));
            toast("Salesperson deleted successfully", { type: "success" });

        } catch (err: any) {
            const message =
                err?.response?.data?.message ||
                err?.response?.data ||
                err?.message ||
                "Failed to delete salesperson";

            console.error("Failed to delete salesperson", err);
            toast(message, { type: "error" });

        }
    };

    const addCategory = async () => {
        if (!newCategory.trim()) return;

        try {
            const created = await createCategory(newCategory);

            setCategories((prev) => [...prev, created]);
            setNewCategory("");
            toast("Category added successfully", { type: "success" });
        } catch (err: any) {
            const message =
                err?.response?.data?.message ||
                err?.response?.data ||
                err?.message ||
                "Failed to add category";

            console.error("Add category error:", message);
            toast(message, { type: "error" });
        }
    };

    const addSite = async () => {
        if (!newSite.trim()) return;

        try {
            const created = await createSite(newSite);

            setSites((prev) => [...prev, created]);
            setNewSite("");
            toast("Site added successfully", { type: "success" });

        } catch (err: any) {
            const message =
                err?.response?.data?.message ||
                err?.response?.data ||
                err?.message ||
                "Failed to add site";

            console.error("Add site error:", message);
            toast(message, { type: "error" });
        }
    };

    const deleteCategory = async (id: number) => {
        try {
            await delCategory(id);

            setCategories((prev) => prev.filter((cat) => cat.id !== id));
            toast("Category deleted successfully", { type: "success" });

        } catch (err: any) {
            const message =
                err?.response?.data?.message ||
                err?.response?.data ||
                err?.message ||
                "Failed to delete category";

            toast(message, { type: "error" });
            console.error("Failed to delete category", message);
        }
    };

    const editCategory = async (id: number, newName: string) => {
        if (!newName.trim()) return;

        try {
            const updated = await updateCategory(id, newName);

            setCategories((prev) =>
                prev.map((cat) => (cat.id === id ? updated : cat))
            );
            toast("Category updated successfully", { type: "success" });
        } catch (err: any) {
            const message =
                err?.response?.data?.message ||
                err?.response?.data ||
                err?.message ||
                "Failed to update category";

            toast(message, { type: "error" });
            console.error("Failed to update category", message);
        }
    };

    return (
        <div className="container-fluid my-4">
            <div className="row">
                <div className="col-md-4">
                    <div className="card mb-4 p-3">
                        <div className="card-header">
                            <h5>Salesperson Management</h5>
                            <p className="text-secondary mb-0">Add or remove sales persons</p>
                        </div>
                        <AddSalespersonForm
                            value={newSalesperson}
                            setValue={setNewSalesperson}
                            onAdd={addSalesperson}
                        />
                        {
                            salespersons.length > 0 &&
                            <SalespersonList data={salespersons} onDelete={deleteSalesperson} />
                        }
                        {
                            salespersons.length < 1 &&
                            <div className="w-100 p-4">
                                <h4 className="text-info">No Data available</h4>
                            </div>
                        }
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card mb-4 p-3">
                        <div className="card-header">
                            <h5>Category Management</h5>
                            <p className="text-secondary mb-0">Add, edit or remove categories</p>
                        </div>
                        <AddCategoryForm
                            value={newCategory}
                            setValue={setNewCategory}
                            onAdd={addCategory}
                        />

                        {
                            categories.length > 0 &&
                            <CategoryList data={categories} onDelete={deleteCategory} onEdit={editCategory} />
                        }
                        {
                            categories.length < 1 &&
                            <div className="w-100 p-4">
                                <h4 className="text-info">No Data available</h4>
                            </div>
                        }
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card mb-4 p-3">
                        <div className="card-header">
                            <h5>Site Platform</h5>
                            <p className="text-secondary mb-0">Add site platforms</p>
                        </div>
                        <AddSiteForm
                            value={newSite}
                            setValue={setNewSite}
                            onAdd={addSite}
                        />
                        {
                            sites.length > 0 &&
                            <SiteList data={sites} />
                        }
                        {
                            sites.length < 1 &&
                            <div className="w-100 p-4">
                                <h4 className="text-info">No Data available</h4>
                            </div>
                        }
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AdminPage;
