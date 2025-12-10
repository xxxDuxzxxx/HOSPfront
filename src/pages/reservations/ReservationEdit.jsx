import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getReservationById,
    createReservation,
    updateReservation,
} from "../../services/reservationService";
import { getAllCustomers } from "../../services/customerService";
import { getAllRooms } from "../../services/roomService";

const RESERVATION_STATUS = [
    { value: "CONFIRMED", label: "Confirmada" },
    { value: "PENDING", label: "Pendiente" },
    { value: "CANCELLED", label: "Cancelada" },
];

export default function ReservationEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [reservation, setReservation] = useState({
        customerId: "",
        roomId: "",
        startDate: "",
        endDate: "",
        status: "CONFIRMED",
    });

    const [customers, setCustomers] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        getAllCustomers().then((res) => setCustomers(res.data));
        getAllRooms().then((res) => setRooms(res.data));

        if (id !== "new") {
            getReservationById(id).then((res) => setReservation(res.data));
        }
    }, [id]);

    const validateForm = () => {
        const newErrors = {};

        // Validar cliente
        if (!reservation.customerId) {
            newErrors.customerId = "Seleccione un cliente";
        }

        // Validar habitación
        if (!reservation.roomId) {
            newErrors.roomId = "Seleccione una habitación";
        }

        // Validar fecha de inicio
        if (!reservation.startDate) {
            newErrors.startDate = "La fecha de inicio es obligatoria";
        }

        // Validar fecha de fin
        if (!reservation.endDate) {
            newErrors.endDate = "La fecha de fin es obligatoria";
        }

        // Validar que fecha fin sea posterior a fecha inicio
        if (reservation.startDate && reservation.endDate) {
            if (reservation.endDate <= reservation.startDate) {
                newErrors.endDate = "La fecha de fin debe ser posterior a la fecha de inicio";
            }
        }

        // Validar que fecha inicio no sea en el pasado (solo para nuevas reservaciones)
        if (id === "new" && reservation.startDate) {
            const today = new Date().toISOString().split('T')[0];
            if (reservation.startDate < today) {
                newErrors.startDate = "La fecha de inicio no puede ser en el pasado";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setReservation({
            ...reservation,
            [name]: value,
        });
        if (errors[name]) {
            setErrors({ ...errors, [name]: "" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            if (id === "new") {
                await createReservation(reservation);
            } else {
                await updateReservation(id, reservation);
            }
            navigate("/reservations");
        } catch (error) {
            alert("Error al guardar la reservación. Verifique la disponibilidad de la habitación.");
        }
    };

    return (
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Nueva Reservación" : "Editar Reservación"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold">Cliente *</label>
                    <select
                        name="customerId"
                        value={reservation.customerId}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded bg-white ${errors.customerId ? 'border-red-500' : ''}`}
                    >
                        <option value="">-- Seleccionar cliente --</option>
                        {customers.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.fullName}
                            </option>
                        ))}
                    </select>
                    {errors.customerId && (
                        <p className="text-red-500 text-sm mt-1">{errors.customerId}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Habitación *</label>
                    <select
                        name="roomId"
                        value={reservation.roomId}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded bg-white ${errors.roomId ? 'border-red-500' : ''}`}
                    >
                        <option value="">-- Seleccionar habitación --</option>
                        {rooms.map((r) => (
                            <option key={r.id} value={r.id}>
                                {r.roomNumber} - {r.type} (${r.pricePerNight}/noche)
                            </option>
                        ))}
                    </select>
                    {errors.roomId && (
                        <p className="text-red-500 text-sm mt-1">{errors.roomId}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Fecha de Inicio *</label>
                    <input
                        type="date"
                        name="startDate"
                        value={reservation.startDate}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded ${errors.startDate ? 'border-red-500' : ''}`}
                    />
                    {errors.startDate && (
                        <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Fecha de Fin *</label>
                    <input
                        type="date"
                        name="endDate"
                        value={reservation.endDate}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded ${errors.endDate ? 'border-red-500' : ''}`}
                    />
                    {errors.endDate && (
                        <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Estado</label>
                    <select
                        name="status"
                        value={reservation.status}
                        onChange={handleChange}
                        className="w-full border p-2 rounded bg-white"
                    >
                        {RESERVATION_STATUS.map((s) => (
                            <option key={s.value} value={s.value}>
                                {s.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/reservations")}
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