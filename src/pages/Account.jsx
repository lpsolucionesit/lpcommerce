import { PackageCheck, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/storeContextCore';
import { formatCurrency } from '../utils/formatters';

export default function Account() {
  const { user, updateProfile, login, orders } = useStore();
  const [mode, setMode] = useState('profile');
  const [form, setForm] = useState(user);

  const submit = (event) => {
    event.preventDefault();
    updateProfile(form);
  };

  const authSubmit = (event) => {
    event.preventDefault();
    login({ email: form.email, name: form.name });
  };

  return (
    <section className="container-app py-10">
      <div className="mb-6 flex flex-wrap gap-2">
        <button className={mode === 'profile' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('profile')}>
          <UserRound size={18} /> Perfil
        </button>
        <button className={mode === 'auth' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('auth')}>
          Registro / Login
        </button>
        <button className={mode === 'orders' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('orders')}>
          <PackageCheck size={18} /> Historial
        </button>
      </div>

      {mode !== 'orders' ? (
        <form className="surface grid max-w-2xl gap-4 rounded-md p-5" onSubmit={mode === 'auth' ? authSubmit : submit}>
          <h1 className="text-2xl font-extrabold">{mode === 'auth' ? 'Acceso de usuario' : 'Perfil y direccion de entrega'}</h1>
          <input className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Nombre" />
          <input className="input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" />
          <input className="input" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Telefono" />
          <textarea className="input min-h-24" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} placeholder="Direccion" />
          <button className="btn-primary w-fit">{mode === 'auth' ? 'Entrar en modo demo' : 'Guardar perfil'}</button>
        </form>
      ) : (
        <div className="grid gap-4">
          <h1 className="text-2xl font-extrabold">Historial de pedidos</h1>
          {orders.map((order) => (
            <div key={order.id} className="surface grid gap-3 rounded-md p-5 md:grid-cols-5 md:items-center">
              <div className="md:col-span-2">
                <p className="font-extrabold">{order.id}</p>
                <p className="text-sm text-neutral-500">{order.delivery_address}</p>
              </div>
              <p className="font-bold">{formatCurrency(order.total)}</p>
              <p className="rounded-md bg-amber-50 px-3 py-2 text-sm font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-200">{order.payment_status}</p>
              <p className="rounded-md bg-teal-50 px-3 py-2 text-sm font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-200">{order.order_status}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
