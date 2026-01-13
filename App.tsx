
import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_STUDENTS, ALL_EXERCISES } from './data/mockData';
import { ExerciseCard } from './components/ExerciseCard';
import { AIAssistant } from './components/AIAssistant';
import { StudentManagement } from './components/StudentManagement';
import { Login } from './components/Login';
import { MuscleGroup, StudentProfile, AuthUser } from './types';

const STORAGE_KEY = 'fitmaster_pro_db';
const AUTH_KEY = 'fitmaster_auth';
const TRAINER_PHONE = '11999999999'; // Example trainer phone number

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('daily'); 
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    const savedAuth = localStorage.getItem(AUTH_KEY);
    return savedAuth ? JSON.parse(savedAuth) : null;
  });

  const [students, setStudents] = useState<StudentProfile[]>(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    return savedData ? JSON.parse(savedData) : MOCK_STUDENTS;
  });

  const [activeStudentId, setActiveStudentId] = useState<string>(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    const initialStudents = savedData ? JSON.parse(savedData) : MOCK_STUDENTS;
    return initialStudents[0]?.id || '';
  });

  const [selectedDay, setSelectedDay] = useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1); 
  const [filterMuscle, setFilterMuscle] = useState<MuscleGroup | 'All'>('All');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [currentUser]);

  // If student is logged in, restrict the view to their own ID
  useEffect(() => {
    if (currentUser?.role === 'student' && currentUser.studentId) {
      setActiveStudentId(currentUser.studentId);
    }
  }, [currentUser]);

  const activeStudent = useMemo(() => 
    students.find(s => s.id === (currentUser?.role === 'student' ? currentUser.studentId : activeStudentId)) || null, 
  [students, activeStudentId, currentUser]);

  const currentWorkout = activeStudent?.weeklySchedule[selectedDay] || { focus: 'Sem treino', exercises: [], day: '' };

  const filteredExercises = useMemo(() => {
    if (filterMuscle === 'All') return ALL_EXERCISES;
    return ALL_EXERCISES.filter(ex => ex.muscleGroup === filterMuscle);
  }, [filterMuscle]);

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('daily');
  };

  const handleResetData = () => {
    if (confirm('Atenção: Isso apagará TODOS os alunos e treinos personalizados. Deseja continuar?')) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  const weekDays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

  if (!currentUser) {
    return <Login students={students} onLogin={(user) => setCurrentUser(user)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row pb-24 md:pb-0">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-indigo-950 text-white sticky top-0 h-screen p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter leading-none">FITMASTER</h1>
            <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Personal Pro</span>
          </div>
        </div>

        {currentUser.role === 'professor' && (
          <div className="mb-8">
            <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-2 px-2">Visualizar como:</label>
            <div className="relative">
              <select 
                value={activeStudentId}
                onChange={(e) => setActiveStudentId(e.target.value)}
                className="w-full bg-indigo-900/50 border border-indigo-800 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
                {students.length === 0 && <option value="">Nenhum aluno</option>}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-indigo-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </div>
          </div>
        )}

        <nav className="space-y-1.5 flex-1">
          <button 
            disabled={!activeStudent}
            onClick={() => setActiveTab('daily')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all disabled:opacity-50 ${activeTab === 'daily' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-indigo-300 hover:bg-white/5'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 15.75ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
            </svg>
            <span className="font-bold">{currentUser.role === 'student' ? 'Meu Treino' : 'Treino Aluno'}</span>
          </button>
          <button 
            disabled={!activeStudent}
            onClick={() => setActiveTab('weekly')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all disabled:opacity-50 ${activeTab === 'weekly' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-indigo-300 hover:bg-white/5'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
            </svg>
            <span className="font-bold">{currentUser.role === 'student' ? 'Minha Ficha' : 'Ficha Semanal'}</span>
          </button>
          <button 
            onClick={() => setActiveTab('browse')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${activeTab === 'browse' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-indigo-300 hover:bg-white/5'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <span className="font-bold">Biblioteca</span>
          </button>
          
          {currentUser.role === 'professor' && (
            <div className="pt-4 pb-2">
              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block px-2 mb-2">Administração</label>
              <button 
                onClick={() => setActiveTab('admin')}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${activeTab === 'admin' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-indigo-300 hover:bg-white/5'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
                <span className="font-bold">Gerir Alunos</span>
              </button>
            </div>
          )}

          <div className="pt-4 pb-2">
            <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block px-2 mb-2">Ajuda & Contato</label>
            <a 
              href={`https://wa.me/55${TRAINER_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all text-green-400 hover:bg-white/5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-5 h-5">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.6-30.6-38.1-3.2-5.5-.3-8.5 2.4-11.2 2.5-2.5 5.5-6.5 8.3-9.8 2.8-3.2 3.7-5.5 5.5-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.7 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
              <span className="font-bold">Falar no WhatsApp</span>
            </a>
          </div>
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-3 bg-indigo-900/40 p-3 rounded-2xl border border-white/5 overflow-hidden">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-bold shadow-md shrink-0">
              {currentUser.name.substring(0, 2).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-sm truncate">{currentUser.name}</p>
              <p className="text-indigo-400 text-[10px] uppercase font-bold tracking-tighter">{currentUser.role}</p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-indigo-400 hover:bg-red-500/10 hover:text-red-400 transition-all text-xs font-bold"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
            Sair da Conta
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-10">
        
        {/* Header - Mobile */}
        <header className="md:hidden flex justify-between items-center mb-8 px-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
              </svg>
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tighter">FITMASTER</h1>
          </div>
          <div className="flex items-center gap-2">
             <a href={`https://wa.me/55${TRAINER_PHONE}`} className="text-green-600 p-2 bg-white rounded-xl shadow-sm border border-slate-100">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-5 h-5">
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.6-30.6-38.1-3.2-5.5-.3-8.5 2.4-11.2 2.5-2.5 5.5-6.5 8.3-9.8 2.8-3.2 3.7-5.5 5.5-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.7 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                </svg>
             </a>
            {currentUser.role === 'professor' ? (
              <select 
                value={activeStudentId}
                onChange={(e) => setActiveStudentId(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold shadow-sm outline-none"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name.split(' ')[0]}</option>
                ))}
                {students.length === 0 && <option value="">Sem alunos</option>}
              </select>
            ) : (
              <button onClick={handleLogout} className="text-slate-400 p-2 bg-white rounded-xl shadow-sm border border-slate-100">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                </svg>
              </button>
            )}
          </div>
        </header>

        {/* Tab Content: ADMIN */}
        {activeTab === 'admin' && currentUser.role === 'professor' && (
          <StudentManagement 
            students={students} 
            onUpdateStudents={(newStudents) => setStudents(newStudents)} 
          />
        )}

        {/* Tab Content: DAILY WORKOUT */}
        {activeTab === 'daily' && activeStudent && (
          <section className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-1 block">
                  {currentUser.role === 'student' ? 'Seu Plano do Dia' : `Treino de ${activeStudent.name}`}
                </span>
                <h2 className="text-5xl font-black text-slate-800 tracking-tighter leading-tight">{currentWorkout.focus}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{activeStudent.level}</span>
                  <p className="text-slate-400 text-sm font-medium">{currentWorkout.day}, {new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}</p>
                </div>
              </div>
              <div className="flex bg-white p-1.5 rounded-[20px] shadow-sm border border-slate-200 overflow-x-auto no-scrollbar">
                {weekDays.map((day, idx) => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(idx)}
                    className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${selectedDay === idx ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-50'}`}
                  >
                    {day.substring(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            {currentWorkout.exercises.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentWorkout.exercises.map(exercise => (
                  <ExerciseCard key={exercise.id} exercise={exercise} />
                ))}
              </div>
            ) : (
              <div className="bg-white border-2 border-dashed border-slate-200 rounded-[40px] p-20 text-center flex flex-col items-center">
                <div className="bg-slate-50 w-24 h-24 rounded-3xl flex items-center justify-center mb-8 shadow-inner">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-slate-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.191 6.062h-6.382c-1.36 0-2.456.667-2.456 1.49V16.51c0 .823 1.096 1.49 2.456 1.49h6.382c1.36 0 2.456-.667 2.456-1.49V7.552c0-.823-1.096-1.49-2.456-1.49Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-3 tracking-tight">Recuperação Necessária</h3>
                <p className="text-slate-500 max-w-sm mx-auto font-medium">Dia de descanso programado. Aproveite para hidratar e recuperar as fibras musculares!</p>
              </div>
            )}
          </section>
        )}

        {/* Tab Content: EXPLORE / BROWSE */}
        {activeTab === 'browse' && (
          <section className="space-y-10 animate-in fade-in duration-500">
            <div>
              <h2 className="text-4xl font-black text-slate-800 tracking-tight">Biblioteca Técnica</h2>
              <p className="text-slate-500 mt-2 font-medium">Explore a biblioteca de exercícios do FITMASTER PRO.</p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar px-1">
              {['All', ...Object.values(MuscleGroup)].map((muscle) => (
                <button
                  key={muscle}
                  onClick={() => setFilterMuscle(muscle as any)}
                  className={`px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all border-2 ${
                    filterMuscle === muscle 
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-600/20' 
                      : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-200'
                  }`}
                >
                  {muscle}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredExercises.map(exercise => (
                <ExerciseCard key={exercise.id} exercise={exercise} />
              ))}
            </div>
          </section>
        )}

        {/* Tab Content: WEEKLY SCHEDULE */}
        {activeTab === 'weekly' && activeStudent && (
          <section className="space-y-10 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-4xl font-black text-slate-800 tracking-tight">{currentUser.role === 'student' ? 'Minha Ficha' : 'Ficha do Aluno'}</h2>
                <p className="text-slate-500 mt-2 font-medium">Visão geral da periodização para {activeStudent.goal}.</p>
              </div>
              <div className="bg-indigo-50 px-6 py-4 rounded-3xl border border-indigo-100 flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="text-indigo-800 font-bold text-sm tracking-tight">Plano Sincronizado</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {activeStudent.weeklySchedule.map((item, idx) => (
                <div 
                  key={idx} 
                  onClick={() => { setSelectedDay(idx); setActiveTab('daily'); }}
                  className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-indigo-300 hover:shadow-xl transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-slate-50 text-indigo-700 rounded-3xl flex flex-col items-center justify-center font-black leading-none group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-inner">
                      <span className="text-[10px] uppercase opacity-60 mb-1">{item.day.substring(0, 3)}</span>
                      <span className="text-2xl tracking-tighter">{(idx + 1).toString().padStart(2, '0')}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-slate-800 tracking-tight">{item.focus}</h4>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">{item.exercises.length} Exercícios</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex -space-x-4">
                      {item.exercises.slice(0, 4).map((ex, i) => (
                        <div key={i} className="w-12 h-12 rounded-2xl border-4 border-white overflow-hidden shadow-sm">
                          <img src={ex.thumbnail} className="w-full h-full object-cover" />
                        </div>
                      ))}
                      {item.exercises.length > 4 && (
                        <div className="w-12 h-12 rounded-2xl border-4 border-white bg-slate-100 flex items-center justify-center text-xs font-black text-slate-500 shadow-sm">
                          +{item.exercises.length - 4}
                        </div>
                      )}
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-indigo-500 group-hover:bg-indigo-50 transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 flex justify-around p-4 pb-8 z-40">
        <button 
          disabled={!activeStudent}
          onClick={() => setActiveTab('daily')}
          className={`flex flex-col items-center gap-1.5 transition-all disabled:opacity-30 ${activeTab === 'daily' ? 'text-indigo-600' : 'text-slate-300'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
            <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
          </svg>
          <span className="text-[10px] font-black uppercase tracking-widest">Treino</span>
        </button>
        <button 
          disabled={!activeStudent}
          onClick={() => setActiveTab('weekly')}
          className={`flex flex-col items-center gap-1.5 transition-all disabled:opacity-30 ${activeTab === 'weekly' ? 'text-indigo-600' : 'text-slate-300'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path d="M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
            <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3a.75.75 0 0 1 1.5 0v1.5h.75a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3v-12a3 3 0 0 1 3-3h.75V3a.75.75 0 0 1 .75-.75ZM3.75 7.5v12a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-12H3.75Z" clipRule="evenodd" />
          </svg>
          <span className="text-[10px] font-black uppercase tracking-widest">Ficha</span>
        </button>
        {currentUser.role === 'professor' ? (
          <button 
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'admin' ? 'text-indigo-600' : 'text-slate-300'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
            <span className="text-[10px] font-black uppercase tracking-widest">Gestão</span>
          </button>
        ) : (
          <button 
            onClick={() => setActiveTab('browse')}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'browse' ? 'text-indigo-600' : 'text-slate-300'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
            </svg>
            <span className="text-[10px] font-black uppercase tracking-widest">Biblioteca</span>
          </button>
        )}
      </nav>

      {/* AI Assistant FAB */}
      {activeStudent && <AIAssistant profile={activeStudent} />}
    </div>
  );
};

export default App;
