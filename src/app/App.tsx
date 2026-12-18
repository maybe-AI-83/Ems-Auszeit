import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProcessSteps } from "./components/ProcessSteps";
import { BoatSelection } from "./components/BoatSelection";
import { AddOns } from "./components/AddOns";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProcessSteps />
        <BoatSelection />
        <AddOns />
      </main>
      <Footer />
    </div>
  );
}
