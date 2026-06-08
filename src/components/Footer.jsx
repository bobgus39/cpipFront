import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="font-black text-xl text-white mb-4 inline-block">
              🦶 PodologíaCPIP
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-xs">
              Clínica especializada en podología en Ibi, Alicante. Cuidado profesional, resultados reales.
            </p>
            <div className="flex gap-3">
              <a
                href="mailto:info@podologiacpip.es"
                className="w-10 h-10 bg-white/10 hover:bg-orange-600 rounded-xl flex items-center justify-center transition-all duration-200 text-lg"
                aria-label="Email"
              >
                ✉️
              </a>
              <a
                href="tel:+34666123456"
                className="w-10 h-10 bg-white/10 hover:bg-orange-600 rounded-xl flex items-center justify-center transition-all duration-200 text-lg"
                aria-label="Teléfono"
              >
                📞
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-black text-sm uppercase tracking-wider text-gray-500 mb-5">Navegación</h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/servicios', label: 'Servicios' },
                { to: '/citas', label: 'Agendar Cita' },
                { to: '/contacto', label: 'Contacto' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black text-sm uppercase tracking-wider text-gray-500 mb-5">Contacto</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span>📍</span><span>Ibi, Alicante, España</span>
              </li>
              <li className="flex items-start gap-2">
                <span>📞</span>
                <a href="tel:+34666123456" className="hover:text-orange-400 transition-colors">+34 666 123 456</a>
              </li>
              <li className="flex items-start gap-2">
                <span>✉️</span>
                <a href="mailto:info@podologiacpip.es" className="hover:text-orange-400 transition-colors">info@podologiacpip.es</a>
              </li>
              <li className="flex items-start gap-2">
                <span>🕐</span>
                <span>Lun–Vie: 9:00–19:00<br />Sáb: 10:00–14:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} PodologíaCPIP. Todos los derechos reservados.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-orange-600 to-orange-400 rounded" />
        </div>
      </div>
    </footer>
  )
}
