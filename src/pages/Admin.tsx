import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Plus, Trophy, Users, Settings, Calendar, 
  LayoutGrid, Medal, AlertTriangle, Loader2, 
  Edit, Trash2, Play, CheckCircle2, MapPin, 
  FileText, Ban, ArrowUpDown, Cog
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { CreatePlayerDialog } from '@/components/admin/CreatePlayerDialog';
import { CreatePairDialog } from '@/components/admin/CreatePairDialog';
import { CreateVenueDialog } from '@/components/admin/CreateVenueDialog';
import { CreateCategoryDialog } from '@/components/admin/CreateCategoryDialog';
import { CreateSanctionDialog } from '@/components/admin/CreateSanctionDialog';
import { CreateRegulationDialog } from '@/components/admin/CreateRegulationDialog';
import { CreateRecategorizationDialog } from '@/components/admin/CreateRecategorizationDialog';
import { CreateConfigurationDialog } from '@/components/admin/CreateConfigurationDialog';
import { 
  tournamentsApi, playersApi, pairsApi, venuesApi, categoriesApi, 
  sanctionsApi, regulationsApi, recategorizationsApi, configurationsApi 
} from '@/services/api';
import type { 
  Tournament, Player, Pair, Venue, Category, Sanction, 
  Regulation, Recategorization, Configuration 
} from '@/types/api';

const torneoSchema = z.object({
  name: z.string({ required_error: 'El nombre es requerido' }).min(3, 'El nombre debe tener al menos 3 caracteres'),
  description: z.string().optional(),
  maxByes: z.coerce.number().min(0, 'Debe ser 0 o mayor').max(32, 'Máximo 32 BYEs').optional(),
});

type TorneoFormData = z.infer<typeof torneoSchema>;

const statusLabels: Record<string, { label: string; className: string; next: string | null }> = {
  DRAFT: { label: 'Borrador', className: 'bg-muted text-muted-foreground', next: 'REGISTRATION' },
  REGISTRATION: { label: 'Inscripciones', className: 'bg-success/10 text-success', next: 'ZONES' },
  ZONES: { label: 'Fase de Zonas', className: 'bg-secondary/10 text-secondary', next: 'ELIMINATION' },
  ELIMINATION: { label: 'Eliminatorias', className: 'bg-warning/10 text-warning', next: 'FINISHED' },
  FINISHED: { label: 'Finalizado', className: 'bg-muted text-muted-foreground', next: null },
};

