import { ArrowUpDown, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const recategorizaciones = [
  {
    id: '1',
    jugador: 'Juan Pérez',
    categoriaAnterior: 'B',
    categoriaNueva: 'A',
    tipo: 'Ascenso',
    motivo: 'Campeón en 3 torneos consecutivos',
    fecha: '2026-01-15',
  },
  {
    id: '2',
    jugador: 'Carlos López',
    categoriaAnterior: 'C',
    categoriaNueva: 'B',
    tipo: 'Ascenso',
    motivo: 'Subcampeón en Master 2025',
    fecha: '2025-12-20',
  },
  {
    id: '3',
    jugador: 'Martín González',
    categoriaAnterior: 'A',
    categoriaNueva: 'B',
    tipo: 'Descenso',
    motivo: 'Inactividad por 6 meses',
    fecha: '2025-11-10',
  },
  {
    id: '4',
    jugador: 'Diego Fernández',
    categoriaAnterior: 'D',
    categoriaNueva: 'C',
    tipo: 'Ascenso',
    motivo: 'Desempeño destacado en circuito 2025',
    fecha: '2025-12-01',
  },
  {
    id: '5',
    jugador: 'Pablo Rodríguez',
    categoriaAnterior: 'B',
    categoriaNueva: 'A',
    tipo: 'Ascenso',
    motivo: 'Ganador Open Verano 2025',
    fecha: '2025-10-15',
  },
];

export default function Recategorizaciones() {
  const ascensos = recategorizaciones.filter(r => r.tipo === 'Ascenso');
  const descensos = recategorizaciones.filter(r => r.tipo === 'Descenso');

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl gradient-primary">
            <ArrowUpDown className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground">
            RECATEGORIZACIONES
          </h1>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Historial de cambios de categoría de los jugadores del circuito. 
          Las recategorizaciones se realizan según el rendimiento en torneos.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="h-5 w-5 text-success" />
                <p className="text-3xl font-bold text-success">{ascensos.length}</p>
              </div>
              <p className="text-sm text-muted-foreground">Ascensos</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingDown className="h-5 w-5 text-destructive" />
                <p className="text-3xl font-bold text-destructive">{descensos.length}</p>
              </div>
              <p className="text-sm text-muted-foreground">Descensos</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{recategorizaciones.length}</p>
              <p className="text-sm text-muted-foreground">Total</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recategorizaciones Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-display text-xl tracking-wide">HISTORIAL DE RECATEGORIZACIONES</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Jugador</TableHead>
                  <TableHead>Anterior</TableHead>
                  <TableHead></TableHead>
                  <TableHead>Nueva</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Fecha</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recategorizaciones.map((recateg) => (
                  <TableRow key={recateg.id}>
                    <TableCell className="font-medium">{recateg.jugador}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{recateg.categoriaAnterior}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {recateg.tipo === 'Ascenso' ? (
                        <TrendingUp className="h-4 w-4 text-success inline" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-destructive inline" />
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={recateg.tipo === 'Ascenso' ? 'border-success text-success' : 'border-destructive text-destructive'}>
                        {recateg.categoriaNueva}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={recateg.tipo === 'Ascenso' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}>
                        {recateg.tipo}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate">{recateg.motivo}</TableCell>
                    <TableCell>{format(new Date(recateg.fecha), 'dd/MM/yyyy')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {recategorizaciones.map((recateg) => (
              <Card key={recateg.id} className="border-border/50">
                <CardContent className="pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{recateg.jugador}</span>
                    <Badge className={recateg.tipo === 'Ascenso' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}>
                      {recateg.tipo}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{recateg.categoriaAnterior}</Badge>
                    {recateg.tipo === 'Ascenso' ? (
                      <TrendingUp className="h-4 w-4 text-success" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                    <Badge variant="outline" className={recateg.tipo === 'Ascenso' ? 'border-success text-success' : 'border-destructive text-destructive'}>
                      {recateg.categoriaNueva}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{recateg.motivo}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(recateg.fecha), "d 'de' MMMM, yyyy", { locale: es })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
