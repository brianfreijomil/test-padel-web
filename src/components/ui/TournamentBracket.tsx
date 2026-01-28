import { cn } from '@/lib/utils';

interface Match {
  id: string;
  pair1?: { player1: { name: string }; player2: { name: string } };
  pair2?: { player1: { name: string }; player2: { name: string } };
  pair1Sets: number;
  pair2Sets: number;
  status: 'PENDING' | 'IN_PROGRESS' | 'FINISHED' | 'WALKOVER';
  result?: 'PAIR1_WIN' | 'PAIR2_WIN' | 'WALKOVER';
  round?: number;
  isBye?: boolean;
}

interface BracketProps {
  matches: Match[];
  rounds: number;
  className?: string;
}

const getRoundName = (round: number, totalRounds: number): string => {
  const roundsFromFinal = totalRounds - round;
  switch (roundsFromFinal) {
    case 0:
      return 'Final';
    case 1:
      return 'Semifinal';
    case 2:
      return 'Cuartos';
    case 3:
      return 'Octavos';
    case 4:
      return 'Dieciseisavos';
    default:
      return `Ronda ${round}`;
  }
};

interface MatchCardProps {
  match: Match;
  className?: string;
}

function MatchCard({ match, className }: MatchCardProps) {
  const pair1Name = match.pair1
    ? `${match.pair1.player1.name.split(' ')[0]} / ${match.pair1.player2.name.split(' ')[0]}`
    : 'TBD';
  const pair2Name = match.pair2
    ? `${match.pair2.player1.name.split(' ')[0]} / ${match.pair2.player2.name.split(' ')[0]}`
    : 'TBD';

  const pair1Won = match.result === 'PAIR1_WIN' || (match.result === 'WALKOVER' && match.pair1Sets > match.pair2Sets);
  const pair2Won = match.result === 'PAIR2_WIN' || (match.result === 'WALKOVER' && match.pair2Sets > match.pair1Sets);

  if (match.isBye) {
    return (
      <div className={cn("bg-muted/50 rounded-lg p-3 text-center text-sm text-muted-foreground", className)}>
        <span className="font-medium">BYE</span>
      </div>
    );
  }

  return (
    <div className={cn(
      "bg-card rounded-lg border border-border overflow-hidden shadow-sm",
      match.status === 'IN_PROGRESS' && "ring-2 ring-secondary animate-pulse-glow",
      className
    )}>
      {/* Pair 1 */}
      <div className={cn(
        "flex items-center justify-between px-3 py-2 border-b border-border",
        pair1Won && "bg-success/10"
      )}>
        <span className={cn(
          "text-sm font-medium truncate flex-1",
          pair1Won && "text-success",
          !match.pair1 && "text-muted-foreground italic"
        )}>
          {pair1Name}
        </span>
        <span className={cn(
          "text-sm font-bold min-w-[24px] text-center",
          pair1Won && "text-success"
        )}>
          {match.status !== 'PENDING' ? match.pair1Sets : '-'}
        </span>
      </div>

      {/* Pair 2 */}
      <div className={cn(
        "flex items-center justify-between px-3 py-2",
        pair2Won && "bg-success/10"
      )}>
        <span className={cn(
          "text-sm font-medium truncate flex-1",
          pair2Won && "text-success",
          !match.pair2 && "text-muted-foreground italic"
        )}>
          {pair2Name}
        </span>
        <span className={cn(
          "text-sm font-bold min-w-[24px] text-center",
          pair2Won && "text-success"
        )}>
          {match.status !== 'PENDING' ? match.pair2Sets : '-'}
        </span>
      </div>

      {/* Status indicator */}
      {match.status === 'WALKOVER' && (
        <div className="px-3 py-1 bg-warning/20 text-center">
          <span className="text-xs font-medium text-warning">W/O</span>
        </div>
      )}
    </div>
  );
}

export function TournamentBracket({ matches, rounds, className }: BracketProps) {
  // Group matches by round
  const matchesByRound: Record<number, Match[]> = {};
  for (let i = 1; i <= rounds; i++) {
    matchesByRound[i] = matches.filter(m => m.round === i);
  }

  return (
    <div className={cn("overflow-x-auto", className)}>
      <div className="flex gap-4 md:gap-8 min-w-max p-4">
        {Array.from({ length: rounds }, (_, i) => i + 1).map((round) => {
          const roundMatches = matchesByRound[round] || [];
          const matchHeight = 80; // Approximate height of match card
          const gapMultiplier = Math.pow(2, round - 1);

          return (
            <div key={round} className="flex flex-col min-w-[180px] md:min-w-[220px]">
              {/* Round Header */}
              <div className="text-center mb-4">
                <span className="font-display text-lg tracking-wide text-foreground">
                  {getRoundName(round, rounds)}
                </span>
              </div>

              {/* Matches */}
              <div 
                className="flex flex-col justify-around flex-1"
                style={{ gap: `${(gapMultiplier - 1) * matchHeight + 16}px` }}
              >
                {roundMatches.length > 0 ? (
                  roundMatches.map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))
                ) : (
                  <div className="text-center text-muted-foreground text-sm">
                    Sin partidos
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Simple bracket for displaying 8-team single elimination
export function SimpleBracket() {
  // Demo data
  const demoMatches: Match[] = [
    // Cuartos (Round 1)
    { id: '1', round: 1, pair1: { player1: { name: 'Juan' }, player2: { name: 'Pedro' } }, pair2: { player1: { name: 'Carlos' }, player2: { name: 'Luis' } }, pair1Sets: 2, pair2Sets: 0, status: 'FINISHED', result: 'PAIR1_WIN' },
    { id: '2', round: 1, pair1: { player1: { name: 'Diego' }, player2: { name: 'Pablo' } }, pair2: { player1: { name: 'Martin' }, player2: { name: 'Andrés' } }, pair1Sets: 1, pair2Sets: 2, status: 'FINISHED', result: 'PAIR2_WIN' },
    { id: '3', round: 1, pair1: { player1: { name: 'Roberto' }, player2: { name: 'Lucas' } }, pair2: { player1: { name: 'Nicolas' }, player2: { name: 'Jorge' } }, pair1Sets: 2, pair2Sets: 1, status: 'FINISHED', result: 'PAIR1_WIN' },
    { id: '4', round: 1, pair1: { player1: { name: 'Felipe' }, player2: { name: 'Mateo' } }, pair2: { player1: { name: 'Gabriel' }, player2: { name: 'Daniel' } }, pair1Sets: 0, pair2Sets: 2, status: 'FINISHED', result: 'PAIR2_WIN' },
    // Semis (Round 2)
    { id: '5', round: 2, pair1: { player1: { name: 'Juan' }, player2: { name: 'Pedro' } }, pair2: { player1: { name: 'Martin' }, player2: { name: 'Andrés' } }, pair1Sets: 2, pair2Sets: 1, status: 'FINISHED', result: 'PAIR1_WIN' },
    { id: '6', round: 2, pair1: { player1: { name: 'Roberto' }, player2: { name: 'Lucas' } }, pair2: { player1: { name: 'Gabriel' }, player2: { name: 'Daniel' } }, pair1Sets: 0, pair2Sets: 0, status: 'IN_PROGRESS' },
    // Final (Round 3)
    { id: '7', round: 3, pair1: { player1: { name: 'Juan' }, player2: { name: 'Pedro' } }, pair2: undefined, pair1Sets: 0, pair2Sets: 0, status: 'PENDING' },
  ];

  return <TournamentBracket matches={demoMatches} rounds={3} />;
}
