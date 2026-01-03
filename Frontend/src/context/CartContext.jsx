import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  // 1. Load Data from LocalStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // 2. Save Data to LocalStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // --- CART FUNCTIONS ---
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // --- ORDER FUNCTIONS ---
  const placeOrder = (orderDetails) => {
    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: orderDetails?.total || cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      shipping: orderDetails?.shipping || 0,
      status: 'Processing', // Default status
      method: orderDetails?.paymentMethod || 'Card' 
    };
    
    setOrders((prev) => [newOrder, ...prev]); 
    setCart([]); 
  };

  // NEW: FUNCTION TO CANCEL ORDER
  const cancelOrder = (orderId) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order.id === orderId 
          ? { ...order, status: 'Cancelled' } // Update status to Cancelled
          : order
      )
    );
  };

  return (
    // Add cancelOrder to the value object below
    <CartContext.Provider value={{ cart, orders, addToCart, removeFromCart, placeOrder, cancelOrder }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);