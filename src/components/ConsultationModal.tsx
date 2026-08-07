import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle } from 'lucide-react'

export default function ConsultationModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true)
      setSubmitted(false)
    }
    window.addEventListener('open-consultation-modal', handleOpen)
    return () => window.removeEventListener('open-consultation-modal', handleOpen)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // simulate form submission
    setTimeout(() => {
      setSubmitted(true)
      setTimeout(() => {
        setIsOpen(false)
      }, 2500)
    }, 800)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(15,61,46,0.6)',
            backdropFilter: 'blur(6px)',
            zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '16px',
            overflowY: 'auto',
          }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: '24px',
              padding: 'clamp(20px, 5vw, 36px) clamp(16px, 4vw, 32px)',
              width: '100%',
              maxWidth: '440px',
              position: 'relative',
              boxShadow: '0 24px 50px rgba(0,0,0,0.15)',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              style={{
                position: 'absolute', top: 20, right: 20,
                background: '#f0f4f2', border: 'none',
                width: 32, height: 32, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: '#5a6b61',
              }}
            >
              <X size={18} />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '20px 0' }}
              >
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: '#e8f5ef', color: '#135c42',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                }}>
                  <CheckCircle size={32} />
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#1c2416', marginBottom: '8px' }}>
                  Request Received!
                </h3>
                <p style={{ color: '#5a6b61', fontSize: '14px', lineHeight: 1.6 }}>
                  Our expert will call you shortly to provide your free consultation.
                </p>
              </motion.div>
            ) : (
              <>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#1c2416', marginBottom: '8px' }}>
                  Book Free Consultation
                </h3>
                <p style={{ color: '#5a6b61', fontSize: '13.5px', marginBottom: '24px' }}>
                  Get expert guidance to choose the right plan for your family.
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#135c42', marginBottom: '6px', textTransform: 'uppercase' }}>Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        width: '100%', padding: '12px 14px', borderRadius: '10px',
                        border: '1.5px solid #e4ebe2', fontSize: '14px', outline: 'none',
                        background: '#fcfcfc',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#135c42', marginBottom: '6px', textTransform: 'uppercase' }}>Phone Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="10-digit mobile number"
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                      style={{
                        width: '100%', padding: '12px 14px', borderRadius: '10px',
                        border: '1.5px solid #e4ebe2', fontSize: '14px', outline: 'none',
                        background: '#fcfcfc',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#135c42', marginBottom: '6px', textTransform: 'uppercase' }}>Email Address *</label>
                    <input
                      required
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{
                        width: '100%', padding: '12px 14px', borderRadius: '10px',
                        border: '1.5px solid #e4ebe2', fontSize: '14px', outline: 'none',
                        background: '#fcfcfc',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#135c42', marginBottom: '6px', textTransform: 'uppercase' }}>Your Message</label>
                    <textarea
                      placeholder="How can we help you?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={3}
                      style={{
                        width: '100%', padding: '12px 14px', borderRadius: '10px',
                        border: '1.5px solid #e4ebe2', fontSize: '14px', outline: 'none',
                        background: '#fcfcfc', resize: 'vertical', minHeight: '80px',
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      width: '100%', padding: '14px', marginTop: '8px',
                      background: '#135c42', color: 'white',
                      border: 'none', borderRadius: '12px',
                      fontSize: '15px', fontWeight: 700, cursor: 'pointer',
                      boxShadow: '0 6px 16px rgba(19,92,66,0.3)',
                    }}
                  >
                    Confirm Booking
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
