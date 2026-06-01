import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

const fadeUpView = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

const stats = [
  { number: '10+', label: 'Años de experiencia' },
  { number: '1.000+', label: 'Pacientes atendidos' },
  { number: '8', label: 'Tratamientos especializados' },
  { number: '100%', label: 'Satisfacción garantizada' },
]

const featuredServices = [
  {
    icon: '🔍',
    title: 'Consulta Inicial',
    desc: 'Evaluación completa y diagnóstico personalizado para comenzar tu tratamiento correcto.',
    price: 'Desde €50',
    accent: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: '✂️',
    title: 'Eliminación de Callos',
    desc: 'Tratamiento profesional y seguro para eliminar callos y durezas con alivio inmediato.',
    price: 'Desde €35',
    accent: 'from-teal-500 to-cyan-600',
    bg: 'bg-teal-50',
    border: 'border-teal-100',
  },
  {
    icon: '🦠',
    title: 'Tratamiento de Hongos',
    desc: 'Protocolo especializado y efectivo con seguimiento personalizado y resultados visibles.',
    price: 'Desde €60',
    accent: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
  },
]

const reasons = [
  { icon: '🏆', title: 'Profesionales certificados', desc: 'Más de 10 años de experiencia clínica y formación continua.' },
  { icon: '⚙️', title: 'Tecnología avanzada', desc: 'Equipamiento de última generación para diagnóstico y tratamiento.' },
  { icon: '❤️', title: 'Atención personalizada', desc: 'Cada tratamiento adaptado a tus necesidades y objetivos.' },
  { icon: '📅', title: 'Horarios flexibles', desc: 'Citas de lunes a sábado para adaptarnos a tu agenda.' },
]

