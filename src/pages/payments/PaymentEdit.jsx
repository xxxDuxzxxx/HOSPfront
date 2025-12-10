import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getPaymentById,
    createPayment,
    updatePayment,
} from "../../services/paymentService";
import { getAllReservations } from "../../services/reservationService";
import { getAllCustomers } from "../../services/customerService";
import { getAllRooms } from "../../services/roomService";

const PAYMENT_METHODS = [
    { value: "CASH", label: "Efectivo" },
    { value: "CARD", label: "Tarjeta" },
    { value: "TRANSFER", label: "Transferencia" },
];

const PAYMENT_STATUS = [
    { value: "PENDING", label: "Pendiente" },
    { value: "COMPLETED", label: "Completado" },
    { value: "FAILED", label: "Fallido" },
    { value: "REFUNDED", label: "Reembolsado" },
];

export default function PaymentEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [payment, setPayment] = useState({
        reservationId: "",
        amount: "",
        method: "CASH",
        status: "PENDING",
        paymentDate: new Date().toISOString().split("T")[0],
    });

    const [reservations, setReservations] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const loadData = async () => {
            const [resRes, custRes, roomRes] = await Promise.all([
                getAllReservations(),
                getAllCustomers(),
                getAllRooms(),
            ]);
            setReservations(resRes.data);
            setCustomers(custRes.data);
            setRooms(roomRes.data);
        };
        loadData();

        if (id !== "new") {
            getPaymentById(id).then((res) => setPayment(res.data));
        }
    }, [id]);

    const getReservationLabel = (reservation) => {
        const customer = customers.find((c) => c.id === reservation.customerId);
        const room = rooms.find((r) => r.id === reservation.roomId);
        return `${customer?.fullName || "Cliente"} - Hab. ${room?.roomNumber || "N/A"} (${reservation.startDate} → ${reservation.endDate})`;
    };

    const validateForm = () => {
        const newErrors = {};

        // Validar reservación
        if (!payment.reservationId) {
            newErrors.reservationId = "Seleccione una reservación";
        }

        // Validar monto
        if (!payment.amount && payment.amount !== 0) {
            newErrors.amount = "El monto es obligatorio";
        } else if (isNaN(payment.amount) || parseFloat(payment.amount) <= 0) {
            newErrors.amount = "El monto debe ser un número mayor a 0";
        }

        // Validar fecha
        if (!payment.paymentDate) {
            newErrors.paymentDate = "La fecha de pago es obligatoria";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPayment({
            ...payment,
            [name]: value,
        });
        if (errors[name]) {
            setErrors({ ...errors, [name]: "" });
        }
    };

    const handleAmountChange = (e) => {
        const value = e.target.value;
        // Solo permitir números y punto decimal
        if (value === "" || /^\d*\.?\d*$/.test(value)) {
            setPayment({ ...payment, amount: value });
            if (errors.amount) {
                setErrors({ ...errors, amount: "" });
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const paymentData = {
                ...payment,
                amount: parseFloat(payment.amount),
            };

            if (id === "new") {
                await createPayment(paymentData);
            } else {
                await updatePayment(id, paymentData);
            }
            navigate("/payments");
        } catch (error) {
            alert("Error al guardar el pago");
        }
    };

    return (
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Nuevo Pago" : "Editar Pago"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold">Reservación *</label>
                    <select
                        name="reservationId"
                        value={payment.reservationId}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded bg-white ${errors.reservationId ? 'border-red-500' : ''}`}
                    >
                        <option value="">-- Seleccionar reservación --</option>
                        {reservations.map((r) => (
                            <option key={r.id} value={r.id}>
                                {getReservationLabel(r)}
                            </option>
                        ))}
                    </select>
                    {errors.reservationId && (
                        <p className="text-red-500 text-sm mt-1">{errors.reservationId}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Monto *</label>
                    <input
                        type="text"
                        name="amount"
                        value={payment.amount}
                        onChange={handleAmountChange}
                        placeholder="0.00"
                        className={`w-full border p-2 rounded ${errors.amount ? 'border-red-500' : ''}`}
                    />
                    {errors.amount && (
                        <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Fecha de Pago *</label>
                    <input
                        type="date"
                        name="paymentDate"
                        value={payment.paymentDate}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded ${errors.paymentDate ? 'border-red-500' : ''}`}
                    />
                    {errors.paymentDate && (
                        <p className="text-red-500 text-sm mt-1">{errors.paymentDate}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Método de Pago</label>
                    <select
                        name="method"
                        value={payment.method}
                        onChange={handleChange}
                        className="w-full border p-2 rounded bg-white"
                    >
                        {PAYMENT_METHODS.map((m) => (
                            <option key={m.value} value={m.value}>
                                {m.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block font-semibold">Estado</label>
                    <select
                        name="status"
                        value={payment.status}
                        onChange={handleChange}
                        className="w-full border p-2 rounded bg-white"
                    >
                        {PAYMENT_STATUS.map((s) => (
                            <option key={s.value} value={s.value}>
                                {s.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/payments")}
                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                    >
                        Cancelar
                    </button>
                    <button
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                        type="submit"
                    >
                        Guardar
                    </button>
                </div>
            </form>
        </div>
    );
}