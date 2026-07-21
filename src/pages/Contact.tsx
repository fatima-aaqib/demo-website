import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import ScrollReveal from '../components/ScrollReveal'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Message sent! We will get back to you soon.')
  }

  return (
    <div className="min-h-screen bg-[#F7F8F6]">
      <PageHeader title="Contact Us" />

      <section className="max-w-7xl mx-auto px-6 md:px-16 -mt-7 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ScrollReveal>
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-sm">
              <h3 className="font-poppins font-bold text-2xl text-[#111111] mb-6">Send us a Message</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-2xl bg-gray-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#16a34a] transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-2xl bg-gray-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#16a34a] transition-all"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1.5">Phone</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-2xl bg-gray-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#16a34a] transition-all"
                    placeholder="+92 300 1234567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-2xl bg-gray-50 px-4 py-3 outline-none focus:ring-2 focus:ring-[#16a34a] transition-all resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>
                <button type="submit" className="w-full bg-[#111111] text-white rounded-2xl py-3.5 font-semibold hover:scale-[1.01] active:scale-95 transition-all">
                  Send Message
                </button>
              </div>
            </form>
          </ScrollReveal>

          <div className="space-y-6">
            <ScrollReveal delay={0.1}>
              <div className="bg-white rounded-3xl p-6 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#111111]">Phone</h4>
                  <p className="text-sm text-[#111111]/70">+92 300 1234567</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-3xl p-6 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#111111]">Email</h4>
                  <p className="text-sm text-[#111111]/70">info@topmops.com</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="bg-white rounded-3xl p-6 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#111111]">Office Address</h4>
                  <p className="text-sm text-[#111111]/70">Plot 45, Block 6, Karachi, Pakistan</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111111]">Talk to our team</h4>
                    <p className="text-sm text-[#111111]/70">We typically reply within an hour</p>
                  </div>
                  <img src="https://i.pravatar.cc/150?img=15" alt="Profile" className="ml-auto w-10 h-10 rounded-full object-cover" />
                </div>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-16 pb-20">
        <div className="rounded-3xl overflow-hidden shadow-sm">
          <iframe
            title="Top Mops Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.5!2d67.0011!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDUwJzU1LjQiTiA2N8KwMDAnMDAuMSJF!5e0!3m2!1sen!2s!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  )
}
