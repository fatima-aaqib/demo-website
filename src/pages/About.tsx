import { useEffect, useRef } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import PageHeader from '../components/PageHeader'
import { Award, Factory, Users, Globe } from 'lucide-react'

const features = [
  { icon: Award, title: 'Premium Quality', desc: 'ISO-certified materials and rigorous quality control.' },
  { icon: Factory, title: 'Local Manufacturing', desc: 'Made in Pakistan with world-class facilities.' },
  { icon: Users, title: '5000+ Happy Clients', desc: 'Trusted by homes, offices, and industries nationwide.' },
  { icon: Globe, title: 'Export Ready', desc: 'Shipping to 20+ countries with reliable logistics.' },
]

const testimonials = [
  { name: 'Ali Raza', text: 'Top Mops transformed our cleaning routine. The quality is unmatched!', avatar: 'https://i.pravatar.cc/150?img=11' },
  { name: 'Sara Khan', text: 'Durable, affordable, and delivered on time. Highly recommended for commercial use.', avatar: 'https://i.pravatar.cc/150?img=12' },
  { name: 'Bilal Ahmed', text: 'The best cleaning products in Pakistan. Our office switched exclusively to Top Mops.', avatar: 'https://i.pravatar.cc/150?img=13' },
]

const clients = [
  'https://logo.clearbit.com/unilever.com',
  'https://logo.clearbit.com/gerrys.com',
  'https://logo.clearbit.com/getzpharma.com',
]

export default function About() {
  return (
    <div className="min-h-screen bg-[#F7F8F6]">
      <PageHeader title="Who We Are" />

      <section className="max-w-7xl mx-auto px-6 md:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-[#111111] mb-6">Crafting Cleanliness Since 2010</h2>
            <p className="text-[#111111]/70 leading-relaxed mb-4">
              Top Mops began with a simple mission: to provide Pakistani households and businesses with cleaning tools that truly work. Over the past decade, we have grown into the country's most trusted name in professional-grade mops and accessories.
            </p>
            <p className="text-[#111111]/70 leading-relaxed">
              Every product is manufactured in our state-of-the-art Karachi facility using ISO-certified processes. From raw material selection to final packaging, quality is woven into every step.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <ZoomOnScroll>
              <div className="rounded-3xl overflow-hidden">
                <img src="https://picsum.photos/seed/topmops-about/1200/900" alt="About Top Mops" className="w-full h-full object-cover" />
              </div>
            </ZoomOnScroll>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#F7F8F6] pb-20 px-6 md:px-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-center text-[#111111] mb-12">Why Choose Us</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="w-14 h-14 rounded-full bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center mx-auto mb-4">
                    <f.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-poppins font-semibold text-lg text-[#111111] mb-2">{f.title}</h3>
                  <p className="text-sm text-[#111111]/70">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] pb-20 px-6 md:px-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-center text-[#111111] mb-12">Organizations We Proudly Serve</h2>
          </ScrollReveal>
          <div className="relative">
            <div className="flex marquee">
              {[...clients, ...clients].map((src, i) => (
                <div key={i} className="flex-shrink-0 w-40 h-20 bg-white rounded-2xl flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300">
                  <img src={src} alt="Client logo" className="max-h-full max-w-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] pb-20 px-6 md:px-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-center text-[#111111] mb-12">What Our Clients Say</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <svg key={idx} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#16a34a]"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    ))}
                  </div>
                  <p className="text-[#111111]/80 mb-6">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                    <span className="font-semibold text-[#111111] text-sm">{t.name}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function ZoomOnScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.style.transition = 'transform 1.2s cubic-bezier(0.16,1,0.3,1)'
            el.style.transform = 'scale(1.04)'
            observer.disconnect()
          } else {
            el.style.transform = 'scale(1)'
          }
        })
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref}>{children}</div>
}
