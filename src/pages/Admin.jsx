import { Edit3, PackagePlus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/storeContextCore';
import { formatCurrency } from '../utils/formatters';

const orderStatuses = ['Pendiente', 'Preparando pedido', 'Enviado', 'Entregado', 'Cancelado'];

const emptyProduct = {
  name: '',
  description: '',
  price: 0,
  image_url: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=900&q=80',
  category_id: 'almacen',
  stock: 0,
  featured: false,
  offer: false,
  discount: 0,
};

export default function Admin() {
  const {
    products,
    categories,
    orders,
    zones,
    createProduct,
    updateProduct,
    deleteProduct,
    createCategory,
    updateZone,
    updateOrderStatus,
  } = useStore();
  const [tab, setTab] = useState('products');
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [categoryName, setCategoryName] = useState('');

  const saveProduct = (event) => {
    event.preventDefault();
    if (editingId) {
      updateProduct(editingId, form);
      setEditingId(null);
    } else {
      createProduct(form);
    }
    setForm(emptyProduct);
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setForm(product);
  };

  return (
    <section className="container-app py-10">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">Administrador</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Gestion comercial</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ['products', 'Productos'],
            ['categories', 'Categorias'],
            ['delivery', 'Delivery'],
            ['orders', 'Pedidos'],
          ].map(([id, label]) => (
            <button key={id} className={tab === id ? 'btn-primary' : 'btn-secondary'} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'products' && (
        <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
          <form className="surface grid h-fit gap-4 rounded-md p-5" onSubmit={saveProduct}>
            <h2 className="flex items-center gap-2 text-xl font-extrabold">
              <PackagePlus size={20} /> {editingId ? 'Editar producto' : 'Crear producto'}
            </h2>
            <input className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Nombre" required />
            <textarea className="input min-h-24" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Descripcion" required />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input" type="number" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} placeholder="Precio" />
              <input className="input" type="number" value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} placeholder="Stock" />
            </div>
            <select className="input" value={form.category_id} onChange={(event) => setForm({ ...form, category_id: event.target.value })}>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
            <input className="input" value={form.image_url} onChange={(event) => setForm({ ...form, image_url: event.target.value })} placeholder="URL o ruta de imagen Supabase Storage" />
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.checked })} />
              Producto destacado
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={form.offer} onChange={(event) => setForm({ ...form, offer: event.target.checked })} />
              Oferta activa
            </label>
            <button className="btn-primary"><Save size={18} /> Guardar producto</button>
          </form>

          <div className="grid gap-4">
            {products.map((product) => (
              <div key={product.id} className="surface grid gap-4 rounded-md p-4 md:grid-cols-[90px_1fr_auto] md:items-center">
                <img src={product.image_url} alt={product.name} className="h-24 w-full rounded-md object-cover md:w-24" />
                <div>
                  <h3 className="font-extrabold">{product.name}</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">{product.description}</p>
                  <p className="mt-1 text-sm font-bold">{formatCurrency(product.price)} · Stock {product.stock}</p>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary px-3" onClick={() => editProduct(product)}><Edit3 size={17} /></button>
                  <button className="btn-secondary px-3 text-red-600" onClick={() => deleteProduct(product.id)}><Trash2 size={17} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'categories' && (
        <div className="grid gap-5 lg:grid-cols-[420px_1fr]">
          <form className="surface h-fit rounded-md p-5" onSubmit={(event) => { event.preventDefault(); createCategory(categoryName); setCategoryName(''); }}>
            <h2 className="text-xl font-extrabold">Nueva categoria</h2>
            <input className="input mt-4" value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="Nombre de categoria" required />
            <button className="btn-primary mt-4">Crear categoria</button>
          </form>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div key={category.id} className="surface overflow-hidden rounded-md">
                <img src={category.image} alt={category.name} className="h-36 w-full object-cover" />
                <p className="p-4 font-extrabold">{category.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'delivery' && (
        <div className="grid gap-4 md:grid-cols-3">
          {zones.map((zone) => (
            <div key={zone.id} className="surface rounded-md p-5">
              <h2 className="font-extrabold">{zone.name}</h2>
              <label className="mt-4 block text-sm font-semibold">Precio</label>
              <input className="input mt-2" type="number" value={zone.price} onChange={(event) => updateZone(zone.id, { price: event.target.value })} />
              <label className="mt-4 block text-sm font-semibold">Tiempo estimado</label>
              <input className="input mt-2" value={zone.estimated_time} onChange={(event) => updateZone(zone.id, { estimated_time: event.target.value })} />
            </div>
          ))}
        </div>
      )}

      {tab === 'orders' && (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div key={order.id} className="surface grid gap-4 rounded-md p-5 lg:grid-cols-[1fr_150px_180px_220px] lg:items-center">
              <div>
                <h2 className="font-extrabold">{order.id}</h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{order.created_at} · {order.delivery_address}</p>
              </div>
              <p className="font-extrabold">{formatCurrency(order.total)}</p>
              <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200">{order.payment_status}</p>
              <select className="input" value={order.order_status} onChange={(event) => updateOrderStatus(order.id, event.target.value)}>
                {orderStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
