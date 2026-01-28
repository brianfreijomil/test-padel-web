import { Link } from 'react-router-dom';
import { Trophy, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Trophy className="h-6 w-6 text-secondary-foreground" />
              </div>
              <span className="font-display text-2xl tracking-wide">
                PUNTO DE ORO
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              La plataforma oficial para torneos de pádel. Organiza, compite y vive la pasión del pádel.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg tracking-wide mb-4">ENLACES</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/torneos" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Torneos
                </Link>
              </li>
              <li>
                <Link to="/sedes" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Sedes
                </Link>
              </li>
              <li>
                <Link to="/reglamento" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Reglamento
                </Link>
              </li>
              <li>
                <Link to="/sanciones" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Sanciones
                </Link>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-display text-lg tracking-wide mb-4">MÁS INFO</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/recategorizaciones" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Recategorizaciones
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Iniciar Sesión
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg tracking-wide mb-4">CONTACTO</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                contacto@puntodeoro.com
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                +54 11 1234-5678
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4" />
                Buenos Aires, Argentina
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Punto de Oro. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
