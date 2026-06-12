import { MessageCircle, Moon, Sun } from 'lucide-react';
import { useStore } from '../context/storeContextCore';
import { buildWhatsappUrl } from '../services/whatsappService';

export default function FloatingActions() {
  const { theme, setTheme } = useStore();
  const isDark = theme === 'dark';

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={buildWhatsappUrl('Hola, quiero consultar por el pedido de productos de la tienda')}
        target="_blank"
        rel="noreferrer"
        className="grid h-12 w-12 place-items-center rounded-md bg-emerald-500 text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600"
        aria-label="Consultar por WhatsApp"
      >
        <MessageCircle size={22} />
      </a>
      <button
        className="grid h-12 w-12 place-items-center rounded-md bg-neutral-950 text-white shadow-lg transition hover:-translate-y-0.5 dark:bg-white dark:text-neutral-950"
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        aria-label="Cambiar tema"
        title={isDark ? 'Modo claro' : 'Modo oscuro'}
      >
        {isDark ? <Sun size={22} /> : <Moon size={22} />}
      </button>
    </div>
  );
}
