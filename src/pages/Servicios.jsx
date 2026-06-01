import { useEffect, useState } from 'react'
import { Spinner } from '@heroui/react'
import { Link } from 'react-router-dom'
import { serviciosService } from '../services/api'
import { motion } from 'framer-motion'

const SERVICE_META = {
  'Consulta Inicial': { icon: '🔍', accent: 'from-blue-500 to-indigo-600', bg: 'bg-blue-50' },
  'Eliminación de Callos': { icon: '✂️', accent: 'from-teal-500 to-cyan-600', bg: 'bg-teal-50' },
  'Tratamiento de Hongos': { icon: '🦠', accent: 'from-violet-500 to-purple-600', bg: 'bg-violet-50' },
  'Pedicura Médica': { icon: '💅', accent: 'from-rose-500 to-pink-600', bg: 'bg-rose-50' },
  'Plantillas Personalizadas': { icon: '🦶', accent: 'from-amber-500 to-orange-600', bg: 'bg-amber-50' },
  'Tratamiento de Pie Diabético': { icon: '🩺', accent: 'from-cyan-500 to-sky-600', bg: 'bg-cyan-50' },
  'Corrección de Uñas Encarnadas': { icon: '🩹', accent: 'from-indigo-500 to-blue-700', bg: 'bg-indigo-50' },
  'Masaje Terapéutico': { icon: '💆', accent: 'from-emerald-500 to-green-600', bg: 'bg-emerald-50' },
}

const FALLBACK_ACCENTS = [
  { accent: 'from-blue-500 to-indigo-600', bg: 'bg-blue-50' },
  { accent: 'from-teal-500 to-cyan-600', bg: 'bg-teal-50' },
  { accent: 'from-violet-500 to-purple-600', bg: 'bg-violet-50' },
  { accent: 'from-rose-500 to-pink-600', bg: 'bg-rose-50' },
  { accent: 'from-amber-500 to-orange-600', bg: 'bg-amber-50' },
  { accent: 'from-emerald-500 to-green-600', bg: 'bg-emerald-50' },
]

export default function Servicios() {
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    serviciosService.getAll()
      .then((r) => setServicios(r.data))
      .catch((e) => console.error('Error al cargar servicios:', e))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-36 pb-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-10 left-16 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-16 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block glass text-teal-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              Nuestros tratamientos
            </span>
            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
              Servicios de podología
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl mx-auto leading-relaxed">
              Tratamientos especializados para cada necesidad, con tecnología de vanguardia y profesionales certificados
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 bg-slate-50">
        <div className="container-custom">
          {loading ? (
            <div className="flex justify-center py-20">
              <Spinner color="primary" size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicios.map((servicio, i) => {
                const meta = SERVICE_META[servicio.nombre] || {
                  icon: '🦶',
                  ...FALLBACK_ACCENTS[i % FALLBACK_ACCENTS.length],
                }
                return (
                  <motion.div
                    key={servicio.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                    className="card-lift group"
                  >
                    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-full flex flex-col">
                      <div className={`h-1.5 bg-gradient-to-r ${meta.accent}`} />
                      <div className="p-8 flex flex-col flex-grow">
                        <div
                          className={`w-14 h-14 ${meta.bg} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300`}
                        >
                          {meta.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">{servicio.nombre}</h3>
                        <p className="text-gray-500 flex-grow leading-relaxed text-sm">{servicio.descripcion}</p>
                        <div className="mt-6 pt-5 border-t border-gray-100">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Duración</p>
                              <p className="font-bold text-gray-700">{servicio.duracion} min</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Precio</p>
                              <p
                                className={`text-2xl font-black bg-gradient-to-r ${meta.accent} bg-clip-text text-transparent`}
                              >
                                €{parseFloat(servicio.precio).toFixed(2)}
                              </p>
                            </div>
                          </div>
                          <Link
                            to="/citas"
                            className={`block w-full text-center bg-gradient-to-r ${meta.accent} text-white font-bold py-3 rounded-xl hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 shadow-md`}
                          >
                            Reservar ahora
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-3xl p-12 text-white text-center relative overflow-hidden shadow-2xl shadow-blue-500/20"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24" />
            <h2 className="text-3xl md:text-4xl font-black mb-4 relative z-10">
              ¿No sabes qué servicio necesitas?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto relative z-10">
              Agenda una consulta inicial y nuestros profesionales te orientarán hacia el tratamiento más adecuado.
            </p>
            <Link
              to="/citas"
              className="bg-white text-blue-700 font-black px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all duration-200 inline-block shadow-lg relative z-10 text-lg"
            >
              Agendar Consulta
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
