import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllRooms, deleteRoom } from "../../services/roomService";

export default function RoomList() {
    const [rooms, setRooms] = useState([]);

    const loadData = async () => {
        const response = await getAllRooms();
        setRooms(response.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this room?")) {
            await deleteRoom(id);
            loadData();
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Rooms</h1>

            <Link
                to="/rooms/new"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Add Room
            </Link>

            <table className="w-full mt-6 border-collapse">
                <thead>
                <tr className="bg-gray-200 text-left">
                    <th className="p-2">ID</th>
                    <th className="p-2">Room Number</th>
                    <th className="p-2">Type</th>
                    <th className="p-2">Price per Night</th>
                    <th className="p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {rooms.map((room) => (
                    <tr key={room.id} className="border-b">
                        <td className="p-2">{room.id}</td>
                        <td className="p-2">{room.roomNumber}</td>
                        <td className="p-2">{room.type}</td>
                        <td className="p-2">${room.pricePerNight}</td>
                        <td className="p-2">
                            <Link
                                to={`/rooms/${room.id}`}
                                className="text-blue-600 mr-4"
                            >
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(room.id)}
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
