import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Package } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        brand: '',
        price: '',
        description: '',
        category: '',
        sizes: '',
        stock: '',
        images: ''
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/products');
            setProducts(data.products || data || []);
        } catch (error) {
            toast.error('Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const productData = {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
                sizes: formData.sizes.split(',').map(s => s.trim()).filter(s => s),
                images: formData.images.split(',').map(img => img.trim()).filter(img => img)
            };

            if (editingProduct) {
                await api.put(`/products/${editingProduct._id}`, productData);
                toast.success('Product updated successfully');
            } else {
                await api.post('/products', productData);
                toast.success('Product created successfully');
            }

            setShowModal(false);
            setEditingProduct(null);
            setFormData({
                name: '', brand: '', price: '', description: '', category: '',
                sizes: '', stock: '', images: ''
            });
            fetchProducts();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to save product');
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name || '',
            brand: product.brand || '',
            price: product.price || '',
            description: product.description || '',
            category: product.category || '',
            sizes: product.sizes?.join(', ') || '',
            stock: product.stock || '',
            images: product.images?.join(', ') || ''
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            toast.success('Product deleted successfully');
            fetchProducts();
        } catch (error) {
            toast.error('Failed to delete product');
        }
    };

    const filteredProducts = products.filter(p =>
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="ml-64 p-12 min-h-screen bg-background relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-accent/5 blur-[120px] -z-10" />

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16 pt-20">
                <div>
                    <span className="text-accent font-black tracking-[0.4em] uppercase text-[10px] mb-2 block">Products</span>
                    <h1 className="text-6xl font-black tracking-tighter italic uppercase">Product <span className="gradient-text">Inventory</span></h1>
                    <p className="text-secondary font-medium mt-2">Manage the collection of items available in the store.</p>
                </div>

                <button
                    onClick={() => {
                        setEditingProduct(null);
                        setFormData({
                            name: '', brand: '', price: '', description: '', category: '',
                            sizes: '', stock: '', images: ''
                        });
                        setShowModal(true);
                    }}
                    className="bg-white text-black px-10 py-5 rounded-[2rem] font-black flex items-center gap-4 hover:scale-105 transition-all shadow-2xl shadow-white/10 uppercase text-xs tracking-[0.2em]"
                >
                    <Plus size={20} /> Add New Product
                </button>

            </header>

            <div className="glass p-8 rounded-[2.5rem] mb-12 flex items-center gap-6 border-white/5">
                <Search className="text-secondary" size={24} />
                <input
                    type="text"
                    placeholder="SEARCH PRODUCTS BY NAME OR BRAND..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-transparent outline-none font-bold text-lg placeholder:opacity-20"
                />
            </div>


            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
                    {[1, 2, 3].map(i => <div key={i} className="h-96 glass rounded-[4rem] animate-pulse" />)}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map((product, idx) => (
                        <motion.div
                            key={product._id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.03 }}
                            className="glass p-8 rounded-[3.5rem] border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden flex flex-col h-full"
                        >
                            <div className="w-full aspect-square rounded-[2.5rem] overflow-hidden mb-8 glass bg-white/[0.02] border-white/5 relative">
                                {product.images?.[0] ? (
                                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1s] group-hover:scale-110" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <Package size={64} className="opacity-10" />
                                    </div>
                                )}
                                <div className="absolute top-4 right-4 glass px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest bg-black/40">
                                    {product.stock} IN STOCK
                                </div>
                            </div>

                            <div className="flex-1 space-y-2 mb-8">
                                <div className="flex justify-between items-start">
                                    <p className="text-accent font-black text-[10px] uppercase tracking-[0.3em]">{product.brand}</p>
                                    <p className="text-secondary font-black text-[9px] uppercase tracking-widest opacity-40">{product.category}</p>
                                </div>
                                <h3 className="font-black text-2xl tracking-tighter uppercase leading-none">{product.name}</h3>
                                <p className="text-3xl font-black gradient-text">₹{product.price.toLocaleString()}</p>
                            </div>

                            <div className="flex gap-3 mt-auto">
                                <button
                                    onClick={() => handleEdit(product)}
                                    className="flex-1 bg-white/5 hover:bg-white hover:text-black p-5 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all"
                                >
                                    <Edit size={16} /> EDIT PRODUCT
                                </button>

                                <button
                                    onClick={() => handleDelete(product._id)}
                                    className="p-5 rounded-2xl bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all border border-red-500/20"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}


            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass p-8 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <h2 className="text-3xl font-black mb-6">
                            {editingProduct ? 'Edit Product' : 'Add Product'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-black uppercase tracking-widest text-secondary mb-2 block">Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-accent"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-black uppercase tracking-widest text-secondary mb-2 block">Brand</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.brand}
                                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-accent"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-black uppercase tracking-widest text-secondary mb-2 block">Price</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-accent"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-black uppercase tracking-widest text-secondary mb-2 block">Stock</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-accent"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase tracking-widest text-secondary mb-2 block">Category</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-accent"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase tracking-widest text-secondary mb-2 block">Description</label>
                                <textarea
                                    required
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-accent min-h-[100px]"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase tracking-widest text-secondary mb-2 block">Sizes (comma separated)</label>
                                <input
                                    type="text"
                                    value={formData.sizes}
                                    onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                                    placeholder="S, M, L, XL"
                                    className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-accent"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase tracking-widest text-secondary mb-2 block">Images (comma separated URLs)</label>
                                <input
                                    type="text"
                                    value={formData.images}
                                    onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                                    placeholder="https://image1.com, https://image2.com"
                                    className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-accent"
                                />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button
                                    type="submit"
                                    className="flex-1 bg-accent text-white py-3 rounded-xl font-black hover:scale-105 transition-all"
                                >
                                    {editingProduct ? 'Update Product' : 'Create Product'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        setEditingProduct(null);
                                    }}
                                    className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-xl font-black transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;

