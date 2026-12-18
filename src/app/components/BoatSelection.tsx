import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Users, User } from "lucide-react";

const boats = [
  {
    id: "kayak",
    name: "Kajak",
    subtitle: "für zwei",
    description: "Perfekt für Paare oder Freunde. Wendig und leicht zu paddeln.",
    image: "https://images.unsplash.com/photo-1709657179878-5c3e732a7832?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXlhayUyMHR3byUyMHBlb3BsZSUyMHJpdmVyfGVufDF8fHx8MTc4MTA4NzU3OHww&ixlib=rb-4.1.0&q=80&w=1080",
    icon: User,
    capacity: "2 Personen"
  },
  {
    id: "canoe",
    name: "Kanadier",
    subtitle: "für Familien",
    description: "Geräumig und stabil. Ideal für Familien mit Kindern und Gepäck.",
    image: "https://images.unsplash.com/photo-1468221296755-1c53a9dbcd54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5vZSUyMGZhbWlseSUyMGJvYXQlMjBvdXRkb29yc3xlbnwxfHx8fDE3ODEwODc1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Users,
    capacity: "3-4 Personen"
  }
];

export function BoatSelection() {
  return (
    <section id="boote" className="py-24 px-6 bg-muted/30">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-4 text-dark-gray" style={{ fontWeight: 300 }}>
          Wähle dein Boot
        </h2>
        <p className="text-center text-lg text-muted-foreground mb-16 max-w-2xl mx-auto" style={{ fontWeight: 300 }}>
          Jedes Boot wird sorgfältig gewartet und steht bereit für dein Abenteuer
        </p>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {boats.map((boat) => (
            <Card key={boat.id} className="overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300">
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={boat.image}
                  alt={`${boat.name} ${boat.subtitle}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <boat.icon className="w-4 h-4 text-sage-green" />
                  <span className="text-sm text-dark-gray" style={{ fontWeight: 400 }}>
                    {boat.capacity}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 bg-white">
                <div className="mb-4">
                  <h3 className="text-3xl text-dark-gray" style={{ fontWeight: 300 }}>
                    {boat.name}
                  </h3>
                  <p className="text-lg text-sage-green" style={{ fontWeight: 400 }}>
                    {boat.subtitle}
                  </p>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed" style={{ fontWeight: 300 }}>
                  {boat.description}
                </p>

                <Button 
                  className="w-full bg-terracotta hover:bg-terracotta/90 text-white rounded-full"
                  style={{ fontWeight: 400 }}
                >
                  Jetzt buchen
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
