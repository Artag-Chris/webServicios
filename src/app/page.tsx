import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      {/* Navbar */}
      <Navbar 
        logo="Studiova."
        primaryColor="emerald"
      />

      {/* Hero Section */}
      <section className="pt-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-600 hero-parallax">
        <div className="text-center text-white px-4 animate-on-scroll">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Studiova.
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Creamos experiencias digitales extraordinarias que impulsan tu negocio al siguiente nivel
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              className="bg-white text-emerald-600 hover:bg-gray-100 hover:scale-105 transition-all duration-300"
            >
              Nuestros Servicios
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-emerald-600 hover:scale-105 transition-all duration-300"
            >
              Ver Proyectos
            </Button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section id="about" className="py-20 px-4 animate-on-scroll">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
            Sobre Nosotros
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <p className="text-lg text-muted-foreground mb-6">
                Somos un equipo de profesionales apasionados por la tecnología y el diseño. 
                Nos especializamos en crear soluciones web innovadoras que combinan funcionalidad 
                excepcional con diseños atractivos.
              </p>
              <p className="text-lg text-muted-foreground">
                Con años de experiencia en desarrollo web, diseño UX/UI y estrategias digitales, 
                ayudamos a empresas de todos los tamaños a establecer su presencia online de manera efectiva.
              </p>
            </div>
            <div className="bg-card p-8 rounded-lg animate-on-scroll hover:shadow-xl transition-all duration-300 border">
              <h3 className="text-2xl font-semibold mb-4 text-card-foreground">
                Nuestros Valores
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Innovación constante
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Calidad excepcional
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Compromiso con el cliente
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Soluciones personalizadas
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-4 bg-muted/50 animate-on-scroll">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
            Nuestros Servicios
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Desarrollo Web",
                description: "Sitios web modernos y aplicaciones web personalizadas",
                icon: "🌐"
              },
              {
                title: "Diseño UX/UI",
                description: "Interfaces intuitivas y experiencias de usuario excepcionales",
                icon: "🎨"
              },
              {
                title: "Consultoría Digital",
                description: "Estrategias digitales para impulsar tu presencia online",
                icon: "💡"
              }
            ].map((service, index) => (
              <div key={index} className="bg-card p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-on-scroll border">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-4 text-card-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 animate-on-scroll">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-foreground">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contáctanos para discutir tu próximo proyecto
          </p>
          <Button 
            size="lg"
            className="hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Hablemos
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 px-4 border-t">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4 text-card-foreground">Studiova.</h3>
          <p className="text-muted-foreground mb-6">
            Creando el futuro digital, un proyecto a la vez.
          </p>
          <div className="text-sm text-muted-foreground">
            <p>+1-212-456-7890</p>
            <p>info@wrappixel.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
   
