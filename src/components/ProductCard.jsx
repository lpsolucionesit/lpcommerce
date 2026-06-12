import { Plus, Star } from 'lucide-react';
import { useStore } from '../context/storeContextCore';
import { formatCurrency } from '../utils/formatters';

export default function ProductCard({ product, goTo }) {
  const { addToCart, categories } = useStore();
  const category = categories.find((item) => item.id === product.category_id);
  const hasStock = product.stock > 0;

  return (
    <article className="group overflow-hidden rounded-md border border-neutral-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-glow dark:border-neutral-800 dark:bg-neutral-900">
      <button className="block w-full text-left" onClick={() => goTo('product', { productId: product.id })}>
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          {product.offer && (
            <span className="absolute left-3 top-3 rounded-md bg-amber-400 px-2 py-1 text-xs font-bold text-neutral-950">
              -{product.discount}%
            </span>
          )}
          {product.featured && (
            <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-md bg-white/90 text-teal-700 dark:bg-neutral-950/90">
              <Star size={16} fill="currentColor" />
            </span>
          )}
        </div>
      </button>
      <div className="space-y-4 p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">{category?.name}</p>
          <h3 className="mt-1 line-clamp-2 min-h-12 text-base font-bold">{product.name}</h3>
          <p className="mt-2 line-clamp-2 min-h-10 text-sm text-neutral-500 dark:text-neutral-400">{product.description}</p>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xl font-extrabold">{formatCurrency(product.price)}</p>
            <p className={`text-xs font-semibold ${hasStock ? 'text-emerald-600' : 'text-red-500'}`}>
              {hasStock ? `${product.stock} en stock` : 'Sin stock'}
            </p>
          </div>
          <button className="btn-primary px-3" disabled={!hasStock} onClick={() => addToCart(product)}>
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
