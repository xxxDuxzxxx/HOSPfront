import { useState, useEffect } from "react";

export default function CustomerForm({ initialData, onSubmit }) {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: ""
    });

    useEffect(() => {
        if (initialData) setForm(initialData);
    }, [initialData]);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(form);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded p-6 space-y-4 max-w-md"
        >
            <div>
                <label className="block font-semibold">Nombre Completo</label>
                <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />
            </div>

            <div>
                <label className="block font-semibold">Correo</label>
                <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />
            </div>

            <div>
                <label className="block font-semibold">Teléfono</label>
                <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                />
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
                Guardar
            </button>
        </form>
    );
}
