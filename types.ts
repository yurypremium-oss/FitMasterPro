
export enum MuscleGroup {
  CHEST = 'Peito',
  BACK = 'Costas',
  LEGS = 'Pernas',
  SHOULDERS = 'Ombros',
  ARMS = 'Braços',
  CORE = 'Core',
  FULL_BODY = 'Full Body'
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: string;
  rest: string;
  videoUrl: string;
  thumbnail: string;
  description: string;
}

export interface DayWorkout {
  day: string;
  exercises: Exercise[];
  focus: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  username: string;
  password: string;
  phone?: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  goal: string;
  weeklySchedule: DayWorkout[];
}

export interface AuthUser {
  id: string;
  role: 'professor' | 'student';
  name: string;
  studentId?: string;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}
