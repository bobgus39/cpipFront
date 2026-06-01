import { useEffect, useState } from 'react'
import { Spinner } from '@heroui/react'
import { useNavigate } from 'react-router-dom'
import { citasService, serviciosService } from '../services/api'
import { motion } from 'framer-motion'

export default function Citas() {
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const [formData, setFormData] = useState({
    servicio_id: '',
    fecha: '',
    hora: '',
    notas: '',
  })

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    serviciosService.getAll()
      .then((r) => setServicios(r.data))
      .catch((e) => console.error('Error al cargar servicios:', e))
      .finally(() => setLoading(false))
  }, [navigate, user])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.servicio_id || !formData.fecha || !formData.hora) {
      alert('Por favor completa todos los campos requeridos')
      return
    }
    setSubmitting(true)
    try {
      await citasService.create({
        usuario_id: user.id,
        servicio_id: formData.servicio_id,
        fecha: formData.fecha,
        hora: formData.hora,
        notas: formData.notas,
      })
      alert('¡Cita agendada exitosamente!')
      navigate('/mis-citas')
    } catch (error) {
      console.error('Error al crear cita:', error)
      alert('Error al agendar cita. Intenta de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  const selectedService = servicios.find((s) => String(s.id) === String(formData.servicio_id))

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
        <div className="absolute top-10 right-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block glass text-teal-300 text-sm font-semibold px-4 py-2 rounded-full mb-5">
              Reserva en línea
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Agendar Cita</h1>
            <p className="text-slate-300 text-lg max-w-xl mx-auto">
              Selecciona el servicio y el horario que mejor se adapte a ti
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="container-custom max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="h-1.5 bg-gradient-to-r from-blue-500 to-teal-500" />
            <div className="p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Servicio */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Servicio *
                  </label>
                  <select
                    name="servicio_id"
                    value={formData.servicio_id}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer appearance-none"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 14px center',
                    }}
                  >
                    <option value="">Selecciona un servicio</option>
                    {servicios.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.nombre} — €{parseFloat(s.precio).toFixed(2)}
                      </option>
                    ))}
                  </select>

                  {selectedService && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl"
                    >
                      <p className="font-bold text-blue-800 mb-1">{selectedService.nombre}</p>
                      {selectedService.descripcion && (
                        <p className="text-sm text-gray-600 mb-3 leading-relaxed">{selectedService.descripcion}</p>
                      )}
                      <div className="flex gap-6">
                        <span className="text-sm text-gray-500">
                          Duración: <span className="font-bold text-gray-700">{selectedService.duracion} min</span>
                        </span>
                        <span className="text-sm text-gray-500">
                          Precio: <span className="font-black text-teal-600">€{parseFloat(selectedService.precio).toFixed(2)}</span>
                        </span>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Fecha y hora */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha *</label>
                    <input
                      type="date"
                      name="fecha"
                      value={formData.fecha}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Hora *</label>
                    <input
                      type="time"
                      name="hora"
                      value={formData.hora}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Notas */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Notas adicionales
                  </label>
                  <textarea
                    name="notas"
                    value={formData.notas}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Cuéntanos más sobre tu situación o preocupaciones..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-black py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed text-lg"
                >
                  {submitting ? 'Agendando...' : 'Confirmar Cita'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
