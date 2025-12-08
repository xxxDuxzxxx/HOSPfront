// src/routes/AppRoutes.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";

import CustomerList from "../pages/customers/CustomerList";
import CustomerEdit from "../pages/customers/CustomerEdit";

import RoomList from "../pages/rooms/RoomList";
import RoomEdit from "../pages/rooms/RoomEdit";

import ServiceList from "../pages/services/ServiceList";
import ServiceEdit from "../pages/services/ServiceEdit";

import ReservationList from "../pages/reservations/ReservationList";
import ReservationEdit from "../pages/reservations/ReservationEdit";

import PaymentList from "../pages/payments/PaymentList";
import PaymentEdit from "../pages/payments/PaymentEdit";

import NavBar from "../components/layout/NavBar";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <NavBar />

            <Routes>
                <Route path="/" element={<Home />} />

                {/* CUSTOMERS */}
                <Route path="/customers" element={<CustomerList />} />
                <Route path="/customers/:id" element={<CustomerEdit />} />

                <Route path="/rooms" element={<RoomList />} />
                <Route path="/rooms/:id" element={<RoomEdit />} />

                <Route path="/services" element={<ServiceList />} />
                <Route path="/services/:id" element={<ServiceEdit />} />

                <Route path="/reservations" element={<ReservationList />} />
                <Route path="/reservations/:id" element={<ReservationEdit />} />

                <Route path="/payments" element={<PaymentList />} />
                <Route path="/payments/:id" element={<PaymentEdit />} />

            </Routes>
        </BrowserRouter>
    );
}
