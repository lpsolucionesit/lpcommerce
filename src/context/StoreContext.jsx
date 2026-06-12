import { useEffect, useState } from 'react';
import { deliveryZones, demoOrders, products as initialProducts, categories as initialCategories } from '../data/catalog';
import { StoreContext } from './storeContextCore';

const demoUser = {
  id: 'demo-user',
  name: 'Cliente Demo',
  email: 'cliente@demo.com',
  phone: '+54 9 11 1234-5678',
  address: 'Av. Corrientes 1234, CABA',
};

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light';
  return localStorage.getItem('theme') || 'light';
};

export function StoreProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [products, setProducts] = useState(initialProducts);
  const [categories, setCategories] = useState(initialCategories);
  const [zones, setZones] = useState(deliveryZones);
  const [orders, setOrders] = useState(demoOrders);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(demoUser);
  const [selectedZoneId, setSelectedZoneId] = useState(deliveryZones[0].id);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const selectedZone = zones.find((zone) => zone.id === selectedZoneId) || zones[0];

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cart.length > 0 ? selectedZone?.price || 0 : 0;
  const total = subtotal + shipping;

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product, quantity = 1) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item,
        );
      }
      return [...current, { ...product, quantity: Math.min(quantity, product.stock) }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((current) => current.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const clearCart = () => setCart([]);

  const login = ({ email, name }) => {
    setUser((current) => ({
      ...current,
      email,
      name: name || email.split('@')[0],
    }));
  };

  const updateProfile = (profile) => setUser((current) => ({ ...current, ...profile }));

  const createProduct = (product) => {
    setProducts((current) => [
      {
        ...product,
        id: `p-${Date.now()}`,
        gallery: product.gallery?.length ? product.gallery : [product.image_url],
        stock: Number(product.stock),
        price: Number(product.price),
        created_at: new Date().toISOString(),
      },
      ...current,
    ]);
  };

  const updateProduct = (productId, updates) => {
    setProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, ...updates, price: Number(updates.price), stock: Number(updates.stock) }
          : product,
      ),
    );
  };

  const deleteProduct = (productId) => {
    setProducts((current) => current.filter((product) => product.id !== productId));
  };

  const createCategory = (name) => {
    setCategories((current) => [
      ...current,
      { id: name.toLowerCase().replace(/\s+/g, '-'), name, image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=900&q=80' },
    ]);
  };

  const updateZone = (zoneId, updates) => {
    setZones((current) =>
      current.map((zone) => (zone.id === zoneId ? { ...zone, ...updates, price: Number(updates.price) } : zone)),
    );
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((current) =>
      current.map((order) => (order.id === orderId ? { ...order, order_status: status } : order)),
    );
  };

  const placeOrder = ({ deliveryAddress, paymentStatus = 'Pendiente' }) => {
    const order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      user_id: user.id,
      total,
      delivery_address: deliveryAddress,
      payment_status: paymentStatus,
      order_status: 'Pendiente',
      created_at: new Date().toISOString().slice(0, 10),
      items: cart.length,
      products: cart,
    };
    setOrders((current) => [order, ...current]);
    return order;
  };

  const value = {
    theme,
    setTheme,
    products,
    categories,
    zones,
    orders,
    cart,
    cartCount,
    user,
    selectedZone,
    selectedZoneId,
    setSelectedZoneId,
    subtotal,
    shipping,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    login,
    updateProfile,
    createProduct,
    updateProduct,
    deleteProduct,
    createCategory,
    updateZone,
    updateOrderStatus,
    placeOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
