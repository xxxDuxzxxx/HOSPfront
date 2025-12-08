import { useEffect, useState } from "react";
import {
    getPaymentById,
    createPayment,
    updatePayment,
} from "../../services/paymentService";

import { useNavigate, useParams } from "react-router-dom";
import PaymentForm from "../../components/payments/PaymentForm";

export default function PaymentEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        reservationId: "",
        amount: "",
        method: "Cash",
        status: "Pending",
        paymentDate: "",
    });

    const loadData = async () => {
        if (id !== "new") {
            const res = await getPaymentById(id);
            setForm(res.data);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSave = async () => {
        if (id === "new") {
            await createPayment(form);
        } else {
            await updatePayment(id, form);
        }
        navigate("/payments");
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Create Payment" : "Edit Payment"}
            </h1>

            <PaymentForm form={form} setForm={setForm} onSubmit={handleSave} />
        </div>
    );
}
