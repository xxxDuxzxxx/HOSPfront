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

    useEffect(() => {
        if (id !== "new") {
            getHotelServiceById(id).then((res) => setService(res.data));
        }
    }, [id]);

    const handleChange = (e) => {
        setService({
            ...service,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (id === "new") {
            await createHotelService(service);
        } else {
            await updateHotelService(id, service);
        }

        navigate("/services");
    };

    return (
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">
                {id === "new" ? "Add Service" : "Edit Service"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={service.name}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block font-semibold">Description</label>
                    <textarea
                        name="description"
                        value={service.description}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        rows={3}
                    />
                </div>

                <div>
                    <label className="block font-semibold">Price</label>
                    <input
                        type="number"
                        name="price"
                        value={service.price}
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
