import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getRoomById,
    createRoom,
    updateRoom,
} from "../../services/roomService";

const ROOM_TYPES = [
    { value: "SINGLE", label: "Individual" },
    { value: "DOUBLE", label: "Doble" },
    { value: "SUITE", label: "Suite" },
    { value: "DELUXE", label: "Deluxe" },
];

export default function RoomEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [room, setRoom] = useState({
        roomNumber: "",
        type: "SINGLE",
        pricePerNight: "",
    });

    useEffect(() => {
        if (id !== "new") {
            getRoomById(id).then((res) => setRoom(res.data));
        }
    }, [id]);

    const handleChange = (e) => {
        setRoom({
            ...room,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (id === "new") {
            await createRoom(room);
        } else {
            await updateRoom(id, room);
        }

        navigate("/rooms");
    };

    return (
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Add Room" : "Edit Room"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold">Room Number</label>
                    <input
                        type="text"
                        name="roomNumber"
                        value={room.roomNumber}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block font-semibold">Type</label>
                    <select
                        name="type"
                        value={room.type}
                        onChange={handleChange}
                        className="w-full border p-2 rounded bg-white"
                        required
                    >
                        {ROOM_TYPES.map((type) => (
                            <option key={type.value} value={type.value}>
                                {type.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block font-semibold">
                        Price per Night
                    </label>
                    <input
                        type="number"
                        name="pricePerNight"
                        value={room.pricePerNight}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <button
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                    type="submit"
                >
                    Save
                </button>
            </form>
        </div>
    );
}