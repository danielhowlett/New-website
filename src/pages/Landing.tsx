import { Link } from "react-router-dom";
import PixelBlast from "@/components/ui/PixelBlast";

export default function Landing() {
  return (
    <div className="min-h-screen bg-black text-white">
      <PixelBlast className="fixed inset-0 z-0" />
      
      <nav className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-sm border-b border-white/10 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">Pixel Lift</Link>
          <div className="flex gap-6">
            <Link to="/pricing" className="text-white/70 hover:text-white transition">
              Pricing
            </Link>
            <Link to="/contact" className="text-white/70 hover:text-white transition">
              Contact
            </Link>
          </div>
        </div>
      </nav>
      
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold">Pixel Lift</h1>
        <p className="mt-4 text-lg text-white/70">
          Modern websites, no upfront cost.
        </p>
      </section>
    </div>
  );
}
