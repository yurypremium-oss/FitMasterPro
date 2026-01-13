
import React, { useState } from 'react';
import { Exercise } from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise }) => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all hover:shadow-md">
      <div className="relative aspect-video bg-slate-100">
        {!showVideo ? (
          <>
            <img 
              src={exercise.thumbnail} 
              alt={exercise.name} 
              className="w-full h-full object-cover"
            />
            <button 
              onClick={() => setShowVideo(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors group"
            >
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8 ml-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347c-.75.412-1.667-.13-1.667-.986V5.653Z" />
                </svg>
              </div>
            </button>
          </>
        ) : (
          <iframe 
            src={exercise.videoUrl} 
            title={exercise.name}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1 block">
              {exercise.muscleGroup}
            </span>
            <h3 className="text-xl font-bold text-slate-800">{exercise.name}</h3>
          </div>
          <div className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">
            {exercise.rest} Descanso
          </div>
        </div>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {exercise.description}
        </p>
        
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
          <div className="bg-slate-50 p-3 rounded-xl text-center">
            <span className="text-xs text-slate-500 block uppercase font-medium">Séries</span>
            <span className="text-lg font-bold text-slate-800">{exercise.sets}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl text-center">
            <span className="text-xs text-slate-500 block uppercase font-medium">Repetições</span>
            <span className="text-lg font-bold text-slate-800">{exercise.reps}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
