import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getHotelServiceById,
    createHotelService,
    updateHotelService,
} from "../../services/hotelServiceService";

export default function ServiceEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [service, setService] = useState({
        name: "",
        description: "",
        price: "",
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (id !== "new") {
            getHotelServiceById(id).then((res) => setService(res.data));
        }
    }, [id]);

    const validateForm = () => {
        const newErrors = {};

        // Validar nombre
        if (!service.name.trim()) {
            newErrors.name = "El nombre del servicio es obligatorio";
        } else if (service.name.length < 2) {
            newErrors.name = "El nombre debe tener al menos 2 caracteres";
        }

        // Validar precio
        if (!service.price && service.price !== 0) {
            newErrors.price = "El precio es obligatorio";
        } else if (isNaN(service.price) || parseFloat(service.price) < 0) {
            newErrors.price = "El precio debe ser un número igual o mayor a 0";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setService({
            ...service,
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
            setService({ ...service, price: value });
            if (errors.price) {
                setErrors({ ...errors, price: "" });
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const serviceData = {
                ...service,
                price: parseFloat(service.price),
            };

            if (id === "new") {
                await createHotelService(serviceData);
            } else {
                await updateHotelService(id, serviceData);
            }
            navigate("/services");
        } catch (error) {
            alert("Error al guardar el servicio");
        }
    };

    return (
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Agregar Servicio" : "Editar Servicio"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold">Nombre del Servicio *</label>
                    <input
                        type="text"
                        name="name"
                        value={service.name}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded ${errors.name ? 'border-red-500' : ''}`}
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Descripción</label>
                    <textarea
                        name="description"
                        value={service.description}
                        onChange={handleChange}
                        rows="3"
                        className="w-full border p-2 rounded"
                    />
                </div>

                <div>
                    <label className="block font-semibold">Precio *</label>
                    <input
                        type="text"
                        name="price"
                        value={service.price}
                        onChange={handlePriceChange}
                        placeholder="0.00"
                        className={`w-full border p-2 rounded ${errors.price ? 'border-red-500' : ''}`}
                    />
                    {errors.price && (
                        <p className="text-red-500 text-sm mt-1">{errors.price}</p>
                    )}
                </div>

                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/services")}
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