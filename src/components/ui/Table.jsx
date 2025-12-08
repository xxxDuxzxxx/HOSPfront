export default function Table({ columns, data, onEdit, onDelete }) {
    return (
        <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
            <tr>
                {columns.map((col) => (
                    <th key={col} className="border p-2 font-semibold text-left">
                        {col}
                    </th>
                ))}
                <th className="border p-2">Acciones</th>
            </tr>
            </thead>

            <tbody>
            {data.map((row) => (
                <tr key={row.id} className="even:bg-gray-50">
                    {columns.map((col) => (
                        <td key={col} className="border p-2">
                            {row[col]}
                        </td>
                    ))}

                    <td className="border p-2 space-x-2">
                        <button
                            onClick={() => onEdit(row.id)}
                            className="bg-yellow-500 text-white px-3 py-1 rounded"
                        >
                            Editar
                        </button>

                        <button
                            onClick={() => onDelete(row.id)}
                            className="bg-red-600 text-white px-3 py-1 rounded"
                        >
                            Borrar
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
