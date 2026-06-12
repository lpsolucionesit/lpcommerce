import { Menu, Search, ShoppingCart, Store, UserRound, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useStore } from '../context/storeContextCore';

const navItems = [
  { id: 'home', label: 'Inicio' },
  { id: 'catalog', label: 'Catalogo' },
  { id: 'account', label: 'Cuenta' },
  { id: 'admin', label: 'Admin' },
];

export default function Header({ route, goTo }) {
  const { cartCount, products } = useStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    return products
      .filter((product) => product.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 4);
  }, [products, query]);

  const navigate = (name, payload) => {
    goTo(name, payload);
    setOpen(false);
    setQuery('');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-stone-50/90 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="container-app flex h-20 items-center justify-between gap-4">
        <button className="flex items-center gap-3" onClick={() => navigate('home')} aria-label="Ir al inicio">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-teal-600 text-white shadow-glow">
            <Store size={23} />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-lg font-extrabold tracking-tight">MarketPro</span>
            <span className="block text-xs font-medium text-neutral-500 dark:text-neutral-400">Commerce demo</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                route === item.id
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                  : 'text-neutral-600 hover:bg-white hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="relative hidden flex-1 items-center md:flex lg:max-w-sm">
          <Search className="absolute left-3 text-neutral-400" size={18} />
          <input
            className="input pl-10"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar productos"
          />
          {suggestions.length > 0 && (
            <div className="surface absolute left-0 right-0 top-12 overflow-hidden rounded-md">
              {suggestions.map((product) => (
                <button
                  key={product.id}
                  className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-stone-100 dark:hover:bg-neutral-800"
                  onClick={() => navigate('product', { productId: product.id })}
                >
                  <img src={product.image_url} alt="" className="h-10 w-10 rounded-md object-cover" />
                  <span className="font-medium">{product.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button className="btn-secondary hidden sm:inline-flex" onClick={() => navigate('account')} aria-label="Abrir cuenta">
            <UserRound size={18} />
            Perfil
          </button>
          <button className="btn-primary relative" onClick={() => navigate('cart')} aria-label="Abrir carrito">
            <ShoppingCart size={18} />
            <span className="hidden sm:inline">Carrito</span>
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-amber-400 px-1 text-xs font-bold text-neutral-950">
                {cartCount}
              </span>
            )}
          </button>
          <button className="btn-secondary lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Abrir menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="container-app pb-4 lg:hidden">
          <div className="surface grid gap-2 rounded-md p-3">
            {navItems.map((item) => (
              <button key={item.id} className="rounded-md px-3 py-3 text-left text-sm font-semibold" onClick={() => navigate(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
