export const paymentStatuses = ['Pendiente', 'Pagado', 'Rechazado'];

export async function createMercadoPagoCheckout(order) {
  const backendUrl = import.meta.env.VITE_MERCADO_PAGO_BACKEND_URL;

  if (!backendUrl) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return {
      mode: 'demo',
      status: 'Pendiente',
      preferenceId: `demo-${Date.now()}`,
      redirectUrl: `/payment-confirmation?status=Pagado&order=${order.id}`,
    };
  }

  const response = await fetch(`${backendUrl}/mercado-pago/preferences`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });

  if (!response.ok) {
    throw new Error('No se pudo crear la preferencia de Mercado Pago.');
  }

  return response.json();
}
