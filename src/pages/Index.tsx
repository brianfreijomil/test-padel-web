import { Link } from 'react-router-dom';
import { Trophy, Users, Calendar, MapPin, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import heroPadel from '@/assets/hero-padel.jpg';

export default function Index() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroPadel})` }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 gradient-hero" />
        
        {/* Content */}
        <div className="relative z-10 container text-center text-white px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 backdrop-blur-sm border border-secondary/30 text-secondary text-sm font-medium">
              Circuito Oficial de Pádel
            </span>
            
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wide leading-none">
              PUNTO DE ORO
            </h1>
            
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
              La plataforma definitiva para torneos de pádel. Inscribite, competí y viví la pasión del deporte.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/torneos">
                <Button size="lg" className="w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8">
                  <Trophy className="mr-2 h-5 w-5" />
                  Ver Torneos
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm">
                  Inscribirse
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 rounded-full bg-white/60" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground mb-4">
              ¿POR QUÉ PUNTO DE ORO?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Todo lo que necesitás para organizar y participar en torneos de pádel profesionales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Trophy className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="font-display text-xl tracking-wide">TORNEOS</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Explorá torneos activos, registrate con tu pareja y seguí los resultados en tiempo real.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="font-display text-xl tracking-wide">PAREJAS</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Formá tu pareja, gestioná inscripciones y seguí tu historial de partidos y victorias.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Calendar className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="font-display text-xl tracking-wide">CIRCUITO</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Calendario completo de eventos, fases de grupos, eliminatorias y finales.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="font-display text-xl tracking-wide">SEDES</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Las mejores canchas y clubes asociados para vivir la experiencia completa del pádel.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 gradient-primary text-primary-foreground">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-display text-4xl sm:text-5xl tracking-wide mb-2">50+</div>
              <div className="text-primary-foreground/80 text-sm">Torneos Anuales</div>
            </div>
            <div>
              <div className="font-display text-4xl sm:text-5xl tracking-wide mb-2">500+</div>
              <div className="text-primary-foreground/80 text-sm">Jugadores Activos</div>
            </div>
            <div>
              <div className="font-display text-4xl sm:text-5xl tracking-wide mb-2">15</div>
              <div className="text-primary-foreground/80 text-sm">Sedes Oficiales</div>
            </div>
            <div>
              <div className="font-display text-4xl sm:text-5xl tracking-wide mb-2">5</div>
              <div className="text-primary-foreground/80 text-sm">Categorías</div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section className="py-20">
        <div className="container px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground mb-2">
                PRÓXIMOS TORNEOS
              </h2>
              <p className="text-muted-foreground">
                No te pierdas los eventos más importantes del circuito.
              </p>
            </div>
            <Link to="/torneos">
              <Button variant="outline" className="gap-2">
                Ver todos
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Demo Tournament Cards */}
            {[].map((torneo, i) => (
              <Card key={i} className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50">
                <div className="h-2 gradient-primary" />
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary/10 text-secondary">
                      Categoría {torneo.category}
                    </span>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      torneo.status === 'Inscripciones Abiertas' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {torneo.status}
                    </span>
                  </div>
                  <CardTitle className="font-display text-xl tracking-wide group-hover:text-primary transition-colors">
                    {torneo.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {torneo.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {torneo.sede}
                  </div>
                  <Link to="/torneos" className="block pt-2">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Ver Detalles
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <Card className="border-0 bg-gradient-to-br from-primary to-secondary text-primary-foreground overflow-hidden">
            <CardContent className="p-8 sm:p-12 text-center">
              <Star className="h-12 w-12 mx-auto mb-6 text-gold" />
              <h2 className="font-display text-3xl sm:text-4xl tracking-wide mb-4">
                ¿LISTO PARA COMPETIR?
              </h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                Registrate ahora y formá parte del circuito de pádel más emocionante. 
                Torneos para todos los niveles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/login">
                  <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 font-semibold px-8">
                    Crear Cuenta
                  </Button>
                </Link>
                <Link to="/contacto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 hover:bg-white/10 text-white">
                    Contactar
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