export default function Admin() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);

  const form = useForm<TorneoFormData>({
    resolver: zodResolver(torneoSchema),
    defaultValues: {
      name: '',
      description: '',
      maxByes: 0,
    },
  });

  // Fetch tournaments
  const { data: torneos = [], isLoading: isLoadingTorneos } = useQuery({
    queryKey: ['tournaments'],
    queryFn: () => tournamentsApi.getAll(),
  });

  // Fetch players
  const { data: players = [], isLoading: isLoadingPlayers } = useQuery({
    queryKey: ['players'],
    queryFn: () => playersApi.getAll(),
  });

  // Fetch pairs
  const { data: pairs = [], isLoading: isLoadingPairs } = useQuery({
    queryKey: ['pairs'],
    queryFn: () => pairsApi.getAll(),
  });

  // Fetch venues
  const { data: venues = [], isLoading: isLoadingVenues } = useQuery({
    queryKey: ['venues'],
    queryFn: () => venuesApi.getAll(),
  });

  // Fetch categories
  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.getAll(),
  });

  // Fetch sanctions
  const { data: sanctions = [], isLoading: isLoadingSanctions } = useQuery({
    queryKey: ['sanctions'],
    queryFn: () => sanctionsApi.getAll(),
  });

  // Fetch regulations
  const { data: regulations = [], isLoading: isLoadingRegulations } = useQuery({
    queryKey: ['regulations'],
    queryFn: () => regulationsApi.getAll(),
  });

  // Fetch recategorizations
  const { data: recategorizations = [], isLoading: isLoadingRecategorizations } = useQuery({
    queryKey: ['recategorizations'],
    queryFn: () => recategorizationsApi.getAll(),
  });

  // Fetch configurations
  const { data: configurations = [], isLoading: isLoadingConfigurations } = useQuery({
    queryKey: ['configurations'],
    queryFn: () => configurationsApi.getAll(),
  });

  // Create tournament mutation
  const createTournamentMutation = useMutation({
    mutationFn: (data: TorneoFormData) => {
      // Ensure name is present (TypeScript type guard)
      if (!data.name) {
        throw new Error('El nombre del torneo es requerido');
      }
      return tournamentsApi.create({
        name: data.name,
        description: data.description,
        maxByes: data.maxByes,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      toast({
        title: '¡Torneo creado!',
        description: 'El torneo ha sido creado exitosamente.',
      });
      form.reset();
      setDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'No se pudo crear el torneo.',
        variant: 'destructive',
      });
    },
  });

  // Redirect if not admin
  if (!user || !isAdmin) {
    return (
      <div className="container py-16 text-center">
        <AlertTriangle className="h-16 w-16 mx-auto text-destructive mb-4" />
        <h1 className="font-display text-3xl tracking-wide mb-4">ACCESO RESTRINGIDO</h1>
        <p className="text-muted-foreground mb-6">
          Esta sección es solo para administradores.
        </p>
        <Link to="/login">
          <Button>Iniciar Sesión</Button>
        </Link>
      </div>
    );
  }

  const onSubmit = async (data: TorneoFormData) => {
    createTournamentMutation.mutate(data);
  };

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground mb-2">
            PANEL DE ADMINISTRACIÓN
          </h1>
          <p className="text-muted-foreground">
            Gestión de torneos, jugadores y configuración del circuito.
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-2">
              <Plus className="h-5 w-5" />
              Nuevo Torneo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl tracking-wide">CREAR TORNEO</DialogTitle>
              <DialogDescription>
                Completá los datos del nuevo torneo. Podrás editarlo después.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre del Torneo *</FormLabel>
                      <FormControl>
                        <Input placeholder="Torneo Verano 2026" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Descripción opcional del torneo..."
                          className="resize-none"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="maxByes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>BYEs Máximos</FormLabel>
                      <FormControl>
                        <Input type="number" min={0} max={32} {...field} />
                      </FormControl>
                      <FormDescription>
                        Cantidad máxima de BYEs en eliminatorias (opcional)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={createTournamentMutation.isPending}>
                    {createTournamentMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Crear Torneo
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Trophy className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{isLoadingTorneos ? '...' : torneos.length}</p>
                <p className="text-xs text-muted-foreground">Torneos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Users className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{isLoadingPairs ? '...' : pairs.length}</p>
                <p className="text-xs text-muted-foreground">Parejas</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-secondary/10">
                <LayoutGrid className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold">8</p>
                <p className="text-xs text-muted-foreground">Zonas Activas</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Medal className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-muted-foreground">Partidos Hoy</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="torneos" className="space-y-6">
        <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
          <TabsTrigger value="torneos" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Trophy className="h-4 w-4 mr-2" />
            Torneos
          </TabsTrigger>
          <TabsTrigger value="jugadores" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Users className="h-4 w-4 mr-2" />
            Jugadores
          </TabsTrigger>
          <TabsTrigger value="parejas" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Users className="h-4 w-4 mr-2" />
            Parejas
          </TabsTrigger>
          <TabsTrigger value="sedes" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            Sedes
          </TabsTrigger>
          <TabsTrigger value="categorias" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Medal className="h-4 w-4 mr-2" />
            Categorías
          </TabsTrigger>
          <TabsTrigger value="sanciones" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Ban className="h-4 w-4 mr-2" />
            Sanciones
          </TabsTrigger>
          <TabsTrigger value="reglamento" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <FileText className="h-4 w-4 mr-2" />
            Reglamento
          </TabsTrigger>
          <TabsTrigger value="recategorizaciones" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <ArrowUpDown className="h-4 w-4 mr-2" />
            Recategorizaciones
          </TabsTrigger>
          <TabsTrigger value="configuracion" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Cog className="h-4 w-4 mr-2" />
            Configuración
          </TabsTrigger>
        </TabsList>

        {/* Torneos Tab */}
        <TabsContent value="torneos">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE TORNEOS</CardTitle>
              <CardDescription>
                Administrá los torneos del circuito, cambiá estados y gestioná las fases.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Torneo</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Sede</TableHead>
                    <TableHead>Parejas</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingTorneos ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : torneos.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        No hay torneos creados aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    torneos.map((torneo: Tournament) => (
                      <TableRow key={torneo.id}>
                        <TableCell className="font-medium">{torneo.name}</TableCell>
                        <TableCell>{format(new Date(torneo.createdAt), 'dd/MM/yyyy')}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{torneo.category?.name || torneo.categoryId || '-'}</Badge>
                        </TableCell>
                        <TableCell>-</TableCell>
                        <TableCell>{torneo._count?.registrations || torneo.registrations?.length || 0}</TableCell>
                        <TableCell>
                          <Badge className={statusLabels[torneo.status]?.className}>
                            {statusLabels[torneo.status]?.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Link to={`/torneos/${torneo.id}`}>
                              <Button variant="ghost" size="icon" title="Ver torneo">
                                <Trophy className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Button variant="ghost" size="icon" title="Editar">
                              <Edit className="h-4 w-4" />
                            </Button>
                            {statusLabels[torneo.status]?.next && (
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                title={`Avanzar a ${statusLabels[statusLabels[torneo.status].next!]?.label}`}
                                className="text-success hover:text-success"
                              >
                                <Play className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Jugadores Tab */}
        <TabsContent value="jugadores">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE JUGADORES</CardTitle>
                <CardDescription>
                  Agregá y editá jugadores del circuito.
                </CardDescription>
              </div>
              <CreatePlayerDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Torneos</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingPlayers ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : players.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No hay jugadores registrados aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    players.map((jugador: Player) => (
                      <TableRow key={jugador.id}>
                        <TableCell className="font-medium">{jugador.name}</TableCell>
                        <TableCell>{jugador.email || '-'}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{jugador.category?.name || '-'}</Badge>
                        </TableCell>
                        <TableCell>-</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Parejas Tab */}
        <TabsContent value="parejas">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE PAREJAS</CardTitle>
                <CardDescription>
                  Creá y gestioná parejas para los torneos.
                </CardDescription>
              </div>
              <CreatePairDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Jugador 1</TableHead>
                    <TableHead>Jugador 2</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Suma</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingPairs ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : pairs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No hay parejas creadas aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    pairs.map((pareja: Pair) => (
                      <TableRow key={pareja.id}>
                        <TableCell className="font-medium">{pareja.player1?.name || pareja.player1Id}</TableCell>
                        <TableCell className="font-medium">{pareja.player2?.name || pareja.player2Id}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{pareja.category || '-'}</Badge>
                        </TableCell>
                        <TableCell>{pareja.sum || '-'}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sedes Tab */}
        <TabsContent value="sedes">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE SEDES</CardTitle>
                <CardDescription>
                  Administrá las sedes donde se juegan los torneos.
                </CardDescription>
              </div>
              <CreateVenueDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Ubicación</TableHead>
                    <TableHead>Teléfono</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingVenues ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : venues.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No hay sedes registradas aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    venues.map((venue: Venue) => (
                      <TableRow key={venue.id}>
                        <TableCell className="font-medium">{venue.name}</TableCell>
                        <TableCell>{venue.location}</TableCell>
                        <TableCell>{venue.phone || '-'}</TableCell>
                        <TableCell>{venue.email || '-'}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categorías Tab */}
        <TabsContent value="categorias">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE CATEGORÍAS</CardTitle>
                <CardDescription>
                  Administrá las categorías de juego.
                </CardDescription>
              </div>
              <CreateCategoryDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingCategories ? (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : categories.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                        No hay categorías creadas aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    categories.map((category: Category) => (
                      <TableRow key={category.id}>
                        <TableCell className="font-medium">{category.name}</TableCell>
                        <TableCell>{category.value}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sanciones Tab */}
        <TabsContent value="sanciones">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE SANCIONES</CardTitle>
                <CardDescription>
                  Administrá las sanciones de los jugadores.
                </CardDescription>
              </div>
              <CreateSanctionDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Jugador</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Razón</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingSanctions ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : sanctions.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No hay sanciones registradas aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    sanctions.map((sanction: Sanction) => (
                      <TableRow key={sanction.id}>
                        <TableCell className="font-medium">{sanction.user?.name || sanction.userId}</TableCell>
                        <TableCell>{sanction.type}</TableCell>
                        <TableCell className="max-w-xs truncate">{sanction.reason}</TableCell>
                        <TableCell>
                          <Badge variant={sanction.status === 'ACTIVE' ? 'destructive' : 'secondary'}>
                            {sanction.status === 'ACTIVE' ? 'Activa' : 'Completada'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reglamento Tab */}
        <TabsContent value="reglamento">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE REGLAMENTO</CardTitle>
                <CardDescription>
                  Administrá las secciones y puntos del reglamento.
                </CardDescription>
              </div>
              <CreateRegulationDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead>Orden</TableHead>
                    <TableHead>Padre</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingRegulations ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : regulations.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                        No hay reglamentos creados aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    regulations.map((regulation: Regulation) => (
                      <TableRow key={regulation.id}>
                        <TableCell className="font-medium">{regulation.title}</TableCell>
                        <TableCell>{regulation.order}</TableCell>
                        <TableCell>{regulation.parent?.title || '-'}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Recategorizaciones Tab */}
        <TabsContent value="recategorizaciones">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE RECATEGORIZACIONES</CardTitle>
                <CardDescription>
                  Administrá los cambios de categoría de los jugadores.
                </CardDescription>
              </div>
              <CreateRecategorizationDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Jugador</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Categoría Anterior</TableHead>
                    <TableHead>Nueva Categoría</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingRecategorizations ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : recategorizations.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No hay recategorizaciones registradas aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    recategorizations.map((recat: Recategorization) => (
                      <TableRow key={recat.id}>
                        <TableCell className="font-medium">{recat.user?.name || recat.userId}</TableCell>
                        <TableCell>
                          <Badge variant={recat.type === 'PROMOTION' ? 'default' : 'secondary'}>
                            {recat.type === 'PROMOTION' ? 'Ascenso' : 'Descenso'}
                          </Badge>
                        </TableCell>
                        <TableCell>{recat.previousCategory?.name || '-'}</TableCell>
                        <TableCell>{recat.newCategory?.name || '-'}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Configuración Tab */}
        <TabsContent value="configuracion">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl tracking-wide">GESTIÓN DE CONFIGURACIÓN</CardTitle>
                <CardDescription>
                  Administrá las configuraciones del sistema.
                </CardDescription>
              </div>
              <CreateConfigurationDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Clave</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingConfigurations ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      </TableCell>
                    </TableRow>
                  ) : configurations.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                        No hay configuraciones creadas aún.
                      </TableCell>
                    </TableRow>
                  ) : (
                    configurations.map((config: Configuration) => (
                      <TableRow key={config.id}>
                        <TableCell className="font-medium">{config.key}</TableCell>
                        <TableCell className="max-w-xs truncate">{config.value}</TableCell>
                        <TableCell className="max-w-xs truncate">{config.description || '-'}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
