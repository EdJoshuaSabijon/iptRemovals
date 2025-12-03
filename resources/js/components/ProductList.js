import React, { useState, useEffect } from 'react';
import ProductForm from './ProductForm';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiBox, FiPackage, FiDollarSign, FiAlertTriangle, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import api from '../api';

const ProductList = ({ triggerAdd }) => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    // Handle trigger from header Add Product button
    useEffect(() => {
        if (triggerAdd > 0) {
            setEditingProduct(null);
            setIsModalOpen(true);
        }
    }, [triggerAdd]);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/api/products/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/api/products?search=${search}`);
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [search]);

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            try {
                await api.delete(`/api/products/${id}`);
                fetchProducts();
                fetchCategories();
            } catch (error) {
                console.error('Error deleting product:', error);
            }
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const handleSave = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
        fetchProducts();
        fetchCategories();
    };

    // Calculate Stats
    const totalProducts = products.length;
    const totalItems = products.reduce((sum, p) => sum + Number(p.quantity), 0);
    const totalValue = products.reduce((sum, p) => sum + (Number(p.price) * Number(p.quantity)), 0);
    const lowStockCount = products.filter(p => p.quantity > 0 && p.quantity < 10).length;

    // Product descriptions mapping
    const getProductDescription = (product) => {
        const descriptions = {
            'Wireless Mouse': 'Ergonomic wireless mouse with USB receiver',
            'Mechanical Keyboard': 'RGB backlit mechanical keyboard with blue switches',
            'USB-C Hub': '7-in-1 USB-C hub with HDMI and SD card reader',
            'Monitor Stand': 'Adjustable monitor stand with cable management'
        };
        return descriptions[product.name] || product.description || '';
    };

    // Category color mapping (purple theme)
    const getCategoryColor = (category) => {
        const colors = {
            'Electronics': 'bg-purple-900/50 text-purple-400 border border-purple-700/50',
            'Accessories': 'bg-purple-900/50 text-purple-400 border border-purple-700/50',
            'Furniture': 'bg-purple-900/50 text-purple-400 border border-purple-700/50',
            'Clothing': 'bg-purple-900/50 text-purple-400 border border-purple-700/50',
        };
        return colors[category] || 'bg-gray-800 text-gray-400 border border-gray-700';
    };

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-400 mb-2">Total Products</p>
                            <h3 className="text-4xl font-bold text-white">{totalProducts}</h3>
                        </div>
                        <div className="bg-gray-700 p-3 rounded-xl">
                            <FiBox className="text-white text-xl" />
                        </div>
                    </div>
                </div>
                <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-400 mb-2">Total Items</p>
                            <h3 className="text-4xl font-bold text-white">{totalItems}</h3>
                        </div>
                        <div className="bg-gray-700 p-3 rounded-xl">
                            <FiPackage className="text-white text-xl" />
                        </div>
                    </div>
                </div>
                <div className="bg-purple-950/40 p-6 rounded-2xl border border-purple-800/50">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-purple-300 mb-2">Inventory Value</p>
                            <h3 className="text-4xl font-bold text-purple-400">${totalValue.toFixed(2)}</h3>
                        </div>
                        <div className="bg-purple-900/50 p-3 rounded-xl">
                            <FiDollarSign className="text-purple-400 text-xl" />
                        </div>
                    </div>
                </div>
                <div className="bg-red-950/40 p-6 rounded-2xl border border-red-800/50">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-red-300 mb-2">Low Stock</p>
                            <h3 className="text-4xl font-bold text-red-400">{lowStockCount}</h3>
                        </div>
                        <div className="bg-red-900/50 p-3 rounded-xl">
                            <FiAlertTriangle className="text-red-400 text-xl" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-96">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-11 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Content - Table */}
            {loading ? (
                <div className="bg-gray-800 rounded-2xl border border-gray-700 p-12 text-center">
                    <p className="text-gray-400">Loading products...</p>
                </div>
            ) : products.length === 0 ? (
                <div className="bg-gray-800 rounded-2xl border border-gray-700 p-12 text-center">
                    <h3 className="text-lg font-semibold text-white mb-2">No products found</h3>
                    <p className="text-gray-400 mb-6">Get started by adding your first product to the inventory.</p>
                    <button
                        onClick={handleAdd}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-xl inline-flex items-center gap-2 text-sm font-medium transition-colors shadow-sm"
                    >
                        <FiPlus /> Add Product
                    </button>
                </div>
            ) : (
                <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-900/50 border-b border-gray-700">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Product
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Category
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Price
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Stock
                                </th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-750 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-semibold text-white">{product.name}</div>
                                        <div className="text-sm text-gray-400 mt-0.5">{getProductDescription(product)}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-lg ${getCategoryColor(product.category)}`}>
                                            {product.category || 'Uncategorized'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-white font-medium">${Number(product.price).toFixed(2)}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            {product.quantity < 10 ? (
                                                <FiTrendingDown className="text-red-400 text-sm" />
                                            ) : (
                                                <FiTrendingUp className="text-green-400 text-sm" />
                                            )}
                                            <span className={`text-sm font-semibold ${product.quantity < 10 ? 'text-red-400' : 'text-green-400'
                                                }`}>
                                                {product.quantity}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <FiEdit2 className="text-lg" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <FiTrash2 className="text-lg" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <ProductForm
                    product={editingProduct || {}}
                    onSave={handleSave}
                    onCancel={() => setIsModalOpen(false)}
                />
            )}
        </div>
    );
};

export default ProductList;
