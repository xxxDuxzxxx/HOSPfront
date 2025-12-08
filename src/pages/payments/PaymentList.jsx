import { useEffect, useState } from "react";
import {
    getAllPayments,
    deletePayment
} from "../../services/paymentService";

import { Link } from "react-router-dom";

export default function PaymentList() {
    const [payments, setPayments] = useState([]);

    const loadPayments = async () => {
        const res = await getAllPayments();
        setPayments(res.data);
    };

    useEffect(() => {
        loadPayments();
    }, []);

    const handleDelete = async (id) => {
        if (confirm("Delete this payment?")) {
            await deletePayment(id);
            loadPayments();
        }
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-5">Payments</h1>

            <Link
                to="/payments/new"
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Add Payment
            </Link>

            <table className="w-full mt-6 border">
                <thead className="bg-gray-100">
                <tr>
                    <th className="p-2">ID</th>
                    <th className="p-2">Reservation</th>
                    <th className="p-2">Customer</th>
                    <th className="p-2">Room</th>
                    <th className="p-2">Amount</th>
                    <th className="p-2">Method</th>
                    <th className="p-2">Status</th>
                    <th className="p-2">Date</th>
                    <th className="p-2">Actions</th>
                </tr>
                </thead>

                <tbody>
                {payments.map((p) => (
                    <tr key={p.id} className="border-t">
                        <td className="p-2">{p.id}</td>
                        <td className="p-2">{p.reservationId}</td>
                        <td className="p-2">{p.customerName}</td>
                        <td className="p-2">{p.roomNumber}</td>
                        <td className="p-2">${p.amount}</td>
                        <td className="p-2">{p.method}</td>
                        <td className="p-2">{p.status}</td>
                        <td className="p-2">{p.paymentDate}</td>

                        <td className="p-2 space-x-2">
                            <Link
                                to={`/payments/${p.id}`}
                                className="text-blue-600"
                            >
                                Edit
                            </Link>

                            <button
                                onClick={() => handleDelete(p.id)}
                                className="text-red-600"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
