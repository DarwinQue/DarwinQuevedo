import React, { useState, useEffect } from 'react';
import { JUDGES, PROJECTS, MAX_SCORE_PER_JUDGE, INSTITUTE_NAME } from '../constants';
import { saveScore, getScores, initializeClient } from '../services/dataService';
import { Score } from '../types';
import { CheckCircle, Send, Wifi } from 'lucide-react';

interface JudgeViewProps {
  onBack: () => void;
  hostId: string | null;
}

export const JudgeView: React.FC<JudgeViewProps> = ({ onBack, hostId }) => {
  const [selectedJudgeId, setSelectedJudgeId] = useState<string>('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [score, setScore] = useState<number>(MAX_SCORE_PER_JUDGE / 2); 
  const [feedback, setFeedback] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [connected, setConnected] = useState(false);

  // Check if already voted
  const [existingVote, setExistingVote] = useState<Score | undefined>(undefined);

  useEffect(() => {
      if (hostId) {
          initializeClient(hostId).then(() => setConnected(true));
      }
  }, [hostId]);

  useEffect(() => {
    if (selectedJudgeId && selectedProjectId) {
      const scores = getScores();
      const found = scores.find(s => s.judgeId === selectedJudgeId && s.projectId === selectedProjectId);
      setExistingVote(found);
      if (found) {
        setScore(found.criteriaScore);
        setFeedback(found.feedback);
      } else {
        setScore(MAX_SCORE_PER_JUDGE / 2);
        setFeedback('');
      }
    }
  }, [selectedJudgeId, selectedProjectId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJudgeId || !selectedProjectId) return;

    saveScore({
      judgeId: selectedJudgeId,
      projectId: selectedProjectId,
      criteriaScore: Number(score),
      feedback,
      timestamp: Date.now()
    });

    setSubmitted(true);
    setTimeout(() => {
        setSubmitted(false);
        setSelectedProjectId(''); // Go back to project list
    }, 1500);
  };

  if (!selectedJudgeId) {
    return (
      <div className="min-h-screen bg-brand-dark p-6 flex flex-col justify-center">
        <div className="text-center mb-8">
            <h2 className="text-lg font-bold text-white mb-1">{INSTITUTE_NAME}</h2>
            <p className="text-2xl font-bold text-brand-teal mb-2">Panel de Jueces</p>
            <p className="text-sm text-slate-400">Seleccione su perfil para comenzar</p>
            {connected && <div className="mt-2 inline-flex items-center text-green-400 text-xs bg-green-900/20 px-2 py-1 rounded-full"><Wifi size={10} className="mr-1"/> Conectado a Pantalla</div>}
        </div>
        <div className="grid gap-4">
          {JUDGES.map(judge => (
            <button
              key={judge.id}
              onClick={() => setSelectedJudgeId(judge.id)}
              className="bg-white/5 hover:bg-white/10 text-white p-4 rounded-xl border border-white/10 transition-all flex items-center space-x-3 shadow-lg group"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-red to-brand-base flex items-center justify-center font-bold group-hover:scale-110 transition-transform border border-white/20">
                {judge.name.charAt(0)}
              </div>
              <span className="font-medium">{judge.name}</span>
            </button>
          ))}
        </div>
        <button onClick={onBack} className="mt-8 text-slate-500 text-xs text-center uppercase tracking-widest">Volver</button>
      </div>
    );
  }

  if (!selectedProjectId) {
    return (
      <div className="min-h-screen bg-brand-dark p-6">
        <div className="flex justify-between items-center mb-6 bg-white/5 p-4 rounded-xl backdrop-blur border border-white/10">
            <div>
                <h2 className="text-lg font-bold text-white">Evaluar Proyectos</h2>
                <p className="text-xs text-brand-teal font-bold">{JUDGES.find(j => j.id === selectedJudgeId)?.name}</p>
            </div>
            <button onClick={() => setSelectedJudgeId('')} className="text-xs text-slate-400 hover:text-white">Cambiar</button>
        </div>
        <div className="grid gap-4">
          {PROJECTS.map(project => {
            const isDone = getScores().some(s => s.judgeId === selectedJudgeId && s.projectId === project.id);
            return (
              <button
                key={project.id}
                onClick={() => setSelectedProjectId(project.id)}
                className={`p-4 rounded-xl border transition-all text-left relative overflow-hidden ${
                    isDone ? 'bg-white/5 border-green-900/50 opacity-60' : 'bg-white/10 border-white/10 hover:border-brand-teal'
                }`}
              >
                <div className="relative z-10">
                    <h3 className="font-bold text-lg text-white">{project.name}</h3>
                    <p className="text-sm text-slate-400 truncate">{project.description}</p>
                    {isDone && (
                        <div className="absolute top-0 right-0 text-green-400 flex items-center text-xs font-bold bg-green-900/30 px-2 py-1 rounded-full">
                            <CheckCircle size={12} className="mr-1" /> Evaluado
                        </div>
                    )}
                </div>
                {/* Background Image faint */}
                <img src={project.image} className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay" alt="" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-dark flex items-center justify-center p-6 text-center">
        <div className="bg-white/10 p-8 rounded-2xl shadow-2xl border border-brand-teal animate-float backdrop-blur-xl">
            <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                <CheckCircle size={40} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">¡Evaluación Enviada!</h3>
            <p className="text-slate-300">Gracias por su aporte profesional.</p>
        </div>
      </div>
    );
  }

  const project = PROJECTS.find(p => p.id === selectedProjectId);

  return (
    <div className="min-h-screen bg-brand-dark text-white flex flex-col">
        <div className="relative h-48 w-full">
             <img src={project?.image} className="w-full h-full object-cover" alt={project?.name} />
             <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent"></div>
             <button 
                onClick={() => setSelectedProjectId('')}
                className="absolute top-4 left-4 bg-black/50 px-3 py-1 rounded-full text-sm backdrop-blur-sm hover:bg-black/70"
             >
                ← Volver
             </button>
             <div className="absolute bottom-4 left-4">
                <h2 className="text-2xl font-bold leading-tight">{project?.name}</h2>
             </div>
        </div>

        <div className="flex-1 p-6 flex flex-col">
            <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
                
                <div className="bg-white/5 p-5 rounded-xl border border-white/10 shadow-lg">
                    <label className="block text-sm uppercase tracking-wide text-slate-400 font-bold mb-4">
                        Nota (Máx {MAX_SCORE_PER_JUDGE})
                    </label>
                    
                    <div className="flex flex-col items-center space-y-4">
                        <span className="text-6xl font-bold text-brand-teal font-mono">{score.toFixed(1)}</span>
                        <input 
                            type="range" 
                            min="0" 
                            max={MAX_SCORE_PER_JUDGE} 
                            step="0.1"
                            value={score}
                            onChange={(e) => setScore(parseFloat(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-teal"
                        />
                    </div>
                </div>

                <div className="bg-white/5 p-5 rounded-xl border border-white/10 shadow-lg flex-1">
                    <label className="block text-sm uppercase tracking-wide text-slate-400 font-bold mb-4">
                        Feedback del Experto
                    </label>
                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Escriba una observación breve..."
                        className="w-full h-32 bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none resize-none"
                    />
                </div>

                <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-brand-teal to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all flex items-center justify-center space-x-2 border border-brand-teal/50"
                >
                    <span>{existingVote ? 'Actualizar Nota' : 'Enviar Evaluación'}</span>
                    <Send size={20} />
                </button>
            </form>
        </div>
    </div>
  );
};