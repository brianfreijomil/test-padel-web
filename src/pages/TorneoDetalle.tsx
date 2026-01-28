import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Calendar, MapPin, Users, Trophy, List, LayoutGrid, Medal, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { TournamentBracket } from '@/components/ui/TournamentBracket';
import { useAuth } from '@/contexts/AuthContext';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { tournamentsApi, matchesApi } from '@/services/api';
import type { Tournament, Match, Standing, Group } from '@/types/api';

// Component to display group standings
function GroupStandingsCard({ group, tournamentId }: { group: Group; tournamentId: string }) {
  const { data: standings = [], isLoading } = useQuery({
    queryKey: ['standings', tournamentId, group.id],
    queryFn: () => tournamentsApi.getGroupStandings(tournamentId, group.id!),
    enabled: !!group.id,
  });

  return (
    <Card className="border-border/50">
      <CardHeader className="pb-2">
        <CardTitle className="font-display text-xl tracking-wide flex items-center gap-3">
          {group.name}
          <Badge variant="outline">{group.size} parejas</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : standings.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">Pos</TableHead>
                <TableHead>Pareja</TableHead>
                <TableHead className="text-center">Pts</TableHead>
                <TableHead className="text-center">SG</TableHead>
                <TableHead className="text-center">SP</TableHead>
                <TableHead className="text-center">+/-</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {standings.map((standing: Standing) => (
                <TableRow key={standing.pairId} className={standing.position === 1 ? 'bg-success/5' : ''}>
                  <TableCell className="font-bold">
                    {standing.position === 1 ? (
                      <span className="text-success">{standing.position}°</span>
                    ) : (
                      `${standing.position}°`
                    )}
                  </TableCell>
                  <TableCell className="font-medium">
                    {standing.pair?.player1?.name?.split(' ')[0] || 'N/A'} / {standing.pair?.player2?.name?.split(' ')[0] || 'N/A'}
                  </TableCell>
                  <TableCell className="text-center font-bold">{standing.points}</TableCell>
                  <TableCell className="text-center">{standing.setsWon}</TableCell>
                  <TableCell className="text-center">{standing.setsLost}</TableCell>
                  <TableCell className="text-center">
                    <span className={standing.setsWon - standing.setsLost > 0 ? 'text-success' : standing.setsWon - standing.setsLost < 0 ? 'text-destructive' : ''}>
                      {standing.setsWon - standing.setsLost > 0 ? '+' : ''}{standing.setsWon - standing.setsLost}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-muted-foreground text-center py-8">No hay standings disponibles.</p>
        )}
      </CardContent>
    </Card>
  );
}

const statusLabels: Record<string, { label: string; className: string }> = {
  DRAFT: { label: 'Borrador', className: 'bg-muted text-muted-foreground' },
  REGISTRATION: { label: 'Inscripciones Abiertas', className: 'bg-success/10 text-success' },
  ZONES: { label: 'Fase de Zonas', className: 'bg-secondary/10 text-secondary' },
  ELIMINATION: { label: 'Eliminatorias', className: 'bg-warning/10 text-warning' },
  FINISHED: { label: 'Finalizado', className: 'bg-muted text-muted-foreground' },
};

export default function TorneoDetalle() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('info');

  // Fetch tournament data
  const { data: torneo, isLoading: isLoadingTorneo, error: errorTorneo } = useQuery({
    queryKey: ['tournament', id],
    queryFn: () => tournamentsApi.getById(id!),
    enabled: !!id,
  });

  // Fetch matches
  const { data: matches = [], isLoading: isLoadingMatches } = useQuery({
    queryKey: ['matches', id],
    queryFn: () => matchesApi.getAll({ tournamentId: id }),
    enabled: !!id,
  });

  const eliminationMatches = matches.filter((m: Match) => m.isElimination);
  const zoneMatches = matches.filter((m: Match) => !m.isElimination);

  if (isLoadingTorneo) {
    return (
      <div className="container py-8 px-4">
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (errorTorneo || !torneo) {
    return (
      <div className="container py-8 px-4">
        <Card className="border-border/50">
          <CardContent className="py-16 text-center">
            <Trophy className="h-12 w-12 mx-auto text-destructive mb-4" />
            <h3 className="font-display text-xl tracking-wide mb-2">ERROR AL CARGAR TORNEO</h3>
            <p className="text-muted-foreground mb-4">
              {errorTorneo instanceof Error ? errorTorneo.message : 'No se pudo cargar el torneo.'}
            </p>
            <Link to="/torneos">
              <Button>Volver a Torneos</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-8 px-4">
      {/* Back Button */}
      <Link to="/torneos" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Volver a Torneos
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge className={cn('text-base px-3 py-1', statusLabels[torneo.status]?.className)}>
            {statusLabels[torneo.status]?.label}
          </Badge>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-wide text-foreground mb-4">
          {torneo.name}
        </h1>
        {torneo.description && (
          <p className="text-muted-foreground text-lg max-w-3xl">
            {torneo.description}
          </p>
        )}

        {/* Quick Info */}
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-5 w-5" />
            {format(new Date(torneo.createdAt), "d 'de' MMMM, yyyy", { locale: es })}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-5 w-5" />
            {torneo._count?.registrations || torneo.registrations?.length || 0} parejas inscriptas
          </div>
        </div>

        {/* CTA for registration */}
        {torneo.status === 'REGISTRATION' && user && (
          <div className="mt-6">
            <Button size="lg" className="gap-2">
              <Trophy className="h-5 w-5" />
              Inscribir mi Pareja
            </Button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
          <TabsTrigger value="info" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <List className="h-4 w-4 mr-2" />
            Información
          </TabsTrigger>
          <TabsTrigger value="parejas" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Users className="h-4 w-4 mr-2" />
            Parejas
          </TabsTrigger>
          <TabsTrigger value="zonas" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <LayoutGrid className="h-4 w-4 mr-2" />
            Zonas
          </TabsTrigger>
          <TabsTrigger value="eliminatorias" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Medal className="h-4 w-4 mr-2" />
            Eliminatorias
          </TabsTrigger>
        </TabsList>

        {/* Info Tab */}
        <TabsContent value="info" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Estado</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge className={cn('text-sm', statusLabels[torneo.status]?.className)}>
                  {statusLabels[torneo.status]?.label}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Parejas Inscriptas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{torneo._count?.registrations || torneo.registrations?.length || 0}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Zonas Creadas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{torneo._count?.groups || torneo.groups?.length || 0}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">BYEs Máximos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{torneo.maxByes}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Fecha de Creación</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-medium">
                  {format(new Date(torneo.createdAt), "EEEE d 'de' MMMM", { locale: es })}
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Parejas Tab */}
        <TabsContent value="parejas">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="font-display text-xl tracking-wide">PAREJAS INSCRIPTAS</CardTitle>
            </CardHeader>
            <CardContent>
              {torneo.registrations && torneo.registrations.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">#</TableHead>
                      <TableHead>Jugador 1</TableHead>
                      <TableHead>Jugador 2</TableHead>
                      <TableHead>Categoría</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {torneo.registrations.map((reg, index) => (
                      <TableRow key={reg.id}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell>{reg.pair?.player1?.name || 'N/A'}</TableCell>
                        <TableCell>{reg.pair?.player2?.name || 'N/A'}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{reg.pair?.category || '-'}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-muted-foreground text-center py-8">No hay parejas inscriptas aún.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Zonas Tab */}
        <TabsContent value="zonas" className="space-y-6">
          {torneo.groups && torneo.groups.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {torneo.groups.map((group) => (
                <GroupStandingsCard key={group.id} group={group} tournamentId={id!} />
              ))}
            </div>
          ) : (
            <Card className="border-border/50">
              <CardContent className="py-12 text-center">
                <LayoutGrid className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-display text-xl tracking-wide mb-2">ZONAS NO CREADAS</h3>
                <p className="text-muted-foreground">
                  Las zonas se crearán cuando finalice la fase de inscripción.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Eliminatorias Tab */}
        <TabsContent value="eliminatorias">
          {isLoadingMatches ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : eliminationMatches.length > 0 ? (
            <Card className="border-border/50 overflow-hidden">
              <CardHeader>
                <CardTitle className="font-display text-xl tracking-wide">CUADRO DE ELIMINACIÓN</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <TournamentBracket 
                  matches={eliminationMatches.map(m => ({
                    id: m.id,
                    pair1: m.pair1 ? {
                      player1: { name: m.pair1.player1?.name || 'N/A' },
                      player2: { name: m.pair1.player2?.name || 'N/A' }
                    } : undefined,
                    pair2: m.pair2 ? {
                      player1: { name: m.pair2.player1?.name || 'N/A' },
                      player2: { name: m.pair2.player2?.name || 'N/A' }
                    } : undefined,
                    pair1Sets: m.pair1Sets,
                    pair2Sets: m.pair2Sets,
                    status: m.status,
                    result: m.result,
                    round: m.round,
                    isBye: false,
                  }))} 
                  rounds={eliminationMatches.length > 0 ? Math.max(...eliminationMatches.map(m => m.round || 1)) : 1} 
                />
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border/50">
              <CardContent className="py-12 text-center">
                <Medal className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-display text-xl tracking-wide mb-2">ELIMINATORIAS NO INICIADAS</h3>
                <p className="text-muted-foreground">
                  La fase de eliminación comenzará cuando finalicen los partidos de zona.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
