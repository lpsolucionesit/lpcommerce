import { CreditCard, MessageCircle, Minus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/storeContextCore';
import { createMercadoPagoCheckout } from '../services/paymentService';
import { buildCartMessage, buildWhatsappUrl } from '../services/whatsappService';
import { formatCurrency } from '../utils/formatters';

export default function Cart({ goTo }) {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    total,
    zones,
    selectedZone,
    selectedZoneId,
    setSelectedZoneId,
    user,
    placeOrder,
    clearCart,
  } = useStore();
  const [address, setAddress] = useState(user.address);
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!cart.length) return;
    setLoading(true);
    const order = placeOrder({ deliveryAddress: address, paymentStatus: 'Pendiente' });
    const checkout = await createMercadoPagoCheckout(order);
    setLoading(false);
    clearCart();
    goTo('payment', { status: checkout.status, orderId: order.id });
  };

  const whatsappUrl = buildWhatsappUrl(buildCartMessage({ items: cart, total, address, zone: selectedZone }));

  return (
    <section className="container-app grid gap-8 py-10 lg:grid-cols-[1fr_390px]">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Carrito de compras</h1>
        <div className="mt-6 space-y-4">
          {cart.length === 0 && (
            <div className="surface rounded-md p-8 text-center">
              <p className="font-semibold">Tu carrito esta vacio.</p>
              <button className="btn-primary mt-5" onClick={() => goTo('catalog')}>Explorar productos</button>
            </div>
          )}
          {cart.map((item) => (
            <div key={item.id} className="surface flex flex-col gap-4 rounded-md p-4 sm:flex-row sm:items-center">
              <img src={item.image_url} alt={item.name} className="h-28 w-full rounded-md object-cover sm:w-28" />
              <div className="flex-1">
                <h2 className="font-extrabold">{item.name}</h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{formatCurrency(item.price)} por unidad</p>
                <p className="mt-1 text-xs font-semibold text-emerald-600">Stock: {item.stock}</p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 items-center rounded-md border border-neutral-200 dark:border-neutral-800">
                  <button className="grid h-10 w-10 place-items-center" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus size={16} />
                  </button>
                  <span className="w-9 text-center font-bold">{item.quantity}</span>
                  <button className="grid h-10 w-10 place-items-center" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus size={16} />
                  </button>
                </div>
                <button className="grid h-10 w-10 place-items-center rounded-md text-red-500 hover:bg-red-50 dark:hover:bg-red-950" onClick={() => removeFromCart(item.id)}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="surface h-fit rounded-md p-5 lg:sticky lg:top-28">
        <h2 className="text-xl font-extrabold">Resumen</h2>
        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Zona de entrega</span>
            <select className="input" value={selectedZoneId} onChange={(event) => setSelectedZoneId(event.target.value)}>
              {zones.map((zone) => (
                <option key={zone.id} value={zone.id}>
                  {zone.name} - {formatCurrency(zone.price)} - {zone.estimated_time}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Direccion de entrega</span>
            <textarea className="input min-h-24" value={address} onChange={(event) => setAddress(event.target.value)} />
          </label>
          <div className="space-y-2 border-t border-neutral-200 pt-4 text-sm dark:border-neutral-800">
            <div className="flex justify-between"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
            <div className="flex justify-between"><span>Envio</span><strong>{formatCurrency(shipping)}</strong></div>
            <div className="flex justify-between text-lg"><span>Total</span><strong>{formatCurrency(total)}</strong></div>
          </div>
          <button className="btn-primary w-full" disabled={loading || !cart.length} onClick={handlePayment}>
            <CreditCard size={18} />
            {loading ? 'Preparando pago...' : 'Pagar con Mercado Pago'}
          </button>
          <a className="btn-secondary w-full" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={18} />
            Enviar pedido por WhatsApp
          </a>
        </div>
      </aside>
    </section>
  );
}
