import { AlertTriangle, Calendar, User, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const sanciones = [
  {
    id: '1',
    jugador: 'Ejemplo Jugador 1',
    tipo: 'Suspensión',
    motivo: 'Conducta antideportiva',
    fechaInicio: '2025-12-01',
    fechaFin: '2026-02-01',
    torneos: 2,
    estado: 'Activa',
  },
  {
    id: '2',
    jugador: 'Ejemplo Jugador 2',
    tipo: 'Advertencia',
    motivo: 'Llegada tardía reiterada',
    fechaInicio: '2025-11-15',
    fechaFin: null,
    torneos: null,
    estado: 'Cumplida',
  },
  {
    id: '3',
    jugador: 'Ejemplo Jugador 3',
    tipo: 'Suspensión',
    motivo: 'W/O sin aviso previo',
    fechaInicio: '2026-01-10',
    fechaFin: '2026-04-10',
    torneos: 3,
    estado: 'Activa',
  },
];

const estadoStyles: Record<string, string> = {
  Activa: 'bg-destructive/10 text-destructive',
  Cumplida: 'bg-muted text-muted-foreground',
  Apelada: 'bg-warning/10 text-warning',
};

export default function Sanciones() {
  const sancionesActivas = sanciones.filter((s) => s.estado === 'Activa');

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-destructive/10">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground">
            SANCIONES
          </h1>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Registro público de sanciones aplicadas a jugadores por incumplimiento del reglamento.
          Las sanciones se aplican según el régimen establecido.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-destructive">{sancionesActivas.length}</p>
              <p className="text-sm text-muted-foreground">Sanciones Activas</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{sanciones.filter(s => s.estado === 'Cumplida').length}</p>
              <p className="text-sm text-muted-foreground">Sanciones Cumplidas</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{sanciones.length}</p>
              <p className="text-sm text-muted-foreground">Total Histórico</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sanciones Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-display text-xl tracking-wide">REGISTRO DE SANCIONES</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Jugador</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Fecha Inicio</TableHead>
                  <TableHead>Fecha Fin</TableHead>
                  <TableHead>Torneos</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sanciones.map((sancion) => (
                  <TableRow key={sancion.id}>
                    <TableCell className="font-medium">{sancion.jugador}</TableCell>
                    <TableCell>{sancion.tipo}</TableCell>
                    <TableCell className="max-w-[200px] truncate">{sancion.motivo}</TableCell>
                    <TableCell>{format(new Date(sancion.fechaInicio), 'dd/MM/yyyy')}</TableCell>
                    <TableCell>{sancion.fechaFin ? format(new Date(sancion.fechaFin), 'dd/MM/yyyy') : '-'}</TableCell>
                    <TableCell>{sancion.torneos || '-'}</TableCell>
                    <TableCell>
                      <Badge className={estadoStyles[sancion.estado] || ''}>
                        {sancion.estado}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {sanciones.map((sancion) => (
              <Card key={sancion.id} className="border-border/50">
                <CardContent className="pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{sancion.jugador}</span>
                    </div>
                    <Badge className={estadoStyles[sancion.estado] || ''}>
                      {sancion.estado}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Tipo: </span>
                    <span className="text-sm font-medium">{sancion.tipo}</span>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Motivo: </span>
                    <span className="text-sm">{sancion.motivo}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {format(new Date(sancion.fechaInicio), "d MMM yyyy", { locale: es })}
                      {sancion.fechaFin && ` - ${format(new Date(sancion.fechaFin), "d MMM yyyy", { locale: es })}`}
                    </span>
                  </div>
                  {sancion.torneos && (
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{sancion.torneos} torneos de suspensión</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {sanciones.length === 0 && (
        <Card className="border-border/50">
          <CardContent className="py-12 text-center">
            <AlertTriangle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-display text-xl tracking-wide mb-2">SIN SANCIONES</h3>
            <p className="text-muted-foreground">
              No hay sanciones registradas actualmente.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