const testimonials = [
  {
    name: 'María García',
    initials: 'MG',
    text: 'Llevaba años con problemas en los pies y en pocas sesiones noté un cambio increíble. El trato es excelente y muy profesional.',
    stars: 5,
    color: 'from-blue-400 to-teal-400',
  },
  {
    name: 'Carlos Martínez',
    initials: 'CM',
    text: 'Profesionales de primera. El ambiente es muy cómodo y los resultados hablan por sí solos. Totalmente recomendable.',
    stars: 5,
    color: 'from-violet-400 to-pink-400',
  },
  {
    name: 'Ana López',
    initials: 'AL',
    text: 'Las plantillas personalizadas cambiaron mi vida. Ahora puedo caminar sin dolor. No imagino cómo aguanté tanto tiempo sin venir.',
    stars: 5,
    color: 'from-amber-400 to-orange-400',
  },
]

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ── */}
      <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-10 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container-custom relative z-10 pt-20 pb-16">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              <span className="text-teal-300 text-sm font-medium">Clínica especializada · Ibi, Alicante</span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6"
            >
              Tus pies merecen{' '}
              <span className="gradient-text">el mejor cuidado</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
              Tratamientos podológicos profesionales para recuperar el bienestar y la movilidad que mereces. Resultados reales, atención de confianza.
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/citas"
                className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-2xl shadow-blue-500/20 hover:shadow-teal-500/30 hover:-translate-y-1 text-lg"
              >
                Agendar Cita Gratis
              </Link>
              <Link
                to="/servicios"
                className="glass text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-white/15 hover:-translate-y-1 text-lg"
              >
                Ver Servicios
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-4xl mx-auto"
          >
            {stats.map((s, i) => (
              <div key={i} className="glass rounded-2xl p-5 md:p-6 text-center">
                <p className="text-3xl md:text-4xl font-black text-white mb-1">{s.number}</p>
                <p className="text-slate-400 text-xs md:text-sm leading-tight">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </section>

      {/* ── FEATURED SERVICES ── */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <motion.div {...fadeUpView()} className="text-center mb-16">
            <span className="section-label">Lo que ofrecemos</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Tratamientos especializados</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Cada servicio está diseñado para ofrecerte el máximo bienestar con las técnicas más avanzadas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((s, i) => (
              <motion.div key={i} {...fadeUpView(i * 0.12)} className="card-lift group">
                <div className={`bg-white rounded-3xl p-8 border ${s.border} shadow-sm h-full flex flex-col`}>
                  <div
                    className={`w-14 h-14 ${s.bg} rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                  <p className="text-gray-500 flex-grow leading-relaxed text-sm">{s.desc}</p>
                  <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between">
                    <span className={`font-black text-lg bg-gradient-to-r ${s.accent} bg-clip-text text-transparent`}>
                      {s.price}
                    </span>
                    <Link
                      to="/citas"
                      className={`text-sm font-bold bg-gradient-to-r ${s.accent} bg-clip-text text-transparent hover:opacity-70 transition-opacity`}
                    >
                      Reservar →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUpView(0.3)} className="text-center mt-12">
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all duration-300 text-lg"
            >
              Ver todos los servicios
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-24 bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-label !text-teal-600">Por qué elegirnos</span>
              <h2 className="text-4xl md:text-5xl font-black mb-8">
                La diferencia está en los detalles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {reasons.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-blue-100 hover:shadow-md transition-all duration-200"
                  >
                    <span className="text-2xl mb-3 block">{r.icon}</span>
                    <h4 className="font-bold mb-1 text-gray-900">{r.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{r.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600 rounded-3xl p-10 text-white text-center relative overflow-hidden shadow-2xl shadow-blue-500/20">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-24 translate-x-24" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16" />
                <div className="text-8xl mb-6 animate-float relative z-10">🦶</div>
                <h3 className="text-2xl font-black mb-4 relative z-10">Tu bienestar, nuestra prioridad</h3>
                <p className="text-blue-200 mb-8 leading-relaxed relative z-10">
                  Cada visita a nuestra clínica es una experiencia pensada para que salgas sintiéndote mejor desde el primer momento.
                </p>
                <Link
                  to="/citas"
                  className="bg-white text-blue-700 font-black px-8 py-3.5 rounded-2xl hover:bg-blue-50 transition-all duration-200 inline-block shadow-lg relative z-10"
                >
                  Reservar ahora
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <motion.div {...fadeUpView()} className="text-center mb-16">
            <span className="section-label !text-violet-600">Testimonios</span>
            <h2 className="text-4xl md:text-5xl font-black">Lo que dicen nuestros pacientes</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...fadeUpView(i * 0.12)} className="card-lift">
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm h-full flex flex-col">
                  <div className="flex gap-0.5 mb-5">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <span key={j} className="text-yellow-400 text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-gray-600 flex-grow leading-relaxed mb-6 text-sm italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-black text-sm flex-shrink-0`}
                    >
                      {t.initials}
                    </div>
                    <span className="font-semibold text-gray-800">{t.name}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 hero-gradient relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <motion.div
          {...fadeUpView()}
          className="container-custom text-center relative z-10"
        >
          <span className="inline-block glass text-teal-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            ¿Listo para empezar?
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            Reserva tu primera cita{' '}
            <span className="gradient-text">hoy mismo</span>
          </h2>
          <p className="text-slate-300 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Tu primera consulta es el primer paso hacia unos pies sanos y sin dolor. Sin compromiso, sin esperas.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/citas"
              className="bg-gradient-to-r from-blue-400 to-teal-400 hover:from-blue-500 hover:to-teal-500 text-white font-black px-10 py-5 rounded-2xl transition-all duration-300 shadow-2xl shadow-blue-500/20 hover:-translate-y-1 text-xl"
            >
              Agendar Cita Ahora
            </Link>
            <Link
              to="/contacto"
              className="glass text-white font-bold px-10 py-5 rounded-2xl hover:bg-white/15 transition-all duration-300 hover:-translate-y-1 text-xl"
            >
              Contactar
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
