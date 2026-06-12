import { CheckCircle2, Clock, XCircle } from 'lucide-react';

const config = {
  Pagado: {
    icon: <CheckCircle2 size={44} />,
    title: 'Pago confirmado',
    text: 'El pedido fue registrado y ya puede pasar a preparacion.',
    color: 'text-emerald-600',
  },
  Pendiente: {
    icon: <Clock size={44} />,
    title: 'Pago pendiente',
    text: 'El pago esta en revision. En modo demo se puede mostrar este estado antes de confirmar.',
    color: 'text-amber-600',
  },
  Rechazado: {
    icon: <XCircle size={44} />,
    title: 'Pago rechazado',
    text: 'No se pudo completar el pago. El cliente puede intentar nuevamente o coordinar por WhatsApp.',
    color: 'text-red-600',
  },
};

export default function PaymentConfirmation({ status = 'Pagado', orderId, goTo }) {
  const state = config[status] || config.Pagado;

  return (
    <section className="container-app grid min-h-[70vh] place-items-center py-16">
      <div className="surface max-w-xl rounded-md p-8 text-center">
        <div className={`mx-auto mb-5 grid h-20 w-20 place-items-center rounded-md bg-stone-100 dark:bg-neutral-800 ${state.color}`}>
          {state.icon}
        </div>
        <h1 className="text-3xl font-extrabold">{state.title}</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-300">{state.text}</p>
        <p className="mt-4 text-sm font-bold text-neutral-500">Pedido: {orderId || 'Demo'}</p>
        <div className="mt-7 flex justify-center gap-3">
          <button className="btn-primary" onClick={() => goTo('catalog')}>Seguir comprando</button>
          <button className="btn-secondary" onClick={() => goTo('account')}>Ver historial</button>
        </div>
      </div>
    </section>
  );
}
