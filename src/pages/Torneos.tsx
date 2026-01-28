import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, Calendar, MapPin, Users, Trophy, X, ChevronDown, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { tournamentsApi } from '@/services/api';
import type { Tournament } from '@/types/api';

const statusLabels: Record<string, { label: string; className: string }> = {
  DRAFT: { label: 'Borrador', className: 'bg-muted text-muted-foreground' },
  REGISTRATION: { label: 'Inscripciones', className: 'bg-success/10 text-success' },
  ZONES: { label: 'Fase de Zonas', className: 'bg-secondary/10 text-secondary' },
  ELIMINATION: { label: 'Eliminatorias', className: 'bg-warning/10 text-warning' },
  FINISHED: { label: 'Finalizado', className: 'bg-muted text-muted-foreground' },
};

export default function Torneos() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState<Date | undefined>();
  const [dateTo, setDateTo] = useState<Date | undefined>();
  const [showFilters, setShowFilters] = useState(false);

  const { data: torneos = [], isLoading, error } = useQuery({
    queryKey: ['tournaments'],
    queryFn: () => tournamentsApi.getAll(),
  });

  const filteredTorneos = torneos.filter((torneo: Tournament) => {
    const matchesSearch = torneo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (torneo.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    // Note: category and sede are not in the API response, so we skip those filters
    const matchesStatus = statusFilter === 'all' || torneo.status === statusFilter;
    const matchesYear = yearFilter === 'all' || torneo.createdAt.startsWith(yearFilter);
    
    const torneoDate = new Date(torneo.createdAt);
    const matchesDateFrom = !dateFrom || torneoDate >= dateFrom;
    const matchesDateTo = !dateTo || torneoDate <= dateTo;

    return matchesSearch && matchesStatus && matchesYear && matchesDateFrom && matchesDateTo;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setYearFilter('all');
    setDateFrom(undefined);
    setDateTo(undefined);
  };

  const hasActiveFilters = searchQuery || statusFilter !== 'all' || yearFilter !== 'all' || dateFrom || dateTo;

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground mb-2">
          TORNEOS
        </h1>
        <p className="text-muted-foreground">
          Explorá todos los torneos del circuito y encontrá el próximo para competir.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4 mb-8">
        {/* Search Bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o sede..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={cn(showFilters && "bg-muted")}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filtros
            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", showFilters && "rotate-180")} />
          </Button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <Card className="border-border/50 animate-fade-in">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Category - Removed as it's not in API response */}

                {/* Status */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Estado</label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="REGISTRATION">Inscripciones</SelectItem>
                      <SelectItem value="ZONES">Fase de Zonas</SelectItem>
                      <SelectItem value="ELIMINATION">Eliminatorias</SelectItem>
                      <SelectItem value="FINISHED">Finalizados</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Year */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Año del Circuito</label>
                  <Select value={yearFilter} onValueChange={setYearFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="2026">2026</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2024">2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Date From */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Desde</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start font-normal">
                        <Calendar className="mr-2 h-4 w-4" />
                        {dateFrom ? format(dateFrom, 'dd/MM/yyyy') : 'Seleccionar'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={dateFrom}
                        onSelect={setDateFrom}
                        locale={es}
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Date To */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Hasta</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start font-normal">
                        <Calendar className="mr-2 h-4 w-4" />
                        {dateTo ? format(dateTo, 'dd/MM/yyyy') : 'Seleccionar'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={dateTo}
                        onSelect={setDateTo}
                        locale={es}
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="flex justify-end mt-4 pt-4 border-t border-border">
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-2" />
                    Limpiar filtros
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Active Filters Tags */}
        {hasActiveFilters && !showFilters && (
          <div className="flex flex-wrap gap-2">
            {statusFilter !== 'all' && (
              <Badge variant="secondary" className="gap-1">
                {statusLabels[statusFilter]?.label}
                <button onClick={() => setStatusFilter('all')}><X className="h-3 w-3" /></button>
              </Badge>
            )}
            {yearFilter !== 'all' && (
              <Badge variant="secondary" className="gap-1">
                {yearFilter}
                <button onClick={() => setYearFilter('all')}><X className="h-3 w-3" /></button>
              </Badge>
            )}
            {dateFrom && (
              <Badge variant="secondary" className="gap-1">
                Desde {format(dateFrom, 'dd/MM/yy')}
                <button onClick={() => setDateFrom(undefined)}><X className="h-3 w-3" /></button>
              </Badge>
            )}
            {dateTo && (
              <Badge variant="secondary" className="gap-1">
                Hasta {format(dateTo, 'dd/MM/yy')}
                <button onClick={() => setDateTo(undefined)}><X className="h-3 w-3" /></button>
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {/* Error State */}
      {error && (
        <Card className="border-border/50">
          <CardContent className="py-16 text-center">
            <Trophy className="h-12 w-12 mx-auto text-destructive mb-4" />
            <h3 className="font-display text-xl tracking-wide mb-2">ERROR AL CARGAR TORNEOS</h3>
            <p className="text-muted-foreground">
              {error instanceof Error ? error.message : 'Ocurrió un error al cargar los torneos.'}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Results Count */}
      {!isLoading && !error && (
        <p className="text-sm text-muted-foreground mb-4">
          {filteredTorneos.length} torneo{filteredTorneos.length !== 1 ? 's' : ''} encontrado{filteredTorneos.length !== 1 ? 's' : ''}
        </p>
      )}

      {/* Tournaments Grid */}
      {!isLoading && !error && filteredTorneos.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTorneos.map((torneo: Tournament) => (
            <Link key={torneo.id} to={`/torneos/${torneo.id}`}>
              <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 h-full border-border/50 hover:-translate-y-1">
                <div className="h-2 gradient-primary" />
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="font-medium">
                      {torneo._count?.registrations || 0} parejas
                    </Badge>
                    <Badge className={cn('text-base px-3 py-1', statusLabels[torneo.status]?.className)}>
                      {statusLabels[torneo.status]?.label}
                    </Badge>
                  </div>
                  <CardTitle className="font-display text-xl tracking-wide group-hover:text-primary transition-colors">
                    {torneo.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {torneo.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {torneo.description}
                    </p>
                  )}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    {format(new Date(torneo.createdAt), "d 'de' MMMM, yyyy", { locale: es })}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4 flex-shrink-0" />
                    {torneo._count?.registrations || 0} parejas inscriptas
                  </div>
                  
                  <div className="pt-2">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Trophy className="h-4 w-4 mr-2" />
                      Ver Torneo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && filteredTorneos.length === 0 && (
        <Card className="border-border/50">
          <CardContent className="py-16 text-center">
            <Trophy className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-display text-xl tracking-wide mb-2">NO SE ENCONTRARON TORNEOS</h3>
            <p className="text-muted-foreground">
              Probá ajustando los filtros o realizando una nueva búsqueda.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
