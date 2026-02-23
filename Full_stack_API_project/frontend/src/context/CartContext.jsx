import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(JSON.parse(localStorage.getItem('cartItems')) || []);
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, qty = 1, size) => {
        const existItem = cartItems.find((x) => x.product === product._id && x.size === size);
        if (existItem) {
            setCartItems(cartItems.map((x) =>
                x.product === product._id && x.size === size ? { ...x, qty: x.qty + qty } : x
            ));
        } else {
            setCartItems([...cartItems, {
                product: product._id,
                name: product.name,
                image: product.images[0],
                price: product.price,
                stock: product.stock,
                size,
                qty
            }]);
        }
        setIsCartOpen(true);
    };

    const removeFromCart = (id, size) => {
        setCartItems(cartItems.filter((x) => !(x.product === id && x.size === size)));
    };

    const updateQty = (id, size, qty) => {
        setCartItems(cartItems.map((x) =>
            x.product === id && x.size === size ? { ...x, qty: Number(qty) } : x
        ));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    return (
        <CartContext.Provider value={{
            cartItems, isCartOpen, setIsCartOpen, addToCart, removeFromCart, updateQty, clearCart, cartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
