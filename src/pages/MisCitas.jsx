import { useEffect, useState } from 'react'
import { Spinner } from '@heroui/react'
import { Link, useNavigate } from 'react-router-dom'
import { citasService } from '../services/api'
import { motion } from 'framer-motion'

const STATUS_CONFIG = {
  confirmada: { label: 'Confirmada', classes: 'bg-emerald-100 text-emerald-700 border border-emerald-200' },
  pendiente:  { label: 'Pendiente',  classes: 'bg-amber-100 text-amber-700 border border-amber-200' },
  cancelada:  { label: 'Cancelada',  classes: 'bg-red-100 text-red-600 border border-red-200' },
  completada: { label: 'Completada', classes: 'bg-slate-100 text-slate-600 border border-slate-200' },
}

export default function MisCitas() {
  const [citas, setCitas] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    citasService.getAll()
      .then((r) => setCitas(r.data.filter((c) => c.usuario_id === user.id)))
      .catch((e) => console.error('Error al cargar citas:', e))
      .finally(() => setLoading(false))
  }, [navigate, user])

  const handleCancelar = async (citaId) => {
    if (!confirm('¿Seguro que deseas cancelar esta cita?')) return
    try {
      await citasService.update(citaId, 'cancelada')
      setCitas((prev) => prev.map((c) => c.id === citaId ? { ...c, estado: 'cancelada' } : c))
    } catch {
      alert('Error al cancelar cita')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner color="primary" size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="hero-gradient pt-36 pb-16 text-center relative overflow-hidden">
        <div className="absolute top-0 right-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block glass text-teal-300 text-sm font-semibold px-4 py-2 rounded-full mb-5">
              Tu cuenta
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Mis Citas</h1>
            <p className="text-slate-300 text-lg">
              {user?.nombre ? `Hola, ${user.nombre}` : 'Gestiona tus reservas'}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom max-w-3xl">
          {citas.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-16 text-center shadow-sm border border-gray-100"
            >
              <div className="text-7xl mb-6">📅</div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">Sin citas agendadas</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Todavía no tienes citas reservadas. ¡Agenda la tuya ahora mismo!
              </p>
              <Link
                to="/citas"
                className="inline-block bg-gradient-to-r from-blue-600 to-teal-600 text-white font-black px-8 py-4 rounded-2xl shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all duration-200"
              >
                Agendar Primera Cita
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {citas.map((cita, i) => {
                const status = STATUS_CONFIG[cita.estado] || STATUS_CONFIG.pendiente
                const fechaFormateada = new Date(`${cita.fecha}T${cita.hora}`).toLocaleString('es-ES', {
                  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                  hour: '2-digit', minute: '2-digit',
                })
                return (
                  <motion.div
                    key={cita.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="h-1 bg-gradient-to-r from-blue-500 to-teal-500" />
                    <div className="p-6 md:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-lg font-black text-gray-900 mb-1">{cita.nombre_servicio}</h3>
                          <p className="text-sm text-gray-500 capitalize">{fechaFormateada}</p>
                        </div>
                        <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${status.classes}`}>
                          {status.label}
                        </span>
                      </div>

                      {cita.notas && (
                        <div className="bg-gray-50 rounded-xl p-4 mb-4">
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Notas</p>
                          <p className="text-sm text-gray-700">{cita.notas}</p>
                        </div>
                      )}

                      {cita.estado === 'pendiente' && (
                        <button
                          onClick={() => handleCancelar(cita.id)}
                          className="text-sm font-semibold text-red-500 border border-red-200 px-4 py-2 rounded-xl hover:bg-red-50 transition-all duration-200"
                        >
                          Cancelar cita
                        </button>
                      )}
                    </div>
                  </motion.div>
                )
              })}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center pt-4"
              >
                <Link
                  to="/citas"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-bold px-6 py-3 rounded-xl shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  + Nueva cita
                </Link>
              </motion.div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
