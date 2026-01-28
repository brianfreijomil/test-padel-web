import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const sedes = [];

export default function Sedes() {
  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground mb-2">
          SEDES
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Las mejores instalaciones para torneos de pádel. Todas nuestras sedes cuentan con canchas de primer nivel.
        </p>
      </div>

      {/* Sedes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sedes.map((sede) => (
          <Card key={sede.id} className="border-border/50 overflow-hidden">
            <div className="h-2 gradient-primary" />
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="font-display text-2xl tracking-wide">{sede.name}</CardTitle>
                <Badge variant="outline" className="ml-2">
                  {sede.courts} canchas
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span>{sede.address}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span>{sede.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <a href={`mailto:${sede.email}`} className="text-primary hover:underline">
                    {sede.email}
                  </a>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span>{sede.hours}</span>
                </div>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-2 pt-2">
                {sede.features.map((feature) => (
                  <Badge key={feature} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>

              <div className="pt-2">
                <Button variant="outline" className="w-full gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Ver en Mapa
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
