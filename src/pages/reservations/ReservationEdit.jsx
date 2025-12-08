import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getAllCustomers } from "../../services/customerService";
import { getAllRooms } from "../../services/roomService";

import {
    getReservationById,
    createReservation,
    updateReservation,
} from "../../services/reservationService";

export default function ReservationEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [customers, setCustomers] = useState([]);
    const [rooms, setRooms] = useState([]);

    const [reservation, setReservation] = useState({
        customerId: "",
        roomId: "",
        startDate: "",      // Cambiado de checkIn
        endDate: "",        // Cambiado de checkOut
        status: "CONFIRMED"
    });

    useEffect(() => {
        getAllCustomers().then((res) => setCustomers(res.data));
        getAllRooms().then((res) => setRooms(res.data));
    }, []);

    useEffect(() => {
        if (id !== "new") {
            getReservationById(id).then((res) => setReservation(res.data));
        }
    }, [id]);

    // Calcular precio
    const calculatePrice = () => {
        const room = rooms.find((r) => r.id == reservation.roomId);
        if (!room || !reservation.startDate || !reservation.endDate) return 0;

        const start = new Date(reservation.startDate);
        const end = new Date(reservation.endDate);
        const days = (end - start) / (1000 * 60 * 60 * 24);

        return days > 0 ? days * room.pricePerNight : 0;
    };

    const handleChange = (e) => {
        setReservation({
            ...reservation,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (id === "new") {
            await createReservation(reservation);
        } else {
            await updateReservation(id, reservation);
        }

        navigate("/reservations");
    };

    return (
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Add Reservation" : "Edit Reservation"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                    <label className="font-semibold block">Customer</label>
                    <select
                        name="customerId"
                        value={reservation.customerId}
                        onChange={handleChange}
                        required
                        className="w-full border p-2 rounded"
                    >
                        <option value="">Select Customer</option>
                        {customers.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.fullName}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="font-semibold block">Room</label>
                    <select
                        name="roomId"
                        value={reservation.roomId}
                        onChange={handleChange}
                        required
                        className="w-full border p-2 rounded"
                    >
                        <option value="">Select Room</option>
                        {rooms.map((r) => (
                            <option key={r.id} value={r.id}>
                                {r.roomNumber} — {r.type}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="font-semibold block">Check-in</label>
                    <input
                        type="date"
                        name="startDate"
                        value={reservation.startDate}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="font-semibold block">Check-out</label>
                    <input
                        type="date"
                        name="endDate"
                        value={reservation.endDate}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="font-semibold block">Total Price</label>
                    <input
                        type="number"
                        value={calculatePrice()}
                        readOnly
                        className="w-full border p-2 rounded bg-gray-100"
                    />
                </div>

                <button
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    Save
                </button>
            </form>
        </div>
    );
}