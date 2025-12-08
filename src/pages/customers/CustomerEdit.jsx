import { useEffect, useState } from "react";
import { createCustomer, getCustomerById, updateCustomer } from "../../services/customerService";
import { useNavigate, useParams } from "react-router-dom";

export default function CustomerEdit() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: ""
    });

    useEffect(() => {
        if (id && id !== "new") {
            load();
        }
    }, [id]);

    const load = async () => {
        const res = await getCustomerById(id);
        setForm(res.data);
    };

    const save = async () => {
        if (id === "new") {
            await createCustomer(form);
        } else {
            await updateCustomer(id, form);
        }
        navigate("/customers");
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Add Customer" : "Edit Customer"}
            </h1>

            <div className="flex flex-col gap-4 w-96">

                <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Full Name"
                    className="border p-2"
                />

                <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email"
                    className="border p-2"
                />

                <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Phone"
                    className="border p-2"
                />

                <button
                    onClick={save}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Save
                </button>
            </div>
        </div>
    );
}
