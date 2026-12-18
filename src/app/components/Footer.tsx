import { MapPin, Clock, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="kontakt" className="bg-dark-gray text-white py-16 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl mb-6" style={{ fontWeight: 400 }}>
              Kontakt
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sage-green mt-0.5 flex-shrink-0" />
                <div>
                  <p style={{ fontWeight: 300 }}>EMS.auszeit</p>
                  <p className="text-white/70" style={{ fontWeight: 300 }}>
                    Am Emsufer 12
                    <br />
                    48282 Emsdetten
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-sage-green flex-shrink-0" />
                <a href="tel:+4925721234567" className="text-white/70 hover:text-white transition-colors" style={{ fontWeight: 300 }}>
                  +49 (0) 2572 123 456 7
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-sage-green flex-shrink-0" />
                <a href="mailto:info@ems-auszeit.de" className="text-white/70 hover:text-white transition-colors" style={{ fontWeight: 300 }}>
                  info@ems-auszeit.de
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xl mb-6" style={{ fontWeight: 400 }}>
              Öffnungszeiten
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-sage-green mt-0.5 flex-shrink-0" />
                <div>
                  <div className="flex justify-between gap-8">
                    <span style={{ fontWeight: 300 }}>Mo - Fr</span>
                    <span className="text-white/70" style={{ fontWeight: 300 }}>9:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span style={{ fontWeight: 300 }}>Sa - So</span>
                    <span className="text-white/70" style={{ fontWeight: 300 }}>10:00 - 19:00</span>
                  </div>
                  <p className="text-white/60 text-sm mt-2" style={{ fontWeight: 300 }}>
                    Abholung jederzeit möglich
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl mb-6" style={{ fontWeight: 400 }}>
              Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#boote" className="text-white/70 hover:text-white transition-colors" style={{ fontWeight: 300 }}>
                  Unsere Boote
                </a>
              </li>
              <li>
                <a href="#ablauf" className="text-white/70 hover:text-white transition-colors" style={{ fontWeight: 300 }}>
                  So funktioniert's
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors" style={{ fontWeight: 300 }}>
                  Preise
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors" style={{ fontWeight: 300 }}>
                  AGB
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white transition-colors" style={{ fontWeight: 300 }}>
                  Datenschutz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-white/50 text-sm" style={{ fontWeight: 300 }}>
            © 2026 EMS.auszeit. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
