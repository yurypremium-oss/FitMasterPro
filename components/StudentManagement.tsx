
import React, { useState } from 'react';
import { StudentProfile, Exercise, MuscleGroup } from '../types';
import { ALL_EXERCISES, INITIAL_WEEKLY_SCHEDULE } from '../data/mockData';

interface StudentManagementProps {
  students: StudentProfile[];
  onUpdateStudents: (students: StudentProfile[]) => void;
}

export const StudentManagement: React.FC<StudentManagementProps> = ({ students, onUpdateStudents }) => {
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudent, setNewStudent] = useState<Partial<StudentProfile>>({
    name: '',
    level: 'Beginner',
    goal: '',
    username: '',
    password: '',
    phone: '',
  });

  const [exerciseInputs, setExerciseInputs] = useState<{ [key: number]: string }>({});

  const editingStudent = students.find(s => s.id === editingStudentId);

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.username || !newStudent.password) {
      alert('Por favor, preencha todos os campos obrigatórios, incluindo login e senha.');
      return;
    }
    const student: StudentProfile = {
      id: `std_${Date.now()}`,
      name: newStudent.name!,
      username: newStudent.username!.toLowerCase(),
      password: newStudent.password!,
      phone: newStudent.phone || '',
      level: (newStudent.level as any) || 'Beginner',
      goal: newStudent.goal || 'Fitness Geral',
      weeklySchedule: JSON.parse(JSON.stringify(INITIAL_WEEKLY_SCHEDULE)),
    };
    onUpdateStudents([...students, student]);
    setShowAddForm(false);
    setNewStudent({ name: '', level: 'Beginner', goal: '', username: '', password: '', phone: '' });
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Tem certeza que deseja remover este aluno?')) {
      onUpdateStudents(students.filter(s => s.id !== id));
    }
  };

  const handleAddExerciseToDay = (dayIndex: number) => {
    const exerciseName = exerciseInputs[dayIndex];
    if (!exerciseName || !exerciseName.trim() || !editingStudent) return;

    const existingExercise = ALL_EXERCISES.find(
      ex => ex.name.toLowerCase() === exerciseName.trim().toLowerCase()
    );

    let exerciseToAdd: Exercise;
    if (existingExercise) {
      exerciseToAdd = { ...existingExercise };
    } else {
      exerciseToAdd = {
        id: `custom_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        name: exerciseName.trim(),
        muscleGroup: MuscleGroup.FULL_BODY,
        sets: 3,
        reps: '12',
        rest: '60s',
        videoUrl: '',
        thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80',
        description: 'Exercício personalizado adicionado pelo professor.'
      };
    }

    const updatedSchedule = [...editingStudent.weeklySchedule];
    const day = updatedSchedule[dayIndex];
    
    if (!day.exercises.some(ex => ex.name.toLowerCase() === exerciseName.trim().toLowerCase())) {
      day.exercises = [...day.exercises, exerciseToAdd];
    }

    const updatedStudents = students.map(s => 
      s.id === editingStudent.id ? { ...s, weeklySchedule: updatedSchedule } : s
    );
    
    onUpdateStudents(updatedStudents);
    setExerciseInputs(prev => ({ ...prev, [dayIndex]: '' }));
  };

  const updateStudentWorkoutFocus = (dayIndex: number, newFocus: string) => {
    if (!editingStudent) return;
    const updatedSchedule = [...editingStudent.weeklySchedule];
    updatedSchedule[dayIndex].focus = newFocus;

    const updatedStudents = students.map(s => 
      s.id === editingStudent.id ? { ...s, weeklySchedule: updatedSchedule } : s
    );
    onUpdateStudents(updatedStudents);
  };

  const removeExerciseFromDay = (dayIndex: number, exerciseId: string) => {
    if (!editingStudent) return;
    const updatedSchedule = [...editingStudent.weeklySchedule];
    updatedSchedule[dayIndex].exercises = updatedSchedule[dayIndex].exercises.filter(ex => ex.id !== exerciseId);

    const updatedStudents = students.map(s => 
      s.id === editingStudent.id ? { ...s, weeklySchedule: updatedSchedule } : s
    );
    onUpdateStudents(updatedStudents);
  };

  if (editingStudent) {
    return (
      <div className="space-y-6 animate-in fade-in duration-300">
        <div className="flex items-center gap-4">
          <button onClick={() => setEditingStudentId(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
          </button>
          <div>
            <h2 className="text-3xl font-extrabold text-slate-800">Editando Ficha: {editingStudent.name}</h2>
            <p className="text-slate-500">Credenciais: <span className="font-bold text-indigo-600">{editingStudent.username}</span> / <span className="font-bold text-indigo-600">{editingStudent.password}</span></p>
          </div>
        </div>

        <datalist id="exercises-list">
          {ALL_EXERCISES.map(ex => (
            <option key={ex.id} value={ex.name} />
          ))}
        </datalist>

        <div className="grid grid-cols-1 gap-6">
          {editingStudent.weeklySchedule.map((day, dIdx) => (
            <div key={dIdx} className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-center gap-4 flex-1">
                  <span className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-black shadow-lg shadow-indigo-600/20">{day.day.substring(0, 1)}</span>
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Foco do Dia (Ex: Peito e Bíceps)</label>
                    <input 
                      type="text" 
                      value={day.focus} 
                      onChange={(e) => updateStudentWorkoutFocus(dIdx, e.target.value)}
                      placeholder="Ex: Treino A - Superior"
                      className="text-xl font-bold text-slate-800 bg-transparent border-b border-slate-100 focus:border-indigo-400 outline-none w-full transition-colors"
                    />
                  </div>
                </div>
                
                <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                  <input 
                    type="text"
                    list="exercises-list"
                    placeholder="Nome do exercício..."
                    value={exerciseInputs[dIdx] || ''}
                    onChange={(e) => setExerciseInputs(prev => ({ ...prev, [dIdx]: e.target.value }))}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddExerciseToDay(dIdx)}
                    className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none flex-1 lg:w-64"
                  />
                  <button 
                    onClick={() => handleAddExerciseToDay(dIdx)}
                    disabled={!exerciseInputs[dIdx]?.trim()}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Add
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {day.exercises.length === 0 ? (
                  <p className="col-span-full text-center py-4 text-slate-400 text-sm italic">Nenhum exercício adicionado.</p>
                ) : (
                  day.exercises.map(ex => (
                    <div key={ex.id} className="bg-slate-50 p-3 rounded-2xl flex items-center justify-between border border-slate-100 hover:border-indigo-200 transition-colors group">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <img src={ex.thumbnail} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                        <div className="overflow-hidden">
                          <p className="font-bold text-slate-800 text-sm truncate">{ex.name}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">{ex.muscleGroup}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeExerciseFromDay(dIdx, ex.id)}
                        className="text-slate-300 hover:text-red-500 transition-colors p-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Gestão de Alunos</h2>
          <p className="text-slate-500 mt-1">Cadastre e gerencie as fichas de treino e acessos dos seus alunos.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Novo Aluno
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white p-8 rounded-[40px] border-2 border-indigo-100 shadow-2xl space-y-6 animate-in slide-in-from-top-4 duration-300">
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">Cadastro de Novo Aluno</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Nome Completo</label>
              <input 
                type="text" 
                placeholder="Ex: Maria Souza"
                value={newStudent.name}
                onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Telefone (DDD + Numero)</label>
              <input 
                type="tel" 
                placeholder="Ex: 11988887777"
                value={newStudent.phone}
                onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Nível</label>
              <select 
                value={newStudent.level}
                onChange={(e) => setNewStudent({...newStudent, level: e.target.value as any})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Beginner">Iniciante</option>
                <option value="Intermediate">Intermediário</option>
                <option value="Advanced">Avançado</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Objetivo Principal</label>
              <input 
                type="text" 
                placeholder="Ex: Emagrecimento"
                value={newStudent.goal}
                onChange={(e) => setNewStudent({...newStudent, goal: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-indigo-400 uppercase ml-1">Usuário / Login</label>
              <input 
                type="text" 
                placeholder="Ex: maria.souza"
                value={newStudent.username}
                onChange={(e) => setNewStudent({...newStudent, username: e.target.value})}
                className="w-full bg-white border border-indigo-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-indigo-900"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-indigo-400 uppercase ml-1">Senha de Acesso</label>
              <input 
                type="text" 
                placeholder="Crie uma senha"
                value={newStudent.password}
                onChange={(e) => setNewStudent({...newStudent, password: e.target.value})}
                className="w-full bg-white border border-indigo-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-indigo-900"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowAddForm(false)} className="px-6 py-2 text-slate-500 font-bold hover:bg-slate-100 rounded-xl transition-colors">Cancelar</button>
            <button onClick={handleAddStudent} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all">Salvar Aluno</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map(student => (
          <div key={student.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center font-black text-xl">
                  {student.name.substring(0, 1)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg leading-tight">{student.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">{student.level}</span>
                    {student.phone && (
                      <a 
                        href={`https://wa.me/55${student.phone.replace(/\D/g, '')}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 transition-colors"
                        title="Enviar WhatsApp"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-4 h-4">
                          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.6-30.6-38.1-3.2-5.5-.3-8.5 2.4-11.2 2.5-2.5 5.5-6.5 8.3-9.8 2.8-3.2 3.7-5.5 5.5-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.7 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => handleDeleteStudent(student.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all p-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
              </button>
            </div>
            
            <div className="bg-slate-50 rounded-2xl p-4 mb-6">
              <div className="flex justify-between items-center text-xs mb-2">
                <span className="text-slate-400 font-bold uppercase">Objetivo</span>
                <span className="font-bold text-slate-800">{student.goal}</span>
              </div>
              <div className="flex justify-between items-center text-xs mb-2">
                <span className="text-slate-400 font-bold uppercase">Acesso</span>
                <span className="font-bold text-indigo-600">{student.username} / {student.password}</span>
              </div>
              {student.phone && (
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold uppercase">Telefone</span>
                  <span className="font-bold text-slate-800">{student.phone}</span>
                </div>
              )}
            </div>

            <button 
              onClick={() => setEditingStudentId(student.id)}
              className="w-full mt-auto bg-slate-900 text-white py-3 rounded-2xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
              </svg>
              Editar Ficha
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
