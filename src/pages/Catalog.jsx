import { SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/storeContextCore';
import { normalizeText } from '../utils/formatters';

export default function Catalog({ goTo }) {
  const { products, categories } = useStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    const result = products.filter((product) => {
      const matchesQuery = normalizeText(`${product.name} ${product.description}`).includes(q);
      const matchesCategory = category === 'all' || product.category_id === category;
      return matchesQuery && matchesCategory;
    });

    return [...result].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'stock') return b.stock - a.stock;
      return Number(b.featured) - Number(a.featured);
    });
  }, [products, query, category, sort]);

  return (
    <section className="container-app py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">Catalogo</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Productos y disponibilidad</h1>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[720px]">
          <input className="input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar producto" />
          <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">Todas las categorias</option>
            {categories.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
          <select className="input" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Destacados</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
            <option value="stock">Mas stock</option>
          </select>
        </div>
      </div>

      <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
        <SlidersHorizontal size={17} />
        {filtered.length} productos encontrados
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} goTo={goTo} />
        ))}
      </div>
    </section>
  );
}
