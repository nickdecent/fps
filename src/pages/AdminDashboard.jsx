import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../api/client';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Layout } from '../components/layout/Layout';
import { Header } from '../components/Header';
import { Modal } from '../components/ui/Modal';
import { Plus, Trash, Package, Edit, Search } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        category: 'cpu',
        name: '',
        brand: '',
        price: 0,
        specs: ''
    });

    const navigate = useNavigate();

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await fetchProducts();
            setProducts(data);
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) navigate('/login');
        }
    };

    const openAddModal = () => {
        setEditingId(null);
        setFormData({ category: 'cpu', name: '', brand: '', price: 0, specs: '' });
        setIsModalOpen(true);
    };

    const openEditModal = (product) => {
        setEditingId(product.id);
        setFormData({
            category: product.category,
            name: product.name,
            brand: product.brand,
            price: product.price,
            specs: product.specs
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...formData, price: Number(formData.price) };

        try {
            if (editingId) {
                await updateProduct(editingId, payload);
            } else {
                await createProduct(payload);
            }
            setIsModalOpen(false);
            loadProducts();
        } catch (e) {
            alert("Operation failed");
        }
    };

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to delete this item?')) {
            await deleteProduct(id);
            loadProducts();
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(filter.toLowerCase()) ||
        p.brand.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <Layout>
            <Header />
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Package className="text-cyan-400" /> Inventory Manager
                </h1>

                <div className="flex gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search components..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-900/50 border border-slate-700 text-white focus:border-cyan-500 outline-none"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        />
                    </div>
                    <Button onClick={openAddModal}>
                        <Plus size={18} /> Add New
                    </Button>
                </div>
            </div>

            <Card className="p-0 overflow-hidden bg-[#0b1121]/80 border-slate-800">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-400">
                        <thead className="bg-slate-900/50 text-slate-200 font-medium border-b border-slate-800">
                            <tr>
                                <th className="p-4">Category</th>
                                <th className="p-4">Brand</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Specs</th>
                                <th className="p-4">Price</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-slate-800/30 transition-colors group">
                                    <td className="p-4">
                                        <span className={clsx(
                                            "px-2 py-1 rounded text-xs font-bold uppercase",
                                            product.category === 'gpu' ? "bg-green-500/10 text-green-400" :
                                                product.category === 'cpu' ? "bg-blue-500/10 text-blue-400" :
                                                    "bg-slate-700/50 text-slate-400"
                                        )}>
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="p-4 text-white font-medium">{product.brand}</td>
                                    <td className="p-4 text-white">{product.name}</td>
                                    <td className="p-4 text-xs">{product.specs}</td>
                                    <td className="p-4 font-mono text-cyan-400 font-bold">${product.price}</td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openEditModal(product)}
                                                className="p-2 hover:bg-cyan-500/10 text-cyan-400 rounded transition-colors"
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 hover:bg-red-500/10 text-red-400 rounded transition-colors"
                                                title="Delete"
                                            >
                                                <Trash size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredProducts.length === 0 && (
                    <div className="p-8 text-center text-slate-500">No products found matching your search.</div>
                )}
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingId ? "Edit Component" : "Add New Component"}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-slate-400">Category</label>
                            <select
                                className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-white focus:border-cyan-500 outline-none"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-slate-400">Brand</label>
                            <input
                                className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-white focus:border-cyan-500 outline-none"
                                value={formData.brand}
                                onChange={e => setFormData({ ...formData, brand: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs text-slate-400">Model Name</label>
                        <input
                            className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-white focus:border-cyan-500 outline-none"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-slate-400">Price ($)</label>
                            <input
                                type="number"
                                className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-white focus:border-cyan-500 outline-none"
                                value={formData.price}
                                onChange={e => setFormData({ ...formData, price: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-xs text-slate-400">Specs (Short)</label>
                            <input
                                className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-white focus:border-cyan-500 outline-none"
                                value={formData.specs}
                                onChange={e => setFormData({ ...formData, specs: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <Button type="submit" className="w-full">
                        {editingId ? "Update Component" : "Save Component"}
                    </Button>
                </form>
            </Modal>
        </Layout>
    );
};
