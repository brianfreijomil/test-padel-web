// API Types based on backend documentation

export type TournamentStatus = 'DRAFT' | 'REGISTRATION' | 'ZONES' | 'ELIMINATION' | 'FINISHED';
export type MatchStatus = 'PENDING' | 'IN_PROGRESS' | 'FINISHED' | 'WALKOVER';
export type MatchResult = 'PAIR1_WIN' | 'PAIR2_WIN' | 'WALKOVER';
export type UserRole = 'USER' | 'ADMIN';
export type Gender = 'MALE' | 'FEMALE';
export type Handedness = 'RIGHT' | 'LEFT';
export type CourtPosition = 'RIGHT' | 'LEFT' | 'AMBIDEXTROUS';

// User
export interface User {
  id: string;
  email: string;
  name: string;
  firstName?: string;
  lastName?: string;
  dni?: string;
  role: UserRole;
  categoryId?: string;
  category?: Category;
  gender?: Gender;
  birthDate?: string;
  phone?: string;
  residence?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  handedness?: Handedness;
  courtPosition?: CourtPosition;
  createdAt?: string;
  updatedAt?: string;
}

// Auth
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  dni?: string;
  role?: UserRole;
  categoryId?: string;
  gender?: Gender;
  birthDate?: string;
  phone?: string;
  residence?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  handedness?: Handedness;
  courtPosition?: CourtPosition;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

// Player (alias de User en el backend)
export interface Player {
  id: string;
  name: string;
  email: string;
  category?: Category;
  role: UserRole;
  createdAt?: string;
}

export interface CreatePlayerRequest {
  name: string;
  categoryId?: string;
  userId?: string;
}

// Pair
export interface Pair {
  id: string;
  player1Id: string;
  player2Id: string;
  category?: string;
  sum?: number;
  player1?: Player;
  player2?: Player;
  createdAt?: string;
}

export interface CreatePairRequest {
  player1Id: string;
  player2Id: string;
  category?: string;
  sum?: number;
}

// Tournament
export interface Tournament {
  id: string;
  name: string;
  description?: string;
  status: TournamentStatus;
  organizerId: string;
  categoryId?: string;
  category?: Category;
  maxByes: number;
  createdAt: string;
  updatedAt: string;
  organizer?: User;
  registrations?: TournamentRegistration[];
  groups?: Group[];
  matches?: Match[];
  byes?: Bye[];
  _count?: {
    registrations: number;
    groups: number;
    matches: number;
  };
}

export interface CreateTournamentRequest {
  name: string;
  description?: string;
  maxByes?: number;
}

export interface TournamentRegistration {
  id: string;
  tournamentId: string;
  pairId: string;
  registeredAt: string;
  pair: Pair;
}

export interface RegisterPairRequest {
  pairId: string;
}

// Group (Zona)
export interface Group {
  id: string;
  name: string;
  size: number;
  tournamentId: string;
  pairs?: Pair[];
  standings?: Standing[];
}

// Standing
export interface Standing {
  id?: string;
  groupId: string;
  pairId: string;
  pair?: Pair;
  position: number;
  points: number;
  setsWon: number;
  setsLost: number;
  gamesWon: number;
  gamesLost: number;
  manualOrder?: number;
}

// Match
export interface Match {
  id: string;
  tournamentId: string;
  groupId?: string;
  pair1Id: string;
  pair2Id: string;
  status: MatchStatus;
  result?: MatchResult;
  pair1Sets: number;
  pair2Sets: number;
  pair1Games?: number;
  pair2Games?: number;
  isElimination: boolean;
  round?: number;
  scheduledAt?: string;
  playedAt?: string;
  pair1?: Pair;
  pair2?: Pair;
}

export interface UpdateMatchResultRequest {
  result: MatchResult;
  pair1Sets: number;
  pair2Sets: number;
  pair1Games?: number;
  pair2Games?: number;
}

