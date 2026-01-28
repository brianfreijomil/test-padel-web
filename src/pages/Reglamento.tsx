import { FileText, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const reglamentoSections = [
  {
    id: 'general',
    title: 'Disposiciones Generales',
    content: [
      'El presente reglamento rige todas las competencias organizadas por Punto de Oro.',
      'La inscripción en cualquier torneo implica la aceptación del presente reglamento.',
      'El Comité de Competición tendrá la facultad de interpretar y aplicar este reglamento.',
      'Cualquier situación no prevista será resuelta por el Comité de Competición.',
    ],
  },
  {
    id: 'inscripcion',
    title: 'Inscripción y Categorías',
    content: [
      'Las inscripciones se realizan exclusivamente a través de la plataforma oficial.',
      'Cada pareja debe estar conformada por dos jugadores debidamente registrados.',
      'Las categorías se determinan según la suma de puntuaciones individuales.',
      'El cierre de inscripciones se realizará 48 horas antes del inicio del torneo.',
      'Una vez cerradas las inscripciones, no se aceptarán cambios de pareja.',
    ],
  },
  {
    id: 'zonas',
    title: 'Fase de Zonas',
    content: [
      'Las zonas se conformarán con un mínimo de 3 y un máximo de 4 parejas.',
      'En zonas de 3: cada pareja juega contra todas las demás (todos contra todos).',
      'En zonas de 4: cada pareja juega solo 2 partidos según distribución predefinida.',
      'Sistema de puntos: Victoria = 2 puntos, Derrota = 0 puntos.',
      'En caso de W/O (walkover), el ganador recibe 2 puntos y el resultado es 2-0.',
    ],
  },
  {
    id: 'desempate',
    title: 'Criterios de Desempate',
    content: [
      '1° - Puntos obtenidos',
      '2° - Diferencia de sets (sets ganados menos sets perdidos)',
      '3° - Resultado del enfrentamiento directo',
      '4° - Diferencia de games (games ganados menos games perdidos)',
      '5° - Intervención del Comité de Competición',
    ],
  },
  {
    id: 'eliminacion',
    title: 'Fase de Eliminación',
    content: [
      'Clasifican todos los primeros de cada zona.',
      'El ranking se determina por: puntos, diferencia de sets, diferencia de games.',
      'Se asignan BYEs a las mejores parejas según la cantidad configurada.',
      'Las llaves se arman enfrentando mejor vs peor rankeado.',
      'Los partidos de eliminación se juegan al mejor de 3 sets.',
    ],
  },
  {
    id: 'conducta',
    title: 'Código de Conducta',
    content: [
      'Se espera comportamiento deportivo de todos los participantes.',
      'Está prohibido el uso de lenguaje inapropiado o agresivo.',
      'El consumo de alcohol durante la competencia está prohibido.',
      'Los jugadores deben presentarse con vestimenta adecuada para la práctica del pádel.',
      'El incumplimiento del código de conducta puede resultar en sanciones.',
    ],
  },
  {
    id: 'sanciones',
    title: 'Régimen de Sanciones',
    content: [
      'Advertencia verbal: Primera falta leve.',
      'Advertencia escrita: Segunda falta leve o primera falta moderada.',
      'Pérdida de game: Falta grave durante un partido.',
      'Pérdida de set: Falta muy grave durante un partido.',
      'Descalificación: Acumulación de faltas o falta gravísima.',
      'Suspensión temporal: De 1 a 6 torneos según gravedad.',
      'Expulsión definitiva: Faltas extremadamente graves.',
    ],
  },
  {
    id: 'administracion',
    title: 'Facultades del Administrador',
    content: [
      'Modificar posiciones de zona en casos de empate.',
      'Forzar asignación de BYE a parejas específicas.',
      'Corregir resultados de partidos por errores de carga.',
      'Recalcular standings y rankings del torneo.',
      'Aplicar sanciones según el régimen establecido.',
      'Resolver cualquier situación no contemplada en el reglamento.',
    ],
  },
];

export default function Reglamento() {
  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl gradient-primary">
            <FileText className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-foreground">
            REGLAMENTO
          </h1>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Reglamento oficial de competencia para todos los torneos organizados por Punto de Oro.
          La participación implica la aceptación de todas las normas aquí establecidas.
        </p>
      </div>

      {/* Reglamento Content */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-display text-xl tracking-wide">
            NORMAS DE COMPETICIÓN
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" className="space-y-2">
            {reglamentoSections.map((section) => (
              <AccordionItem key={section.id} value={section.id} className="border rounded-lg px-4">
                <AccordionTrigger className="hover:no-underline">
                  <span className="font-display text-lg tracking-wide text-left">
                    {section.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4">
                  <ul className="space-y-2">
                    {section.content.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-muted-foreground">
                        <span className="text-secondary font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Last Update */}
      <p className="text-sm text-muted-foreground text-center mt-8">
        Última actualización: Enero 2026
      </p>
    </div>
  );
}
