import { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]); // <--- NEW: Stores Order History

  // Add to Cart
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Remove from Cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Update Quantity
  const updateQuantity = (id, amount) => {
    setCart((prev) => prev.map(item => {
        if (item.id === id) {
            return { ...item, quantity: Math.max(1, item.quantity + amount) };
        }
        return item;
    }));
  };

  // --- NEW: Place Order Function ---
  const placeOrder = () => {
    if (cart.length === 0) return;

    const newOrder = cart.map(item => ({
        ...item,
        orderId: `OD${Date.now()}${Math.floor(Math.random() * 1000)}`, // Generate unique Order ID
        status: "Ordered", 
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        deliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), // +5 days
        timeline: [
            { status: "Ordered", date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), completed: true },
            { status: "Packed", date: "", completed: false },
            { status: "Shipped", date: "", completed: false },
            { status: "Delivered", date: "", completed: false },
        ]
    }));

    setOrders((prev) => [...newOrder, ...prev]); // Add new items to top of history
    setCart([]); // Clear the cart
    toast.success("Order Placed Successfully!");
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, orders, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
};