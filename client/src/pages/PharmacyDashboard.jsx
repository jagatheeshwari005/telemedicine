import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const PharmacyDashboard = () => {
    const [medicines, setMedicines] = useState([]);
    const [form, setForm] = useState({ name: '', description: '', price: '', stock: '' });

    useEffect(() => {
        loadInventory();
    }, []);

    const loadInventory = async () => {
        try {
            const res = await api.get('/pharmacy/medicines');
            setMedicines(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/pharmacy/medicines', form);
            setForm({ name: '', description: '', price: '', stock: '' });
            loadInventory();
            alert('Medicine Added');
        } catch (err) {
            console.error(err);
        }
    };

    const updateStock = async (id, currentStock) => {
        const newStock = prompt("Enter new stock level:", currentStock);
        if (newStock !== null) {
            try {
                await api.put(`/pharmacy/medicines/${id}`, { stock: newStock });
                loadInventory();
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div className="container mx-auto p-4 grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-lg h-fit">
                <h2 className="text-xl font-bold mb-4">Add Medicine</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input placeholder="Name" className="w-full p-2 border rounded" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    <textarea placeholder="Description" className="w-full p-2 border rounded" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                    <input type="number" placeholder="Price" className="w-full p-2 border rounded" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
                    <input type="number" placeholder="Stock" className="w-full p-2 border rounded" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required />
                    <button className="w-full bg-primary text-white py-2 rounded shadow hover:bg-secondary">Add to Inventory</button>
                </form>
            </div>

            <div className="md:col-span-2">
                <h2 className="text-xl font-bold mb-4">Inventory</h2>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {medicines.map(med => (
                                <tr key={med.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">{med.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">₹{med.price}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${med.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {med.stock}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <button onClick={() => updateStock(med.id, med.stock)} className="text-primary hover:text-secondary">Update</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PharmacyDashboard;
