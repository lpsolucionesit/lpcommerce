import { useMemo, useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { useStore } from './context/storeContextCore';
import Header from './components/Header';
import FloatingActions from './components/FloatingActions';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Account from './pages/Account';
import Admin from './pages/Admin';
import PaymentConfirmation from './pages/PaymentConfirmation';

function RouterView() {
  const [route, setRoute] = useState({ name: 'home' });
  const { products } = useStore();

  const currentProduct = useMemo(
    () => products.find((product) => product.id === route.productId),
    [products, route.productId],
  );

  const goTo = (name, payload = {}) => {
    setRoute({ name, ...payload });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pages = {
    home: <Home goTo={goTo} />,
    catalog: <Catalog goTo={goTo} />,
    product: <ProductDetail product={currentProduct} goTo={goTo} />,
    cart: <Cart goTo={goTo} />,
    account: <Account />,
    admin: <Admin />,
    payment: <PaymentConfirmation status={route.status} orderId={route.orderId} goTo={goTo} />,
  };

  return (
    <div className="min-h-screen bg-stone-50 text-neutral-950 transition-colors dark:bg-neutral-950 dark:text-neutral-50">
      <Header route={route.name} goTo={goTo} />
      <main>{pages[route.name] || pages.home}</main>
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <RouterView />
    </StoreProvider>
  );
}
