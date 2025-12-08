import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    getAllHotelServices,
    deleteHotelService,
} from "../../services/hotelServiceService";

export default function ServiceList() {
    const [services, setServices] = useState([]);

    const loadData = async () => {
        const response = await getAllHotelServices();
        setServices(response.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this service?")) {
            await deleteHotelService(id);
            loadData();
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Services</h1>

            <Link
                to="/services/new"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Add Service
            </Link>

            <table className="w-full mt-6 border-collapse">
                <thead>
                <tr className="bg-gray-200 text-left">
                    <th className="p-2">ID</th>
                    <th className="p-2">Name</th>
                    <th className="p-2">Description</th>
                    <th className="p-2">Price</th>
                    <th className="p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {services.map((service) => (
                    <tr key={service.id} className="border-b">
                        <td className="p-2">{service.id}</td>
                        <td className="p-2">{service.name}</td>
                        <td className="p-2">{service.description}</td>
                        <td className="p-2">${service.price}</td>
                        <td className="p-2">
                            <Link
                                to={`/services/${service.id}`}
                                className="text-blue-600 mr-4"
                            >
                                Edit
                            </Link>

                            <button
                                onClick={() => handleDelete(service.id)}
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
