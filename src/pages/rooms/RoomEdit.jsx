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

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (id !== "new") {
            getRoomById(id).then((res) => setRoom(res.data));
        }
    }, [id]);

    const validateForm = () => {
        const newErrors = {};

        // Validar número de habitación
        if (!room.roomNumber.trim()) {
            newErrors.roomNumber = "El número de habitación es obligatorio";
        } else if (!/^[a-zA-Z0-9\-]+$/.test(room.roomNumber)) {
            newErrors.roomNumber = "El número de habitación solo puede contener letras, números y guiones";
        }

        // Validar tipo
        if (!room.type) {
            newErrors.type = "Seleccione un tipo de habitación";
        }

        // Validar precio
        if (!room.pricePerNight && room.pricePerNight !== 0) {
            newErrors.pricePerNight = "El precio es obligatorio";
        } else if (isNaN(room.pricePerNight) || parseFloat(room.pricePerNight) <= 0) {
            newErrors.pricePerNight = "El precio debe ser un número mayor a 0";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRoom({
            ...room,
            [name]: value,
        });
        if (errors[name]) {
            setErrors({ ...errors, [name]: "" });
        }
    };

    const handlePriceChange = (e) => {
        const value = e.target.value;
        // Solo permitir números y punto decimal
        if (value === "" || /^\d*\.?\d*$/.test(value)) {
            setRoom({ ...room, pricePerNight: value });
            if (errors.pricePerNight) {
                setErrors({ ...errors, pricePerNight: "" });
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const roomData = {
                ...room,
                pricePerNight: parseFloat(room.pricePerNight),
            };

            if (id === "new") {
                await createRoom(roomData);
            } else {
                await updateRoom(id, roomData);
            }
            navigate("/rooms");
        } catch (error) {
            alert("Error al guardar la habitación");
        }
    };

    return (
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Agregar Habitación" : "Editar Habitación"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold">Número de Habitación *</label>
                    <input
                        type="text"
                        name="roomNumber"
                        value={room.roomNumber}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded ${errors.roomNumber ? 'border-red-500' : ''}`}
                    />
                    {errors.roomNumber && (
                        <p className="text-red-500 text-sm mt-1">{errors.roomNumber}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Tipo *</label>
                    <select
                        name="type"
                        value={room.type}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded bg-white ${errors.type ? 'border-red-500' : ''}`}
                    >
                        {ROOM_TYPES.map((type) => (
                            <option key={type.value} value={type.value}>
                                {type.label}
                            </option>
                        ))}
                    </select>
                    {errors.type && (
                        <p className="text-red-500 text-sm mt-1">{errors.type}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Precio por Noche *</label>
                    <input
                        type="text"
                        name="pricePerNight"
                        value={room.pricePerNight}
                        onChange={handlePriceChange}
                        placeholder="0.00"
                        className={`w-full border p-2 rounded ${errors.pricePerNight ? 'border-red-500' : ''}`}
                    />
                    {errors.pricePerNight && (
                        <p className="text-red-500 text-sm mt-1">{errors.pricePerNight}</p>
                    )}
                </div>

                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/rooms")}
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