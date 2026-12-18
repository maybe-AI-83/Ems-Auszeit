import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Plus, Check } from "lucide-react";

const addOns = [
  {
    id: 1,
    title: "Die Genuss-Auszeit",
    description:
      "Ein liebevoll gepackter Weidenkorb mit regionalen Spezialitäten, frischem Dinkelbrot und erfrischenden Säften.",
    price: "Ab 29 €",
    image:
      "https://images.unsplash.com/photo-1780294361861-035e3df6485b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx3aWNrZXIlMjBiYXNrZXQlMjBmb29kJTIwY2Fub2UlMjBib2F0JTIwcGljbmljfGVufDF8fHx8MTc4MTA5MTE1OXww&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Wicker basket on wooden platform by calm pond",
  },
  {
    id: 2,
    title: "Komfort-Upgrade",
    description:
      "Ergonomische Sitzkissen mit bequemer Rückenlehne für maximal entspanntes Paddeln ohne Rückenschmerzen.",
    price: "5 € / Sitz",
    image:
      "https://images.unsplash.com/photo-1534694796161-2e822a6b4911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjYW5vZSUyMHJvd2luZyUyMGJhY2slMjBzdXBwb3J0JTIwc2VhdCUyMGN1c2hpb258ZW58MXx8fHwxNzgxMDkxMTY3fDA&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Woman paddling canoe on river, view of canoe interior",
  },
  {
    id: 3,
    title: "Premium Trocken-Sack",
    description:
      "Eine 100% wasserdichte, robuste Packtasche, die deine Wertsachen, Autoschlüssel und Kameras absolut sicher schützt.",
    price: "Gratis inklusive",
    image:
      "https://images.unsplash.com/photo-1596055746427-d5f61aa5df99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxyaXZlciUyMGtheWFrJTIwYmFnJTIwcGFja2luZyUyMG91dGRvb3IlMjBnZWFyfGVufDF8fHx8MTc4MTA4ODY3MHww&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Assorted outdoor gear and packing items",
  },
  {
    id: 4,
    title: "Ems-Entdeckerbox",
    description:
      "Das Abenteuer für kleine Kapitäne. Inklusive Fernglas, Kescher und einem wasserfesten Buch zur spielerischen Vogelbestimmung.",
    price: "8 €",
    image:
      "https://images.unsplash.com/photo-1636640367204-207b6b0917fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGJpbm9jdWxhcnMlMjBuYXR1cmUlMjBleHBsb3JhdGlvbiUyMGJpcmQlMjB3YXRjaGluZ3xlbnwxfHx8fDE3ODEwODg2NjR8MA&ixlib=rb-4.1.0&q=80&w=800",
    alt: "Young boy looking through binoculars in nature",
  },
];

export function AddOns() {
  const [added, setAdded] = useState<Set<number>>(new Set());

  const toggle = (id: number) => {
    setAdded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section style={{ backgroundColor: "#F8F9FA" }} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2
            className="mb-4"
            style={{ color: "#2B302E" }}
          >
            Mache deine Auszeit perfekt
          </h2>
          <p
            className="max-w-md mx-auto"
            style={{ color: "#6B7280", lineHeight: "1.7" }}
          >
            Wähle deine Extras bequem beim Online-Checkout hinzu — für ein
            rundum entspanntes Erlebnis auf der Ems.
          </p>
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {addOns.map((item) => {
            const isAdded = added.has(item.id);
            return (
              <div
                key={item.id}
                className="bg-white flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-md"
                style={{ borderRadius: "12px" }}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: "200px" }}>
                  <ImageWithFallback
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  {/* Free badge */}
                  {item.price === "Gratis inklusive" && (
                    <span
                      className="absolute top-3 left-3 text-white px-3 py-1"
                      style={{
                        backgroundColor: "#8CA89E",
                        borderRadius: "20px",
                        fontSize: "11px",
                        letterSpacing: "0.05em",
                        fontWeight: 500,
                      }}
                    >
                      INKLUSIVE
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5 gap-3">
                  <h3
                    className="m-0"
                    style={{ color: "#2B302E", fontSize: "15px", fontWeight: 500 }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="flex-1 m-0"
                    style={{
                      color: "#6B7280",
                      fontSize: "13px",
                      lineHeight: "1.65",
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Price + button row */}
                  <div className="flex items-center justify-between pt-2">
                    <span
                      style={{
                        color: item.price === "Gratis inklusive" ? "#8CA89E" : "#2B302E",
                        fontSize: "14px",
                        fontWeight: 500,
                        letterSpacing: "0.01em",
                      }}
                    >
                      {item.price}
                    </span>
                    <button
                      onClick={() => toggle(item.id)}
                      aria-label={isAdded ? "Entfernen" : "Hinzufügen"}
                      className="flex items-center justify-center transition-all duration-200"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "50%",
                        border: "none",
                        cursor: "pointer",
                        backgroundColor: isAdded ? "#D97D64" : "#F0F4F2",
                        color: isAdded ? "#fff" : "#8CA89E",
                        flexShrink: 0,
                      }}
                    >
                      {isAdded ? (
                        <Check size={15} strokeWidth={2.5} />
                      ) : (
                        <Plus size={15} strokeWidth={2.5} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subtle bottom note */}
        <p
          className="text-center mt-12"
          style={{ color: "#A3B8CC", fontSize: "13px", letterSpacing: "0.03em" }}
        >
          Extras werden beim Checkout zu deiner Buchung hinzugefügt.
        </p>
      </div>
    </section>
  );
}
