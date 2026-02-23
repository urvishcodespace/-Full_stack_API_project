import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users, FileText, Settings, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const AdminSidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
        { name: 'Products', icon: ShoppingBag, path: '/admin/products' },
        { name: 'Orders', icon: FileText, path: '/admin/orders' },
        { name: 'Users', icon: Users, path: '/admin/users' },
        { name: 'Settings', icon: Settings, path: '/admin/settings' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 glass border-r border-white/5 p-6 flex flex-col pt-32">
            <div className="flex-1 space-y-2">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link key={item.path} to={item.path}>
                            <motion.div
                                whileHover={{ x: 5 }}
                                className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${isActive ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'text-secondary hover:text-white hover:bg-white/5'}`}
                            >
                                <item.icon size={20} />
                                <span className="font-bold">{item.name}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="active-pill"
                                        className="ml-auto w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_white]"
                                    />
                                )}
                            </motion.div>
                        </Link>
                    );
                })}
            </div>

            <button 
                onClick={handleLogout}
                className="flex items-center gap-4 px-6 py-4 rounded-2xl text-red-500 hover:bg-red-500/10 transition-all mt-auto border border-red-500/20"
            >
                <LogOut size={20} />
                <span className="font-bold">Logout</span>
            </button>
        </aside>
    );
};

export default AdminSidebar;
