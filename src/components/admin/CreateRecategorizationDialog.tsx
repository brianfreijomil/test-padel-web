import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { recategorizationsApi, playersApi, categoriesApi } from '@/services/api';

const recategorizationSchema = z.object({
  userId: z.string().min(1, 'El jugador es requerido'),
  previousCategoryId: z.string().min(1, 'La categoría anterior es requerida'),
  newCategoryId: z.string().min(1, 'La nueva categoría es requerida'),
  type: z.enum(['PROMOTION', 'DEMOTION']),
  reason: z.string().min(5, 'La razón debe tener al menos 5 caracteres'),
});

type RecategorizationFormData = z.infer<typeof recategorizationSchema>;

export function CreateRecategorizationDialog() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: players = [] } = useQuery({
    queryKey: ['players'],
    queryFn: () => playersApi.getAll(),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.getAll(),
  });

  const form = useForm<RecategorizationFormData>({
    resolver: zodResolver(recategorizationSchema),
    defaultValues: {
      userId: '',
      previousCategoryId: '',
      newCategoryId: '',
      type: 'PROMOTION',
      reason: '',
    },
  });

  const createRecategorizationMutation = useMutation({
    mutationFn: (data: RecategorizationFormData) => recategorizationsApi.create({
      userId: data.userId,
      previousCategoryId: data.previousCategoryId,
      newCategoryId: data.newCategoryId,
      type: data.type,
      reason: data.reason,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recategorizations'] });
      queryClient.invalidateQueries({ queryKey: ['players'] });
      toast({
        title: '¡Recategorización creada!',
        description: 'La recategorización ha sido registrada exitosamente.',
      });
      form.reset();
      setDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'No se pudo crear la recategorización.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = async (data: RecategorizationFormData) => {
    createRecategorizationMutation.mutate(data);
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Nueva Recategorización
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl tracking-wide">CREAR RECATEGORIZACIÓN</DialogTitle>
          <DialogDescription>
            Registrá un cambio de categoría para un jugador.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="userId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Jugador *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar jugador" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {players.map((player) => (
                        <SelectItem key={player.id} value={player.id}>
                          {player.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="previousCategoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoría Anterior *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="newCategoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nueva Categoría *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="PROMOTION">Ascenso</SelectItem>
                      <SelectItem value="DEMOTION">Descenso</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Razón *</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Motivo del cambio de categoría..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={createRecategorizationMutation.isPending}>
                {createRecategorizationMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Crear Recategorización
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
