import { formatCurrency } from '../utils/formatters';

const defaultNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '5491112345678';

export function buildWhatsappUrl(message, phone = defaultNumber) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildCartMessage({ items, total, address, zone }) {
  const lines = items.map(
    (item) => `- ${item.name} x${item.quantity}: ${formatCurrency(item.price * item.quantity)}`,
  );

  return [
    'Hola, quiero enviar este pedido por WhatsApp:',
    ...lines,
    `Envio: ${zone?.name || 'Sin zona seleccionada'} (${zone?.estimated_time || 'a coordinar'})`,
    `Direccion: ${address || 'A confirmar'}`,
    `Total: ${formatCurrency(total)}`,
  ].join('\n');
}
