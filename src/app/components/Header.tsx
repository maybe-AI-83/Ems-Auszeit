import { Waves } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-sage-green flex items-center justify-center">
              <Waves className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl tracking-wide" style={{ fontWeight: 300 }}>
              Ems-Auszeit
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <a href="#boote" className="text-dark-gray hover:text-sage-green transition-colors" style={{ fontWeight: 300 }}>
              Boote
            </a>
            <a href="#ablauf" className="text-dark-gray hover:text-sage-green transition-colors" style={{ fontWeight: 300 }}>
              Ablauf
            </a>
            <a href="#kontakt" className="text-dark-gray hover:text-sage-green transition-colors" style={{ fontWeight: 300 }}>
              Kontakt
            </a>
          </nav>

          {/* CTA Button */}
          <Button
            className="bg-[#D97D64] hover:bg-[#C66B53] text-white px-6 py-3 rounded-full transition-colors"
            style={{ fontWeight: 400 }}
          >
            Auszeit buchen
          </Button>
        </div>
      </div>
    </header>
  );
}