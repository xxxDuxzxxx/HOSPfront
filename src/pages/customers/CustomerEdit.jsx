import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getCustomerById,
    createCustomer,
    updateCustomer,
} from "../../services/customerService";

export default function CustomerEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        fullName: "",
        email: "",
        phone: "",
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (id !== "new") {
            getCustomerById(id).then((res) => setCustomer(res.data));
        }
    }, [id]);

    const validateForm = () => {
        const newErrors = {};

        // Validar nombre: solo letras y espacios
        if (!customer.fullName.trim()) {
            newErrors.fullName = "El nombre es obligatorio";
        } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/.test(customer.fullName)) {
            newErrors.fullName = "El nombre solo puede contener letras y espacios";
        }

        // Validar email
        if (!customer.email.trim()) {
            newErrors.email = "El email es obligatorio";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
            newErrors.email = "Ingrese un email válido";
        }

        // Validar teléfono: solo números (opcional)
        if (customer.phone && !/^[0-9+\-\s()]+$/.test(customer.phone)) {
            newErrors.phone = "El teléfono solo puede contener números y símbolos (+, -, paréntesis)";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCustomer({
            ...customer,
            [name]: value,
        });
        // Limpiar error del campo cuando el usuario escribe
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
                await createCustomer(customer);
            } else {
                await updateCustomer(id, customer);
            }
            navigate("/customers");
        } catch (error) {
            alert("Error al guardar el cliente");
        }
    };

    return (
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Agregar Cliente" : "Editar Cliente"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold">Nombre Completo *</label>
                    <input
                        type="text"
                        name="fullName"
                        value={customer.fullName}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded ${errors.fullName ? 'border-red-500' : ''}`}
                    />
                    {errors.fullName && (
                        <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Email *</label>
                    <input
                        type="email"
                        name="email"
                        value={customer.email}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded ${errors.email ? 'border-red-500' : ''}`}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold">Teléfono</label>
                    <input
                        type="text"
                        name="phone"
                        value={customer.phone}
                        onChange={handleChange}
                        className={`w-full border p-2 rounded ${errors.phone ? 'border-red-500' : ''}`}
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                </div>

                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/customers")}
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