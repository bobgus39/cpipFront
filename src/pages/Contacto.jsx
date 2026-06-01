import { useState } from 'react'
import { contactoService } from '../services/api'
import { motion } from 'framer-motion'

const contactInfo = [
  { icon: '📍', label: 'Ubicación', value: 'Ibi, Alicante, España' },
  { icon: '📞', label: 'Teléfono', value: '+34 666 123 456', href: 'tel:+34666123456' },
  { icon: '✉️', label: 'Email', value: 'info@podologiacpip.es', href: 'mailto:info@podologiacpip.es' },
  { icon: '🕐', label: 'Horario', value: 'Lun–Vie: 9:00–19:00 · Sáb: 10:00–14:00' },
]

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '', email: '', telefono: '', asunto: '', mensaje: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.nombre || !formData.email || !formData.asunto || !formData.mensaje) {
      alert('Por favor completa todos los campos requeridos')
      return
    }
    setSubmitting(true)
    try {
      await contactoService.enviar(formData)
      setSent(true)
      setFormData({ nombre: '', email: '', telefono: '', asunto: '', mensaje: '' })
    } catch {
      alert('Error al enviar mensaje. Intenta de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-36 pb-24 text-center relative overflow-hidden">
        <div className="absolute top-10 right-16 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container-custom relative z-10"
        >
          <span className="inline-block glass text-teal-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            Estamos para ayudarte
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">Contáctanos</h1>
          <p className="text-slate-300 text-xl max-w-2xl mx-auto leading-relaxed">
            ¿Tienes preguntas? Escríbenos o llámanos. Respondemos en menos de 24 horas.
          </p>
        </motion.div>
      </section>

      {/* Content */}
      <section className="py-24 bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-4"
            >
              <h2 className="text-2xl font-black text-gray-900 mb-6">Información de contacto</h2>
              {contactInfo.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-blue-100 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl mt-0.5">{item.icon}</span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-semibold text-gray-800 leading-relaxed">{item.value}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              <div className="bg-gradient-to-br from-blue-600 to-teal-600 rounded-2xl p-6 text-white mt-4">
                <p className="text-2xl mb-3">💬</p>
                <h3 className="font-black text-lg mb-2">Respuesta rápida</h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Solemos responder en menos de 2 horas durante horario de atención.
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="text-7xl mb-6">✅</div>
                    <h3 className="text-2xl font-black mb-3">¡Mensaje enviado!</h3>
                    <p className="text-gray-500 mb-8">
                      Gracias por contactarnos. Nos pondremos en contacto contigo en breve.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200"
                    >
                      Enviar otro mensaje
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h2 className="text-2xl font-black text-gray-900 mb-6">Envíanos un mensaje</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre *</label>
                        <input
                          type="text" name="nombre" value={formData.nombre}
                          onChange={handleInputChange} required
                          className="input-modern" placeholder="Tu nombre"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
                        <input
                          type="email" name="email" value={formData.email}
                          onChange={handleInputChange} required
                          className="input-modern" placeholder="tu@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Teléfono</label>
                        <input
                          type="tel" name="telefono" value={formData.telefono}
                          onChange={handleInputChange}
                          className="input-modern" placeholder="+34 ..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Asunto *</label>
                        <input
                          type="text" name="asunto" value={formData.asunto}
                          onChange={handleInputChange} required
                          className="input-modern" placeholder="¿En qué te ayudamos?"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mensaje *</label>
                      <textarea
                        name="mensaje" value={formData.mensaje}
                        onChange={handleInputChange} required
                        rows="5" placeholder="Cuéntanos cómo podemos ayudarte..."
                        className="input-modern resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-black py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed text-lg"
                    >
                      {submitting ? 'Enviando...' : 'Enviar mensaje'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
