import React, { useState, useEffect } from 'react';
import { FiX, FiBox, FiDollarSign, FiHash, FiTag } from 'react-icons/fi';
import api from '../api';

const ProductForm = ({ product, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        quantity: '',
        category: '',
    });

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/api/products/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        if (product && product.id) {
            setFormData({
                name: product.name,
                description: product.description || '',
                price: product.price,
                quantity: product.quantity,
                category: product.category || '',
            });
        }
    }, [product]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = product.id ? `/api/products/${product.id}` : '/api/products';

        try {
            let response;
            if (product.id) {
                response = await api.put(url, formData);
            } else {
                response = await api.post(url, formData);
            }
            onSave();
        } catch (error) {
            console.error('Error saving product:', error);
            alert('Failed to save product');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            <div className="bg-gray-900 rounded-2xl border border-gray-700 w-full max-w-lg overflow-hidden shadow-2xl">
                {/* Header */}
                <div className="bg-gray-800 px-6 py-5 border-b border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-600 p-2 rounded-lg">
                            <FiBox className="text-white text-lg" />
                        </div>
                        <h2 className="text-xl font-bold text-white">
                            {product.id ? 'Edit Product' : 'Add New Product'}
                        </h2>
                    </div>
                    <button
                        onClick={onCancel}
                        className="text-gray-400 hover:text-white hover:bg-gray-700 p-2 rounded-lg transition-colors"
                    >
                        <FiX className="text-xl" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    {/* Product Name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                            Product Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter product name"
                            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                            Description
                        </label>
                        <textarea
                            name="description"
                            rows="3"
                            placeholder="Enter product description"
                            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Price and Quantity */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2 flex items-center gap-1">
                                <FiDollarSign className="text-base" /> Price
                            </label>
                            <input
                                type="number"
                                name="price"
                                step="0.01"
                                placeholder="0"
                                className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                value={formData.price}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2 flex items-center gap-1">
                                <FiHash className="text-base" /> Quantity
                            </label>
                            <input
                                type="number"
                                name="quantity"
                                placeholder="0"
                                className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2 flex items-center gap-1">
                            <FiTag className="text-base" /> Category
                        </label>
                        <input
                            type="text"
                            name="category"
                            placeholder="Enter category"
                            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                            value={formData.category}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            className="flex-1 px-6 py-3 bg-gray-800 text-gray-300 font-semibold rounded-xl hover:bg-gray-700 transition-colors border border-gray-700"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors shadow-lg shadow-purple-900/30"
                        >
                            {product.id ? 'Save Changes' : 'Add Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
