import Link from "next/link"
import { Droplets, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Droplets className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-serif font-bold text-xl text-background">
                Noor <span className="text-primary">Foundation</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-background/50 max-w-xs">
              A Moroccan NGO dedicated to water wells, medical aid, and Quran education since 2019.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-background text-sm uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {["Our Work", "Active Projects", "Impact Stats", "Testimonials"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-background/50 hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h4 className="font-semibold text-background text-sm uppercase tracking-wider mb-4">Programmes</h4>
            <ul className="space-y-2 text-sm">
              {["Water Wells", "Medical Convoys", "Quran Schools", "Emergency Relief"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-background/50 hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-background text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-background/50">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                47 Rue Mohammed V, Casablanca, Morocco
              </li>
              <li className="flex items-center gap-2 text-background/50">
                <Mail className="w-4 h-4 flex-shrink-0 text-primary" />
                contact@noor-foundation.ma
              </li>
              <li className="flex items-center gap-2 text-background/50">
                <Phone className="w-4 h-4 flex-shrink-0 text-primary" />
                +212 5 22 00 00 00
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-background/30">
          <p>© 2025 Noor Foundation. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/login" className="hover:text-primary transition-colors">Admin Portal</Link>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
