import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1595960684234-49d2a004e753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXJpYWwlMjB2aWV3JTIwa2F5YWslMjByaXZlciUyMHdhcm0lMjBzdW5saWdodHxlbnwxfHx8fDE3ODEwOTI1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Aerial view of kayak on river with warm sunlight"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-7xl mb-6 tracking-tight" style={{ fontWeight: 300 }}>
          Deine Auszeit auf der Ems.
        </h1>
        <p className="text-xl md:text-2xl mb-10 opacity-95" style={{ fontWeight: 300, maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          Entdecke die Ruhe der Natur. Unkompliziert, kontaktlos, entspannt.
        </p>
        <Button 
          className="bg-terracotta hover:bg-terracotta/90 text-white px-10 py-6 text-lg rounded-full"
          style={{ fontWeight: 400 }}
        >
          Boot wählen & entspannen
        </Button>
      </div>
    </section>
  );
}