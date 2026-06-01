import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../services/api'
import { motion } from 'framer-motion'

export default function Register() {
  const [formData, setFormData] = useState({
    nombre: '', email: '', telefono: '', password: '', confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.nombre || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Por favor completa todos los campos requeridos')
      return
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }
    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }
    setLoading(true)
    try {
      await authService.register({
        nombre: formData.nombre,
        email: formData.email,
        telefono: formData.telefono,
        password: formData.password,
      })
      alert('¡Registro exitoso! Por favor inicia sesión.')
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrarse. Intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen hero-gradient flex items-center justify-center px-4 py-20">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-black text-white inline-block mb-6">
            🦶 PodologíaCPIP
          </Link>
          <h1 className="text-3xl font-black text-white mb-2">Crea tu cuenta</h1>
          <p className="text-slate-400">Únete y gestiona tus citas fácilmente</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-black/20 overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-blue-500 to-teal-500" />
          <div className="p-8">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 text-red-600 text-sm font-medium p-4 rounded-2xl mb-6 flex items-center gap-2"
              >
                <span>⚠️</span> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre completo *</label>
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
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Teléfono</label>
                <input
                  type="tel" name="telefono" value={formData.telefono}
                  onChange={handleInputChange}
                  className="input-modern" placeholder="+34 666 123 456"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Contraseña *</label>
                <input
                  type="password" name="password" value={formData.password}
                  onChange={handleInputChange} required
                  className="input-modern" placeholder="Mínimo 6 caracteres"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirmar contraseña *</label>
                <input
                  type="password" name="confirmPassword" value={formData.confirmPassword}
                  onChange={handleInputChange} required
                  className="input-modern" placeholder="Repite tu contraseña"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-black py-3.5 rounded-2xl transition-all duration-300 shadow-xl shadow-blue-500/20 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed text-base mt-2"
              >
                {loading ? 'Registrando...' : 'Crear cuenta'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              ¿Ya tienes cuenta?{' '}
              <Link to="/login" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
