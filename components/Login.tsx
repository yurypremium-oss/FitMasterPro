
import React, { useState } from 'react';
import { StudentProfile, AuthUser } from '../types';

interface LoginProps {
  students: StudentProfile[];
  onLogin: (user: AuthUser) => void;
}

export const Login: React.FC<LoginProps> = ({ students, onLogin }) => {
  const [role, setRole] = useState<'professor' | 'student'>('student');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (role === 'professor') {
      // Default professor credentials for the demo
      if (username === 'admin' && password === 'admin') {
        onLogin({ id: 'prof_1', role: 'professor', name: 'Professor Pro' });
      } else {
        setError('Credenciais de professor inválidas. Tente admin/admin.');
      }
    } else {
      const student = students.find(s => s.username === username && s.password === password);
      if (student) {
        onLogin({ id: student.id, role: 'student', name: student.name, studentId: student.id });
      } else {
        setError('Login ou senha de aluno incorretos.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden">
        <div className="bg-indigo-600 p-10 text-center text-white relative">
          <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl backdrop-blur-md">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
            </svg>
          </div>
          <h1 className="text-3xl font-black tracking-tighter">FITMASTER PRO</h1>
          <p className="text-indigo-200 font-medium text-sm mt-1">Sua plataforma de alta performance</p>
        </div>

        <div className="p-10 space-y-6">
          <div className="flex bg-slate-100 p-1 rounded-2xl">
            <button 
              onClick={() => setRole('student')}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${role === 'student' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500'}`}
            >
              Aluno
            </button>
            <button 
              onClick={() => setRole('professor')}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${role === 'professor' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500'}`}
            >
              Professor
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 block mb-1">Usuário / Login</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={role === 'professor' ? "admin" : "Seu login"}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
              />
            </div>
            <div>
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 block mb-1">Senha</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
              />
            </div>

            {error && <p className="text-red-500 text-xs font-bold text-center animate-bounce">{error}</p>}

            <button 
              type="submit"
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black shadow-xl shadow-indigo-600/30 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 transition-all mt-4"
            >
              ENTRAR NO APP
            </button>
          </form>

          <div className="pt-4 border-t border-slate-50 text-center">
            <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">
              {role === 'professor' ? "Acesso administrativo restrito" : "Solicite seu login ao seu Personal"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
