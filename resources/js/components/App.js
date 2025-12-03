import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import ProductList from './ProductList';
import { FiBox, FiPlus } from 'react-icons/fi';

function App() {
    const [triggerAddProduct, setTriggerAddProduct] = useState(0);

    const handleAddProduct = () => {
        setTriggerAddProduct(prev => prev + 1);
    };

    return (
        <div className="min-h-screen bg-gray-900 font-sans text-white">
            {/* Header */}
            <header className="bg-black border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-purple-900/50">
                            <FiBox className="text-white text-2xl" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white leading-none">Inventory</h1>
                            <p className="text-sm text-gray-400 mt-1">Manage your products</p>
                        </div>
                    </div>
                    <button
                        onClick={handleAddProduct}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-semibold transition-colors shadow-lg shadow-purple-900/30"
                    >
                        <FiPlus className="text-lg" /> Add Product
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <ProductList triggerAdd={triggerAddProduct} />
            </main>

            <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
                <p className="text-sm text-gray-500 flex justify-end items-center gap-2">
                </p>
            </footer>
        </div>
    );
}

export default App;

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
