import { Link } from "react-router-dom";

export default function NavBar() {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex gap-6 text-lg">
            <Link to="/" className="hover:text-blue-400">Home</Link>
            <Link to="/customers" className="hover:text-blue-400">Customers</Link>
            <Link to="/rooms" className="hover:text-blue-400">Rooms</Link>
            <Link to="/reservations" className="hover:text-blue-400">Reservations</Link>
            <Link to="/services" className="hover:text-blue-400">Services</Link>
            <Link to="/payments" className="mx-4 hover:underline">Payments</Link>
        </nav>
    );
}
