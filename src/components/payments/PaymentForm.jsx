export default function PaymentForm({ form, setForm, onSubmit }) {
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
            className="space-y-4"
        >
            <div>
                <label className="block font-semibold">Reservation ID</label>
                <input
                    type="number"
                    className="border px-3 py-2 w-full"
                    value={form.reservationId}
                    onChange={(e) =>
                        setForm({ ...form, reservationId: e.target.value })
                    }
                />
            </div>

            <div>
                <label className="block font-semibold">Amount</label>
                <input
                    type="number"
                    className="border px-3 py-2 w-full"
                    value={form.amount}
                    onChange={(e) =>
                        setForm({ ...form, amount: e.target.value })
                    }
                />
            </div>

            <div>
                <label className="block font-semibold">Method</label>
                <select
                    className="border px-3 py-2 w-full"
                    value={form.method}
                    onChange={(e) =>
                        setForm({ ...form, method: e.target.value })
                    }
                >
                    <option>Cash</option>
                    <option>Card</option>
                    <option>Transfer</option>
                </select>
            </div>

            <div>
                <label className="block font-semibold">Status</label>
                <select
                    className="border px-3 py-2 w-full"
                    value={form.status}
                    onChange={(e) =>
                        setForm({ ...form, status: e.target.value })
                    }
                >
                    <option>Pending</option>
                    <option>Paid</option>
                    <option>Failed</option>
                </select>
            </div>

            <div>
                <label className="block font-semibold">Payment Date</label>
                <input
                    type="date"
                    className="border px-3 py-2 w-full"
                    value={form.paymentDate}
                    onChange={(e) =>
                        setForm({ ...form, paymentDate: e.target.value })
                    }
                />
            </div>

            <button className="bg-green-600 text-white px-4 py-2 rounded">
                Save
            </button>
        </form>
    );
}
