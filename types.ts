export enum Discipline {
  SWIMMING = 'Natación',
  WATERPOLO = 'Waterpolo',
  SYNCHRO = 'Sincronizada',
  OPEN_WATER = 'Travesías',
  MASTERS = 'Masters'
}

export enum RefereeRank {
  AUXILIARY = 'Auxiliar',
  JUDGE_C = 'Juez C',
  JUDGE_B = 'Juez B',
  JUDGE_A = 'Juez A',
  REFEREE = 'Árbitro Principal'
}

export interface Referee {
  id: string;
  name: string;
  email: string;
  disciplines: Discipline[];
  rank: RefereeRank;
  penaltyScore: number; // 0 is perfect, higher means more penalties
  pendingPayments: number; // Amount in Euros
  status: 'Active' | 'Suspended' | 'OnLeave';
}

export interface Event {
  id: string;
  title: string;
  discipline: Discipline;
  date: string; // ISO Date
  location: string;
  category: string;
  requiredReferees: number;
  assignedReferees: string[]; // IDs of assigned referees
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface AssignmentResult {
  eventId: string;
  eventTitle: string;
  assignedReferees: {
    id: string;
    name: string;
    reason: string;
  }[];
  notes: string;
}

export enum ViewState {
  DASHBOARD = 'dashboard',
  CALENDAR = 'calendar',
  REFEREES = 'referees',
  ASSIGNMENTS = 'assignments'
}