import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllReservations, deleteReservation } from "../../services/reservationService";

export default function ReservationList() {
    const [reservations, setReservations] = useState([]);

    const loadData = async () => {
        const res = await getAllReservations();
        setReservations(res.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this reservation?")) {
            await deleteReservation(id);
            loadData();
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Reservations</h1>

            <Link
                to="/reservations/new"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Add Reservation
            </Link>

            <table className="w-full mt-6 border-collapse">
                <thead>
                <tr className="bg-gray-200 text-left">
                    <th className="p-2">ID</th>
                    <th className="p-2">Customer ID</th>
                    <th className="p-2">Room ID</th>
                    <th className="p-2">Check-in</th>
                    <th className="p-2">Check-out</th>
                    <th className="p-2">Status</th>
                    <th className="p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {reservations.map((r) => (
                    <tr key={r.id} className="border-b">
                        <td className="p-2">{r.id}</td>
                        <td className="p-2">{r.customerId}</td>
                        <td className="p-2">{r.roomId}</td>
                        <td className="p-2">{r.startDate}</td>
                        <td className="p-2">{r.endDate}</td>
                        <td className="p-2">{r.status}</td>
                        <td className="p-2">
                            <Link
                                to={`/reservations/${r.id}`}
                                className="text-blue-600 mr-4"
                            >
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(r.id)}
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