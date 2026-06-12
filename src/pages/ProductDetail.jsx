import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/storeContextCore';
import { formatCurrency } from '../utils/formatters';

export default function ProductDetail({ product, goTo }) {
  const { addToCart, categories } = useStore();
  const [activeImage, setActiveImage] = useState(product?.image_url);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <section className="container-app py-20">
        <h1 className="text-2xl font-extrabold">Producto no encontrado</h1>
        <button className="btn-primary mt-5" onClick={() => goTo('catalog')}>Volver al catalogo</button>
      </section>
    );
  }

  const category = categories.find((item) => item.id === product.category_id);

  return (
    <section className="container-app grid gap-10 py-10 lg:grid-cols-[1fr_0.9fr]">
      <div>
        <img src={activeImage || product.image_url} alt={product.name} className="aspect-square w-full rounded-md object-cover shadow-soft" />
        <div className="mt-4 grid grid-cols-4 gap-3">
          {product.gallery.map((image) => (
            <button key={image} onClick={() => setActiveImage(image)} className="overflow-hidden rounded-md border border-neutral-200 dark:border-neutral-800">
              <img src={image} alt="" className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">{category?.name}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{product.name}</h1>
        <p className="mt-4 text-neutral-600 dark:text-neutral-300">{product.description}</p>
        <p className="mt-6 text-4xl font-extrabold">{formatCurrency(product.price)}</p>
        <p className={`mt-2 text-sm font-bold ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
          {product.stock > 0 ? `${product.stock} unidades disponibles` : 'Sin stock disponible'}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <div className="flex h-12 items-center rounded-md border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <button className="grid h-12 w-12 place-items-center" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Restar cantidad">
              <Minus size={18} />
            </button>
            <span className="w-10 text-center font-bold">{quantity}</span>
            <button className="grid h-12 w-12 place-items-center" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} aria-label="Sumar cantidad">
              <Plus size={18} />
            </button>
          </div>
          <button className="btn-primary h-12 flex-1 sm:flex-none" onClick={() => addToCart(product, quantity)}>
            <ShoppingCart size={18} />
            Agregar al carrito
          </button>
        </div>
      </div>
    </section>
  );
}
