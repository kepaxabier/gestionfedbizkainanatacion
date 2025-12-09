import { Discipline, Event, Referee, RefereeRank } from './types';

export const MOCK_REFEREES: Referee[] = [
  {
    id: 'r1',
    name: 'Jon Garcia',
    email: 'jon.garcia@fbn.eus',
    disciplines: [Discipline.SWIMMING, Discipline.OPEN_WATER],
    rank: RefereeRank.REFEREE,
    penaltyScore: 0,
    pendingPayments: 150.00,
    status: 'Active'
  },
  {
    id: 'r2',
    name: 'Amaia Etxebarria',
    email: 'amaia.e@fbn.eus',
    disciplines: [Discipline.WATERPOLO],
    rank: RefereeRank.JUDGE_A,
    penaltyScore: 2, // Minor penalty
    pendingPayments: 45.50,
    status: 'Active'
  },
  {
    id: 'r3',
    name: 'Mikel Agirre',
    email: 'mikel.a@fbn.eus',
    disciplines: [Discipline.SWIMMING, Discipline.MASTERS],
    rank: RefereeRank.JUDGE_B,
    penaltyScore: 5, // High penalty (maybe missed a match)
    pendingPayments: 0,
    status: 'Active'
  },
  {
    id: 'r4',
    name: 'Leire Bilbo',
    email: 'leire.b@fbn.eus',
    disciplines: [Discipline.SYNCHRO],
    rank: RefereeRank.JUDGE_C,
    penaltyScore: 0,
    pendingPayments: 80.00,
    status: 'Active'
  },
  {
    id: 'r5',
    name: 'Iker Zabaleta',
    email: 'iker.z@fbn.eus',
    disciplines: [Discipline.WATERPOLO, Discipline.SWIMMING],
    rank: RefereeRank.AUXILIARY,
    penaltyScore: 0,
    pendingPayments: 20.00,
    status: 'Active'
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Campeonato de Bizkaia Absoluto',
    discipline: Discipline.SWIMMING,
    date: '2024-06-15',
    location: 'Polideportivo Santurtzi',
    category: 'Absoluta',
    requiredReferees: 5,
    assignedReferees: [],
    status: 'Scheduled'
  },
  {
    id: 'e2',
    title: 'Liga Waterpolo - Askartza vs Leioa',
    discipline: Discipline.WATERPOLO,
    date: '2024-06-16',
    location: 'Askartza Claret',
    category: 'Senior Masculino',
    requiredReferees: 2,
    assignedReferees: [],
    status: 'Scheduled'
  },
  {
    id: 'e3',
    title: 'Trofeo Sincro Gernika',
    discipline: Discipline.SYNCHRO,
    date: '2024-06-20',
    location: 'Polideportivo Santanape',
    category: 'Infantil',
    requiredReferees: 4,
    assignedReferees: [],
    status: 'Scheduled'
  },
  {
    id: 'e4',
    title: 'Travesía Bilbao-Getxo',
    discipline: Discipline.OPEN_WATER,
    date: '2024-07-01',
    location: 'Ría de Bilbao',
    category: 'Open',
    requiredReferees: 3,
    assignedReferees: [],
    status: 'Scheduled'
  }
];