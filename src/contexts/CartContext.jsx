import { createContext, useContext, useState, useEffect } from 'react';
import { createOrder } from '../services/fakestore';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('archive_cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      let updated;
      if (existing) {
        updated = prev.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        updated = [...prev, { ...product, qty: 1 }];
      }
      localStorage.setItem('archive_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromCart = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    localStorage.setItem('archive_cart', JSON.stringify(updated));
  };

  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    const updated = cart.map(item => 
      item.id === id ? { ...item, qty } : item
    );
    setCart(updated);
    localStorage.setItem('archive_cart', JSON.stringify(updated));
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  };

  const checkout = async (customerName, customerEmail, userId = 1) => {
    setIsCheckingOut(true);
    
    try {
      const orderData = {
        userId: userId,
        customerName,
        customerEmail,
        products: cart,
        total: getTotal(),
        date: new Date().toISOString()
      };
      
      const result = await createOrder(orderData);
      
      if (result.success) {
        setCart([]);
        localStorage.removeItem('archive_cart');
        return { success: true, orderId: result.orderId };
      } else {
        return { success: false, error: 'Order failed' };
      }
    } catch (error) {
      console.error('Checkout error:', error);
      return { success: false, error: error.message };
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      getTotal,
      checkout,
      isCheckingOut,
      itemCount: cart.reduce((sum, i) => sum + i.qty, 0)
    }}>
      {children}
    </CartContext.Provider>
  );
};