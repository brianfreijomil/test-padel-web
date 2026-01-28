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
import { regulationsApi } from '@/services/api';

const regulationSchema = z.object({
  title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
  content: z.string().min(10, 'El contenido debe tener al menos 10 caracteres'),
  parentId: z.string().optional(),
  order: z.coerce.number().int().min(0, 'El orden debe ser mayor o igual a 0'),
});

type RegulationFormData = z.infer<typeof regulationSchema>;

export function CreateRegulationDialog() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: regulations = [] } = useQuery({
    queryKey: ['regulations'],
    queryFn: () => regulationsApi.getAll(),
  });

  // Flatten regulations to get all (including nested)
  const allRegulations: { id: string; title: string; level: number }[] = [];
  const flattenRegulations = (regs: any[], level = 0) => {
    regs.forEach(reg => {
      allRegulations.push({ id: reg.id, title: '  '.repeat(level) + reg.title, level });
      if (reg.children && reg.children.length > 0) {
        flattenRegulations(reg.children, level + 1);
      }
    });
  };
  flattenRegulations(regulations);

  const form = useForm<RegulationFormData>({
    resolver: zodResolver(regulationSchema),
    defaultValues: {
      title: '',
      content: '',
      parentId: '',
      order: 0,
    },
  });

  const createRegulationMutation = useMutation({
    mutationFn: (data: RegulationFormData) => regulationsApi.create({
      title: data.title,
      content: data.content,
      parentId: data.parentId || undefined,
      order: data.order,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['regulations'] });
      toast({
        title: '¡Reglamento creado!',
        description: 'El reglamento ha sido creado exitosamente.',
      });
      form.reset();
      setDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'No se pudo crear el reglamento.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = async (data: RegulationFormData) => {
    createRegulationMutation.mutate(data);
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Reglamento
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl tracking-wide">CREAR REGLAMENTO</DialogTitle>
          <DialogDescription>
            Agregá una nueva sección o punto al reglamento.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título *</FormLabel>
                  <FormControl>
                    <Input placeholder="Disposiciones Generales" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contenido *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Contenido del reglamento..." 
                      className="min-h-[150px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="parentId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sección Padre (opcional)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Ninguna (sección principal)" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="">Ninguna (sección principal)</SelectItem>
                        {allRegulations.map((reg) => (
                          <SelectItem key={reg.id} value={reg.id}>
                            {reg.title}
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
                name="order"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Orden *</FormLabel>
                    <FormControl>
                      <Input type="number" min={0} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={createRegulationMutation.isPending}>
                {createRegulationMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Crear Reglamento
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
