
import { MuscleGroup, Exercise, DayWorkout, StudentProfile } from '../types';

export const ALL_EXERCISES: Exercise[] = [
  {
    id: '1',
    name: 'Supino Reto',
    muscleGroup: MuscleGroup.CHEST,
    sets: 4,
    reps: '10-12',
    rest: '60s',
    videoUrl: 'https://www.youtube.com/embed/sqOw2Y6u9as',
    thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80',
    description: 'Deite-se no banco, mantenha os pés firmes no chão e empurre a barra verticalmente.'
  },
  {
    id: '2',
    name: 'Agachamento Livre',
    muscleGroup: MuscleGroup.LEGS,
    sets: 4,
    reps: '8-10',
    rest: '90s',
    videoUrl: 'https://www.youtube.com/embed/SW_C1A-rejs',
    thumbnail: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80',
    description: 'Mantenha a coluna ereta, desça o quadril abaixo da linha dos joelhos.'
  },
  {
    id: '3',
    name: 'Puxada Aberta',
    muscleGroup: MuscleGroup.BACK,
    sets: 3,
    reps: '12-15',
    rest: '60s',
    videoUrl: 'https://www.youtube.com/embed/lueEJGjTuPQ',
    thumbnail: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&q=80',
    description: 'Puxe a barra em direção ao peito, focando na contração das escápulas.'
  },
  {
    id: '4',
    name: 'Desenvolvimento com Halteres',
    muscleGroup: MuscleGroup.SHOULDERS,
    sets: 3,
    reps: '10-12',
    rest: '60s',
    videoUrl: 'https://www.youtube.com/embed/hzXIK6z8u-o',
    thumbnail: 'https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=400&q=80',
    description: 'Empurre os halteres para cima até estender quase totalmente os braços.'
  },
  {
    id: '5',
    name: 'Rosca Direta',
    muscleGroup: MuscleGroup.ARMS,
    sets: 3,
    reps: '12',
    rest: '45s',
    videoUrl: 'https://www.youtube.com/embed/ykJmrZ5v0Oo',
    thumbnail: 'https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?w=400&q=80',
    description: 'Mantenha os cotovelos fixos ao lado do corpo e flexione os braços.'
  },
  {
    id: '6',
    name: 'Prancha Abdominal',
    muscleGroup: MuscleGroup.CORE,
    sets: 3,
    reps: '45-60s',
    rest: '45s',
    videoUrl: 'https://www.youtube.com/embed/TvxNkmjdhMM',
    thumbnail: 'https://images.unsplash.com/photo-1566241134883-13eb2393a3cc?w=400&q=80',
    description: 'Mantenha o corpo alinhado e o abdômen contraído.'
  }
];

export const INITIAL_WEEKLY_SCHEDULE: DayWorkout[] = [
  { day: 'Segunda', focus: 'Descanso', exercises: [] },
  { day: 'Terça', focus: 'Descanso', exercises: [] },
  { day: 'Quarta', focus: 'Descanso', exercises: [] },
  { day: 'Quinta', focus: 'Descanso', exercises: [] },
  { day: 'Sexta', focus: 'Descanso', exercises: [] },
  { day: 'Sábado', focus: 'Descanso', exercises: [] },
  { day: 'Domingo', focus: 'Descanso', exercises: [] },
];

export const MOCK_STUDENTS: StudentProfile[] = [
  {
    id: 'std_1',
    name: 'João Silva',
    username: 'joao',
    password: '123',
    phone: '11999999999',
    level: 'Intermediate',
    goal: 'Hipertrofia',
    weeklySchedule: [
      { day: 'Segunda', focus: 'Peito e Tríceps', exercises: [ALL_EXERCISES[0], ALL_EXERCISES[4]] },
      { day: 'Terça', focus: 'Costas e Bíceps', exercises: [ALL_EXERCISES[2], ALL_EXERCISES[5]] },
      { day: 'Quarta', focus: 'Pernas', exercises: [ALL_EXERCISES[1]] },
      { day: 'Quinta', focus: 'Ombros e Core', exercises: [ALL_EXERCISES[3], ALL_EXERCISES[5]] },
      { day: 'Sexta', focus: 'Full Body Fix', exercises: [ALL_EXERCISES[0], ALL_EXERCISES[1], ALL_EXERCISES[2]] },
      { day: 'Sábado', focus: 'Descanso Ativo', exercises: [] },
      { day: 'Domingo', focus: 'Descanso', exercises: [] },
    ]
  }
];
