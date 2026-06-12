import { ArrowRight, BadgePercent, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SectionHeader from '../components/SectionHeader';
import { useStore } from '../context/storeContextCore';
import { formatCurrency } from '../utils/formatters';

export default function Home({ goTo }) {
  const { products, categories } = useStore();
  const featured = products.filter((product) => product.featured).slice(0, 4);
  const offers = products.filter((product) => product.offer).slice(0, 3);

  return (
    <>
      <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
        <div className="container-app grid min-h-[580px] items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex rounded-md bg-teal-50 px-3 py-1 text-sm font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-200">
              Demo ecommerce escalable con Supabase
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Tienda online moderna para vender cualquier producto.
            </h1>
            <p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-300">
              Catalogo, carrito, usuarios, delivery local, pagos preparados y panel administrador en una experiencia lista para presentar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="btn-primary" onClick={() => goTo('catalog')}>
                Ver catalogo <ArrowRight size={18} />
              </button>
              <button className="btn-secondary" onClick={() => goTo('admin')}>
                Abrir admin
              </button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { label: 'Envios locales', Icon: Truck },
                { label: 'Pagos seguros', Icon: ShieldCheck },
                { label: 'Ofertas activas', Icon: BadgePercent },
              ].map(({ label, Icon }) => (
                <div key={label} className="flex items-center gap-3 rounded-md border border-neutral-200 bg-stone-50 p-3 text-sm font-semibold dark:border-neutral-800 dark:bg-neutral-900">
                  <span className="text-teal-700 dark:text-teal-300"><Icon size={19} /></span>
                  {label}
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=85"
              alt="Productos ecommerce"
              className="aspect-[5/4] w-full rounded-md object-cover shadow-soft"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-md bg-white/92 p-4 shadow-soft backdrop-blur dark:bg-neutral-950/88">
              <p className="text-sm font-bold text-neutral-500 dark:text-neutral-400">Venta destacada</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <div>
                  <p className="font-extrabold">{offers[0]?.name}</p>
                  <p className="text-sm text-emerald-600">Stock disponible para entrega hoy</p>
                </div>
                <p className="text-xl font-extrabold">{formatCurrency(offers[0]?.price || 0)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-app py-14">
        <SectionHeader eyebrow="Categorias" title="Compra por rubro" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => goTo('catalog', { categoryId: category.id })}
              className="group relative h-44 overflow-hidden rounded-md text-left shadow-soft"
            >
              <img src={category.image} alt={category.name} className="h-full w-full object-cover transition group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 to-transparent" />
              <span className="absolute bottom-4 left-4 text-lg font-extrabold text-white">{category.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="container-app py-6">
        <SectionHeader
          eyebrow="Destacados"
          title="Productos listos para vender"
          action={<button className="btn-secondary" onClick={() => goTo('catalog')}>Ver todos</button>}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} goTo={goTo} />
          ))}
        </div>
      </section>

      <section className="container-app py-14">
        <div className="grid gap-5 lg:grid-cols-3">
          {offers.map((product) => (
            <div key={product.id} className="surface grid overflow-hidden rounded-md md:grid-cols-[0.9fr_1.1fr] lg:grid-cols-1">
              <img src={product.image_url} alt={product.name} className="h-56 w-full object-cover" />
              <div className="p-5">
                <p className="text-sm font-bold text-amber-600">Oferta -{product.discount}%</p>
                <h3 className="mt-1 text-xl font-extrabold">{product.name}</h3>
                <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">{product.description}</p>
                <button className="btn-primary mt-5" onClick={() => goTo('product', { productId: product.id })}>
                  Comprar ahora
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
