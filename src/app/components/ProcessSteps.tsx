import { Search, Key, Sparkles } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: Search,
    title: "Online wählen",
    description: "Wähle dein Boot und Zeitfenster bequem von zuhause aus."
  },
  {
    number: "2",
    icon: Key,
    title: "Kontaktlos abholen",
    description: "Schnapp dir dein Boot am vereinbarten Ort – ohne Wartezeit."
  },
  {
    number: "3",
    icon: Sparkles,
    title: "Natur genießen",
    description: "Gleite durch die ruhige Ems und genieße deine persönliche Auszeit."
  }
];

export function ProcessSteps() {
  return (
    <section id="ablauf" className="py-24 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-4 text-dark-gray" style={{ fontWeight: 300 }}>
          So einfach geht's
        </h2>
        <p className="text-center text-lg text-muted-foreground mb-16 max-w-2xl mx-auto" style={{ fontWeight: 300 }}>
          Drei unkomplizierte Schritte zu deinem Naturerlebnis
        </p>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center text-center">
              {/* Icon Circle */}
              <div className="w-20 h-20 rounded-full bg-sage-green/10 flex items-center justify-center mb-6">
                <step.icon className="w-9 h-9 text-sage-green" />
              </div>

              {/* Step Number */}
              <div className="text-6xl text-sage-green/20 mb-2" style={{ fontWeight: 300 }}>
                {step.number}
              </div>

              {/* Title */}
              <h3 className="text-2xl mb-3 text-dark-gray" style={{ fontWeight: 400 }}>
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
