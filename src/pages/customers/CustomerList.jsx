import { useEffect, useState } from "react";
import { getAllCustomers, deleteCustomer } from "../../services/customerService";
import { Link } from "react-router-dom";

export default function CustomerList() {

    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        load();
    }, []);

    const load = async () => {
        const res = await getAllCustomers();
        setCustomers(res.data);
    };

    const remove = async (id) => {
        await deleteCustomer(id);
        load();
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Customers</h1>

            <Link to="/customers/new"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Add Customer
            </Link>

            <table className="w-full mt-6 text-left">
                <thead>
                <tr className="bg-gray-200">
                    <th className="p-2">ID</th>
                    <th className="p-2">Name</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Phone</th>
                    <th className="p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {customers.map(c => (
                    <tr key={c.id} className="border-b">
                        <td className="p-2">{c.id}</td>
                        <td className="p-2">{c.fullName}</td>
                        <td className="p-2">{c.email}</td>
                        <td className="p-2">{c.phone}</td>
                        <td className="p-2 flex gap-4">
                            <Link to={`/customers/${c.id}`} className="text-blue-600">
                                Edit
                            </Link>
                            <button
                                onClick={() => remove(c.id)}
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
