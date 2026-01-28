import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  User,
  Category,
  Player,
  CreatePlayerRequest,
  Pair,
  CreatePairRequest,
  Tournament,
  CreateTournamentRequest,
  TournamentRegistration,
  RegisterPairRequest,
  Group,
  Standing,
  Match,
  UpdateMatchResultRequest,
  WalkoverRequest,
  RankingEntry,
  Bye,
  ForceByeRequest,
  Announcement,
  CreateAnnouncementRequest,
  CreateZonesResponse,
  EliminationPhaseResponse,
  UpdateStandingRequest,
  GetMatchesParams,
  CreateMatchRequest,
  Category,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  Venue,
  CreateVenueRequest,
  UpdateVenueRequest,
  Regulation,
  CreateRegulationRequest,
  UpdateRegulationRequest,
  Sanction,
  CreateSanctionRequest,
  UpdateSanctionRequest,
  Recategorization,
  CreateRecategorizationRequest,
  UpdateRecategorizationRequest,
  Configuration,
  CreateConfigurationRequest,
  UpdateConfigurationRequest,
} from '@/types/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Helper function to get auth token
function getToken(): string | null {
  return localStorage.getItem('token');
}

// Helper function to handle API errors
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
    throw new Error(error.message || `Error ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

// Helper function to make authenticated requests
async function authenticatedFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (response.status === 401) {
    // Token expired, clear storage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    throw new Error('Sesión expirada. Por favor, inicia sesión nuevamente.');
  }

  return handleResponse<T>(response);
}

// ==================== AUTH ====================

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<AuthResponse>(response);
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<AuthResponse>(response);
  },
};

// ==================== USERS ====================

export const usersApi = {
  create: async (data: RegisterRequest): Promise<User> => {
    return authenticatedFetch<User>('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getAll: async (): Promise<User[]> => {
    return authenticatedFetch<User[]>('/users');
  },
};

// ==================== PLAYERS ====================

export const playersApi = {
  create: async (data: CreatePlayerRequest): Promise<Player> => {
    return authenticatedFetch<Player>('/players', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getAll: async (): Promise<Player[]> => {
    return authenticatedFetch<Player[]>('/players');
  },
};

// ==================== PAIRS ====================

export const pairsApi = {
  create: async (data: CreatePairRequest): Promise<Pair> => {
    return authenticatedFetch<Pair>('/pairs', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getAll: async (): Promise<Pair[]> => {
    return authenticatedFetch<Pair[]>('/pairs');
  },

  getById: async (id: string): Promise<Pair> => {
    return authenticatedFetch<Pair>(`/pairs/${id}`);
  },
};

// ==================== TOURNAMENTS ====================

export const tournamentsApi = {
  // Admin only
  create: async (data: CreateTournamentRequest): Promise<Tournament> => {
    return authenticatedFetch<Tournament>('/admin/tournaments', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getAll: async (): Promise<Tournament[]> => {
    return authenticatedFetch<Tournament[]>('/tournaments');
  },

  getById: async (id: string): Promise<Tournament> => {
    return authenticatedFetch<Tournament>(`/tournaments/${id}`);
  },

  registerPair: async (tournamentId: string, data: RegisterPairRequest): Promise<TournamentRegistration> => {
    return authenticatedFetch<TournamentRegistration>(`/tournaments/${tournamentId}/register`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getRanking: async (tournamentId: string): Promise<RankingEntry[]> => {
    return authenticatedFetch<RankingEntry[]>(`/tournaments/${tournamentId}/ranking`);
  },

  getGroupStandings: async (tournamentId: string, groupId: string): Promise<Standing[]> => {
    return authenticatedFetch<Standing[]>(`/tournaments/${tournamentId}/groups/${groupId}/standings`);
  },
};

// ==================== MATCHES ====================

export const matchesApi = {
  getAll: async (params?: GetMatchesParams): Promise<Match[]> => {
    const queryParams = new URLSearchParams();
    if (params?.tournamentId) queryParams.append('tournamentId', params.tournamentId);
    if (params?.groupId) queryParams.append('groupId', params.groupId);
    if (params?.isElimination !== undefined) queryParams.append('isElimination', String(params.isElimination));
    
    const queryString = queryParams.toString();
    const endpoint = queryString ? `/matches?${queryString}` : '/matches';
    
    return authenticatedFetch<Match[]>(endpoint);
  },

  getById: async (id: string): Promise<Match> => {
    return authenticatedFetch<Match>(`/matches/${id}`);
  },

  // Admin only
  updateResult: async (id: string, data: UpdateMatchResultRequest): Promise<Match> => {
    return authenticatedFetch<Match>(`/admin/matches/${id}/result`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  setWalkover: async (id: string, data: WalkoverRequest): Promise<Match> => {
    return authenticatedFetch<Match>(`/admin/matches/${id}/walkover`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Admin only - Create match manually
  create: async (data: CreateMatchRequest): Promise<Match> => {
    return authenticatedFetch<Match>('/admin/matches', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// ==================== ADMIN ====================

export const adminApi = {
  // Create zones automatically
  createZones: async (tournamentId: string): Promise<CreateZonesResponse> => {
    return authenticatedFetch<CreateZonesResponse>(`/admin/tournaments/${tournamentId}/create-zones`, {
      method: 'POST',
    });
  },

  // Create elimination phase
  createEliminationPhase: async (tournamentId: string): Promise<EliminationPhaseResponse> => {
    return authenticatedFetch<EliminationPhaseResponse>(`/admin/tournaments/${tournamentId}/elimination-phase`, {
      method: 'POST',
    });
  },

  // Recalculate standings
  recalculateTournament: async (tournamentId: string): Promise<void> => {
    return authenticatedFetch<void>(`/admin/tournaments/${tournamentId}/recalculate`, {
      method: 'POST',
    });
  },

  // Update standing manually
  updateStanding: async (
    tournamentId: string,
    groupId: string,
    pairId: string,
    data: UpdateStandingRequest
  ): Promise<Standing> => {
    return authenticatedFetch<Standing>(`/admin/tournaments/${tournamentId}/groups/${groupId}/standings/${pairId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Force BYE
  forceBye: async (tournamentId: string, data: ForceByeRequest): Promise<Bye> => {
    return authenticatedFetch<Bye>(`/admin/tournaments/${tournamentId}/force-bye`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// ==================== ANNOUNCEMENTS ====================

export const announcementsApi = {
  create: async (data: CreateAnnouncementRequest): Promise<Announcement> => {
    return authenticatedFetch<Announcement>('/announcements', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getAll: async (): Promise<Announcement[]> => {
    return authenticatedFetch<Announcement[]>('/announcements');
  },

  getByTournament: async (tournamentId: string): Promise<Announcement[]> => {
    return authenticatedFetch<Announcement[]>(`/announcements/tournament/${tournamentId}`);
  },
};

// ==================== CATEGORIES ====================

export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    return authenticatedFetch<Category[]>('/categories');
  },

  getById: async (id: string): Promise<Category> => {
    return authenticatedFetch<Category>(`/categories/${id}`);
  },

  // Admin only
  create: async (data: CreateCategoryRequest): Promise<Category> => {
    return authenticatedFetch<Category>('/admin/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  update: async (id: string, data: UpdateCategoryRequest): Promise<Category> => {
    return authenticatedFetch<Category>(`/admin/categories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  delete: async (id: string): Promise<void> => {
    return authenticatedFetch<void>(`/admin/categories/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== VENUES ====================

export const venuesApi = {
  getAll: async (): Promise<Venue[]> => {
    return authenticatedFetch<Venue[]>('/venues');
  },

  getById: async (id: string): Promise<Venue> => {
    return authenticatedFetch<Venue>(`/venues/${id}`);
  },

  // Admin only
  create: async (data: CreateVenueRequest): Promise<Venue> => {
    return authenticatedFetch<Venue>('/admin/venues', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  update: async (id: string, data: UpdateVenueRequest): Promise<Venue> => {
    return authenticatedFetch<Venue>(`/admin/venues/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  delete: async (id: string): Promise<void> => {
    return authenticatedFetch<void>(`/admin/venues/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== REGULATIONS ====================

export const regulationsApi = {
  getAll: async (): Promise<Regulation[]> => {
    return authenticatedFetch<Regulation[]>('/regulations');
  },

  getById: async (id: string): Promise<Regulation> => {
    return authenticatedFetch<Regulation>(`/regulations/${id}`);
  },

  // Admin only
  create: async (data: CreateRegulationRequest): Promise<Regulation> => {
    return authenticatedFetch<Regulation>('/admin/regulations', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  update: async (id: string, data: UpdateRegulationRequest): Promise<Regulation> => {
    return authenticatedFetch<Regulation>(`/admin/regulations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  delete: async (id: string): Promise<void> => {
    return authenticatedFetch<void>(`/admin/regulations/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== SANCTIONS ====================

export const sanctionsApi = {
  getAll: async (): Promise<Sanction[]> => {
    return authenticatedFetch<Sanction[]>('/sanctions');
  },

  getById: async (id: string): Promise<Sanction> => {
    return authenticatedFetch<Sanction>(`/sanctions/${id}`);
  },

  getByUser: async (userId: string): Promise<Sanction[]> => {
    return authenticatedFetch<Sanction[]>(`/sanctions/user/${userId}`);
  },

  // Admin only
  create: async (data: CreateSanctionRequest): Promise<Sanction> => {
    return authenticatedFetch<Sanction>('/admin/sanctions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  update: async (id: string, data: UpdateSanctionRequest): Promise<Sanction> => {
    return authenticatedFetch<Sanction>(`/admin/sanctions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  delete: async (id: string): Promise<void> => {
    return authenticatedFetch<void>(`/admin/sanctions/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== RECATEGORIZATIONS ====================

export const recategorizationsApi = {
  getAll: async (): Promise<Recategorization[]> => {
    return authenticatedFetch<Recategorization[]>('/recategorizations');
  },

  getById: async (id: string): Promise<Recategorization> => {
    return authenticatedFetch<Recategorization>(`/recategorizations/${id}`);
  },

  getByUser: async (userId: string): Promise<Recategorization[]> => {
    return authenticatedFetch<Recategorization[]>(`/recategorizations/user/${userId}`);
  },

  // Admin only
  create: async (data: CreateRecategorizationRequest): Promise<Recategorization> => {
    return authenticatedFetch<Recategorization>('/admin/recategorizations', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  update: async (id: string, data: UpdateRecategorizationRequest): Promise<Recategorization> => {
    return authenticatedFetch<Recategorization>(`/admin/recategorizations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  delete: async (id: string): Promise<void> => {
    return authenticatedFetch<void>(`/admin/recategorizations/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== CONFIGURATIONS ====================

export const configurationsApi = {
  getAll: async (): Promise<Configuration[]> => {
    return authenticatedFetch<Configuration[]>('/configurations');
  },

  getByKey: async (key: string): Promise<Configuration> => {
    return authenticatedFetch<Configuration>(`/configurations/${key}`);
  },

  // Admin only
  create: async (data: CreateConfigurationRequest): Promise<Configuration> => {
    return authenticatedFetch<Configuration>('/admin/configurations', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  update: async (key: string, data: UpdateConfigurationRequest): Promise<Configuration> => {
    return authenticatedFetch<Configuration>(`/admin/configurations/${key}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Admin only
  delete: async (key: string): Promise<void> => {
    return authenticatedFetch<void>(`/admin/configurations/${key}`, {
      method: 'DELETE',
    });
  },
};

// Export all APIs
export const api = {
  auth: authApi,
  users: usersApi,
  players: playersApi,
  pairs: pairsApi,
  tournaments: tournamentsApi,
  matches: matchesApi,
  admin: adminApi,
  announcements: announcementsApi,
  categories: categoriesApi,
  venues: venuesApi,
  regulations: regulationsApi,
  sanctions: sanctionsApi,
  recategorizations: recategorizationsApi,
  configurations: configurationsApi,
};


