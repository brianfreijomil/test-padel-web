import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, Send, Loader2, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const contactSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  subject: z.string().min(5, 'El asunto debe tener al menos 5 caracteres'),
  message: z.string().min(20, 'El mensaje debe tener al menos 20 caracteres'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contacto() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: '¡Mensaje enviado!',
      description: 'Nos pondremos en contacto contigo a la brevedad.',
    });
    
    form.reset();
    setIsLoading(false);
  };

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground mb-2">
          CONTACTO
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          ¿Tenés consultas sobre torneos, inscripciones o sedes? Escribinos y te responderemos a la brevedad.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="font-display text-xl tracking-wide">ENVIANOS UN MENSAJE</CardTitle>
            <CardDescription>
              Completá el formulario y nos pondremos en contacto.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre completo</FormLabel>
                      <FormControl>
                        <Input placeholder="Juan Pérez" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="tu@email.com" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Asunto</FormLabel>
                      <FormControl>
                        <Input placeholder="Consulta sobre inscripción" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mensaje</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Escribí tu mensaje..."
                          className="min-h-[120px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full gap-2" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  Enviar Mensaje
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <div className="space-y-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="font-display text-xl tracking-wide">INFORMACIÓN DE CONTACTO</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Email</h3>
                  <a href="mailto:contacto@puntodeoro.com" className="text-muted-foreground hover:text-primary transition-colors">
                    contacto@puntodeoro.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Teléfono</h3>
                  <a href="tel:+5411 1234-5678" className="text-muted-foreground hover:text-primary transition-colors">
                    +54 11 1234-5678
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Ubicación</h3>
                  <p className="text-muted-foreground">
                    Buenos Aires, Argentina
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 overflow-hidden">
            <div className="h-2 gradient-primary" />
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <Trophy className="h-8 w-8 text-secondary" />
                <div>
                  <h3 className="font-display text-xl tracking-wide">PUNTO DE ORO</h3>
                  <p className="text-sm text-muted-foreground">Circuito Oficial de Pádel</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm">
                Organizamos torneos de pádel de primer nivel desde 2020. 
                Nuestra misión es promover el deporte y brindar la mejor experiencia competitiva.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-muted/30">
            <CardContent className="pt-6">
              <h3 className="font-medium mb-2">Horarios de Atención</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Lunes a Viernes: 9:00 - 18:00</p>
                <p>Sábados: 10:00 - 14:00</p>
                <p>Domingos y feriados: Cerrado</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
