import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Palette, Code, Smartphone, Zap } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            PixelCraft Studio
          </h1>
          <div className="flex gap-4">
            <Button variant="ghost">Services</Button>
            <Button variant="ghost">Portfolio</Button>
            <Button>Contact</Button>
          </div>
        </nav>
      </header>

      <main>
        <section className="container mx-auto px-4 py-20 text-center">
          <Badge className="mb-4" variant="outline">
            Web Design & Development
          </Badge>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Beautiful Websites That Convert
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            We craft stunning, user-friendly websites that help your business grow. 
            From concept to launch, we bring your vision to life.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600">
              Start Your Project
            </Button>
            <Button size="lg" variant="outline">
              View Our Work
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20">
          <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <Palette className="w-12 h-12 text-blue-600 mb-4" />
              <h4 className="text-xl font-semibold mb-2">Web Design</h4>
              <p className="text-slate-600">
                Custom designs that reflect your brand and engage your audience.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <Code className="w-12 h-12 text-purple-600 mb-4" />
              <h4 className="text-xl font-semibold mb-2">Development</h4>
              <p className="text-slate-600">
                Clean, modern code built with the latest technologies.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <Smartphone className="w-12 h-12 text-blue-600 mb-4" />
              <h4 className="text-xl font-semibold mb-2">Responsive</h4>
              <p className="text-slate-600">
                Perfect on all devices - mobile, tablet, and desktop.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <Zap className="w-12 h-12 text-purple-600 mb-4" />
              <h4 className="text-xl font-semibold mb-2">Fast & Optimized</h4>
              <p className="text-slate-600">
                Lightning-fast performance for better user experience.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
          <div className="container mx-auto px-4 text-center text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Online Presence?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Let's create something amazing together.
            </p>
            <Button size="lg" variant="secondary">
              Get in Touch
            </Button>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 py-8 text-center text-slate-600">
        <p>&copy; 2025 PixelCraft Studio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
