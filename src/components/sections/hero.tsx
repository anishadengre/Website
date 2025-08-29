'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, ChangeEvent, FormEvent } from 'react'

type LeadFormData = {
  name: string
  email: string
  instagram: string
}

const Button = ({ children, className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <motion.button
    whileHover={{ 
      scale: 1.05,
      y: -5,
      boxShadow: "0 20px 60px rgba(244, 167, 140, 0.6)",
      background: "linear-gradient(135deg, rgb(220, 150, 120) 0%, rgb(200, 140, 110) 100%)"
    }}
    whileTap={{ scale: 0.98, y: -2 }}
    className={`relative overflow-hidden font-semibold transition-all duration-300 cursor-pointer ${className}`}
    {...props}
  >
    <motion.div
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
      whileHover={{
        translateX: "200%",
        transition: { duration: 0.6, ease: "easeInOut" }
      }}
    />
    {children}
  </motion.button>
)

const FloatingElements = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 50,
        y: (e.clientY / window.innerHeight - 0.5) * 50
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-10"
          style={{
            background: `linear-gradient(135deg, rgb(244, 167, 140) 0%, rgb(232, 197, 160) 100%)`,
            width: `${60 + i * 20}px`,
            height: `${60 + i * 20}px`,
            top: `${20 + i * 15}%`,
            left: `${10 + i * 15}%`,
            right: i % 2 === 0 ? `${15 + i * 10}%` : 'auto',
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
            x: mousePosition.x * (i + 1) * 0.1,
          }}
          transition={{
            y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 8 + i * 2, repeat: Infinity, ease: "linear" },
            x: { duration: 0.3, ease: "easeOut" }
          }}
        />
      ))}
    </>
  )
}

type LeadFormModalProps = {
  isOpen: boolean
  onClose: () => void
}

const LeadFormModal = ({ isOpen, onClose }: LeadFormModalProps) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    email: '',
    instagram: ''
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/leads', { // ✅ You can change this endpoint
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await res.json()
      alert(data.message || 'Submitted!')
      onClose()
    } catch (err) {
      alert('Error submitting form')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50 bg-black/50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white p-6 rounded-lg w-96 shadow-lg"
      >
        <h2 className="text-xl font-semibold mb-4">Get Your Free Audit</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="instagram"
            placeholder="Instagram URL"
            value={formData.instagram}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <button type="submit" className="bg-green-500 text-white p-2 rounded">
            Submit
          </button>
          <button type="button" onClick={onClose} className="text-red-500">
            Cancel
          </button>
        </form>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden"
      style={{
        backgroundColor: 'rgb(255, 251, 245)', // ✅ Cream background applied
      }}
    >
      <FloatingElements />
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1.2, ease: 'easeOut' }}
        className="max-w-4xl z-10"
      >
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          style={{ color: 'rgb(58, 35, 23)', letterSpacing: '-0.02em' }}
        >
          Not Just Another{' '}
          <motion.span
            className="relative inline-block"
            style={{
              background: 'linear-gradient(135deg, rgb(180, 120, 90) 0%, rgb(160, 110, 80) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            Agency
          </motion.span>
          .
          <br />
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            We're a Growth System.
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <Button
            onClick={() => setIsModalOpen(true)}
            className="text-white text-lg px-8 py-4 rounded-full font-semibold shadow-lg cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgb(180, 120, 90) 0%, rgb(160, 110, 80) 100%)',
              boxShadow: '0 10px 40px rgba(180, 120, 90, 0.4)'
            }}
          >
            Get Your Free Audit
          </Button>
        </motion.div>
      </motion.div>

      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  )
}
