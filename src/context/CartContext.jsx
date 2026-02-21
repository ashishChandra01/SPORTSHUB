import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on initial render
  useEffect(() => {
    const saved = localStorage.getItem("SPORTSHUB_cart");
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch (error) {
        console.error("Error loading cart from localStorage:", error);
        setCart([]);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("SPORTSHUB_cart", JSON.stringify(cart));
  }, [cart]);

  // Add item to cart
  const addToCart = (product, quantity = 1, selectedColor = '', selectedSize = '') => {
    setCart(prev => {
      const exists = prev.find(item => 
        item.id === product.id && 
        item.selectedColor === selectedColor && 
        item.selectedSize === selectedSize
      );
      
      if (exists) {
        return prev.map(item =>
          item.id === product.id && 
          item.selectedColor === selectedColor && 
          item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { 
        ...product, 
        quantity, 
        selectedColor, 
        selectedSize,
        shipping: product.shipping || Math.floor(Math.random() * 500) + 99
      }];
    });
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Update quantity of item in cart
  const updateQuantity = (id, quantity) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);
  };

  // Get cart count
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Get cart total
  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  // Get shipping total
  const getShippingTotal = () => {
    return cart.reduce((sum, item) => sum + (item.shipping || 0), 0);
  };

  // Get tax total (18% GST)
  const getTaxTotal = () => {
    return getCartTotal() * 0.18;
  };

  // Get grand total
  const getGrandTotal = () => {
    return getCartTotal() + getShippingTotal() + getTaxTotal();
  };

  return (
    <CartContext.Provider
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart,
        cartCount,
        getCartTotal,
        getShippingTotal,
        getTaxTotal,
        getGrandTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);