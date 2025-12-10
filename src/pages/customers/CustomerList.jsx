import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllCustomers, deleteCustomer } from "../../services/customerService";

export default function CustomerList() {
    const [customers, setCustomers] = useState([]);

    const loadData = async () => {
        const response = await getAllCustomers();
        setCustomers(response.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("¿Está seguro que desea eliminar este cliente?")) {
            try {
                await deleteCustomer(id);
                loadData();
            } catch (error) {
                alert("No se puede eliminar este cliente porque tiene reservaciones asociadas.\n\nPrimero elimine las reservaciones y pagos relacionados.");
            }
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Customers</h1>

            <Link
                to="/customers/new"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Add Customer
            </Link>

            <table className="w-full mt-6 border-collapse">
                <thead>
                <tr className="bg-gray-200 text-left">
                    <th className="p-2">ID</th>
                    <th className="p-2">Name</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Phone</th>
                    <th className="p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {customers.map((customer) => (
                    <tr key={customer.id} className="border-b">
                        <td className="p-2">{customer.id}</td>
                        <td className="p-2">{customer.fullName}</td>
                        <td className="p-2">{customer.email}</td>
                        <td className="p-2">{customer.phone}</td>
                        <td className="p-2">
                            <Link
                                to={`/customers/${customer.id}`}
                                className="text-blue-600 mr-4"
                            >
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(customer.id)}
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