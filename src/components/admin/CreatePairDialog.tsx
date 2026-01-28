import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Loader2, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { playersApi, pairsApi } from '@/services/api';
import type { Player } from '@/types/api';

const pairSchema = z.object({
  player1Id: z.string().min(1, 'Jugador 1 es requerido'),
  player2Id: z.string().min(1, 'Jugador 2 es requerido'),
  category: z.string().min(1, 'La categoría es requerida'),
}).refine((data) => data.player1Id !== data.player2Id, {
  message: "Los jugadores deben ser diferentes",
  path: ["player2Id"],
});

type PairFormData = z.infer<typeof pairSchema>;

interface CreatePairDialogProps {
  onPairCreated?: (pair: { id: string; player1: Player; player2: Player; category: string }) => void;
}

function PlayerSelector({ 
  selectedPlayer, 
  onSelect, 
  excludePlayerId,
  label 
}: { 
  selectedPlayer: Player | null;
  onSelect: (player: Player) => void;
  excludePlayerId?: string;
  label: string;
}) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredPlayers = players.filter((p: Player) => {
    if (excludePlayerId && p.id === excludePlayerId) return false;
    if (!search) return true;
    const fullName = p.name?.toLowerCase() || '';
    return fullName.includes(search.toLowerCase());
  });

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      {selectedPlayer ? (
        <div className="flex items-center justify-between p-3 border rounded-md bg-muted/50">
          <div className="flex items-center gap-2">
            <span className="font-medium">{selectedPlayer.name}</span>
            <Badge variant="outline">{selectedPlayer.category?.name || '-'}</Badge>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6"
            onClick={() => onSelect(null as any)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar jugador..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              className="pl-9"
            />
          </div>
          {isOpen && (
            <ScrollArea className="h-40 border rounded-md">
              <div className="p-2 space-y-1">
                {filteredPlayers.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No se encontraron jugadores
                  </p>
                ) : (
                  filteredPlayers.map((player) => (
                    <button
                      key={player.id}
                      type="button"
                      className="w-full flex items-center justify-between p-2 rounded-md hover:bg-muted transition-colors text-left"
                      onClick={() => {
                        onSelect(player);
                        setSearch('');
                        setIsOpen(false);
                      }}
                    >
                      <span>{player.name}</span>
                      <Badge variant="outline" className="text-xs">{player.category?.name || '-'}</Badge>
                    </button>
                  ))
                )}
              </div>
            </ScrollArea>
          )}
        </div>
      )}
    </div>
  );
}

export function CreatePairDialog({ onPairCreated }: CreatePairDialogProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [player1, setPlayer1] = useState<Player | null>(null);
  const [player2, setPlayer2] = useState<Player | null>(null);

  // Fetch players
  const { data: players = [] } = useQuery({
    queryKey: ['players'],
    queryFn: () => playersApi.getAll(),
  });

  const form = useForm<PairFormData>({
    resolver: zodResolver(pairSchema),
    defaultValues: {
      player1Id: '',
      player2Id: '',
      category: '',
    },
  });

  // Create pair mutation
  const createPairMutation = useMutation({
    mutationFn: (data: PairFormData) => pairsApi.create(data),
    onSuccess: (newPair) => {
      queryClient.invalidateQueries({ queryKey: ['pairs'] });
      toast({
        title: '¡Pareja creada!',
        description: `La pareja ha sido creada exitosamente.`,
      });
      onPairCreated?.(newPair as any);
      form.reset();
      setPlayer1(null);
      setPlayer2(null);
      setDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'No se pudo crear la pareja.',
        variant: 'destructive',
      });
    },
  });

  const handlePlayer1Select = (player: Player | null) => {
    setPlayer1(player);
    form.setValue('player1Id', player?.id || '');
  };

  const handlePlayer2Select = (player: Player | null) => {
    setPlayer2(player);
    form.setValue('player2Id', player?.id || '');
  };

  const onSubmit = async (data: PairFormData) => {
    if (!player1 || !player2) return;
    createPairMutation.mutate(data);
  };

  const handleDialogChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      form.reset();
      setPlayer1(null);
      setPlayer2(null);
    }
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Nueva Pareja
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl tracking-wide">CREAR PAREJA</DialogTitle>
          <DialogDescription>
            Seleccioná dos jugadores para formar una pareja.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="player1Id"
              render={() => (
                <FormItem>
                  <PlayerSelector
                    selectedPlayer={player1}
                    onSelect={handlePlayer1Select}
                    excludePlayerId={player2?.id}
                    label="Jugador 1 *"
                  />
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="player2Id"
              render={() => (
                <FormItem>
                  <PlayerSelector
                    selectedPlayer={player2}
                    onSelect={handlePlayer2Select}
                    excludePlayerId={player1?.id}
                    label="Jugador 2 *"
                  />
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Categoría de la Pareja *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar categoría" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="A">Categoría A</SelectItem>
                      <SelectItem value="B">Categoría B</SelectItem>
                      <SelectItem value="C">Categoría C</SelectItem>
                      <SelectItem value="D">Categoría D</SelectItem>
                      <SelectItem value="MIXTO">Mixto</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    La categoría se determina según el reglamento del circuito.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => handleDialogChange(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={createPairMutation.isPending || !player1 || !player2}>
                {createPairMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Crear Pareja
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