export interface WalkoverRequest {
  winnerPairId: string;
}

// Ranking
export interface RankingEntry {
  pairId: string;
  pair: Pair;
  points: number;
  setsWon: number;
  setsLost: number;
  gamesWon: number;
  gamesLost: number;
}

// Bye
export interface Bye {
  id: string;
  tournamentId: string;
  pairId: string;
  round: number;
  pair?: Pair;
}

export interface ForceByeRequest {
  pairId: string;
  round: number;
}

// Announcement
export interface Announcement {
  id: string;
  tournamentId: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface CreateAnnouncementRequest {
  tournamentId: string;
  title: string;
  content: string;
}

// Admin endpoints responses
export interface CreateZonesResponse {
  id: string;
  name: string;
  size: number;
  pairs: Pair[];
}[]

export interface EliminationPhaseResponse {
  totalQualified: number;
  nextPowerOf2: number;
  byes: number;
  matchesCreated: number;
}

export interface UpdateStandingRequest {
  position: number;
  manualOrder?: number;
}

// Query parameters
export interface GetMatchesParams {
  tournamentId?: string;
  groupId?: string;
  isElimination?: boolean;
}

// Category
export interface Category {
  id: string;
  name: string;
  value: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCategoryRequest {
  name: string;
  value: number;
}

export interface UpdateCategoryRequest {
  name?: string;
  value?: number;
}

// Venue
export interface Venue {
  id: string;
  name: string;
  location: string;
  phone?: string;
  email?: string;
  schedule: string;
  amenities: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateVenueRequest {
  name: string;
  location: string;
  phone?: string;
  email?: string;
  schedule: string;
  amenities: string[];
}

export interface UpdateVenueRequest {
  name?: string;
  location?: string;
  phone?: string;
  email?: string;
  schedule?: string;
  amenities?: string[];
}

// Regulation
export interface Regulation {
  id: string;
  title: string;
  content: string;
  parentId?: string;
  parent?: Regulation;
  children?: Regulation[];
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateRegulationRequest {
  title: string;
  content: string;
  parentId?: string;
  order: number;
}

export interface UpdateRegulationRequest {
  title?: string;
  content?: string;
  parentId?: string;
  order?: number;
}

// Sanction
export type SanctionStatus = 'ACTIVE' | 'COMPLETED';

export interface Sanction {
  id: string;
  userId: string;
  user?: User;
  type: string;
  reason: string;
  startDate: string;
  endDate?: string;
  status: SanctionStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateSanctionRequest {
  userId: string;
  type: string;
  reason: string;
  startDate: string;
  endDate?: string;
}

export interface UpdateSanctionRequest {
  type?: string;
  reason?: string;
  startDate?: string;
  endDate?: string;
  status?: SanctionStatus;
}

// Recategorization
export type RecategorizationType = 'PROMOTION' | 'DEMOTION';

export interface Recategorization {
  id: string;
  userId: string;
  user?: User;
  previousCategoryId: string;
  previousCategory?: Category;
  newCategoryId: string;
  newCategory?: Category;
  type: RecategorizationType;
  reason: string;
  date: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateRecategorizationRequest {
  userId: string;
  previousCategoryId: string;
  newCategoryId: string;
  type: RecategorizationType;
  reason: string;
}

export interface UpdateRecategorizationRequest {
  previousCategoryId?: string;
  newCategoryId?: string;
  type?: RecategorizationType;
  reason?: string;
  date?: string;
}

// Configuration
export interface Configuration {
  id: string;
  key: string;
  value: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateConfigurationRequest {
  key: string;
  value: string;
  description?: string;
}

export interface UpdateConfigurationRequest {
  value?: string;
  description?: string;
}

// Create Match Request
export interface CreateMatchRequest {
  tournamentId: string;
  groupId?: string;
  pair1Id: string;
  pair2Id: string;
  isElimination?: boolean;
  round?: number;
}


