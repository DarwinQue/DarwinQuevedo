import React, { useState, useEffect } from 'react';
import { PROJECTS, AUDIENCE_CRITERIA } from '../constants';
import { saveAudienceFeedback, getAudienceFeedback, initializeClient } from '../services/dataService';
import { Star, Send, CheckCircle, MessageCircle, Wifi } from 'lucide-react';

interface AudienceViewProps {
  onBack: () => void;
  hostId: string | null;
}

export const AudienceView: React.FC<AudienceViewProps> = ({ onBack, hostId }) => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comment, setComment] = useState('');
  const [submittedProjects, setSubmittedProjects] = useState<string[]>(
    getAudienceFeedback().map(f => f.projectId) // Simple local check
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
      if (hostId) {
          initializeClient(hostId).then(() => setConnected(true));
      }
  }, [hostId]);

  const handleOpenVote = (projectId: string) => {
    setSelectedProject(projectId);
    // Reset form
    setRatings(AUDIENCE_CRITERIA.reduce((acc, curr) => ({ ...acc, [curr.id]: 0 }), {}));
    setComment('');
  };

  const handleRate = (criteriaId: string, value: number) => {
    setRatings(prev => ({ ...prev, [criteriaId]: value }));
  };

  const handleSubmit = () => {
    if (!selectedProject) return;
    
    // Validate
    const isComplete = AUDIENCE_CRITERIA.every(c => ratings[c.id] > 0);
    if (!isComplete) {
      alert("Por favor califica todos los criterios.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      saveAudienceFeedback({
        projectId: selectedProject,
        ratings,
        comment,
        timestamp: Date.now()
      });
      
      setSubmittedProjects(prev => [...prev, selectedProject]);
      setIsSubmitting(false);
      setSelectedProject(null);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white flex flex-col pb-6">
      {/* Header */}
      <div className="p-6 border-b border-white/10 bg-brand-dark/95 sticky top-0 z-50 backdrop-blur-md shadow-lg">
        <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-teal">
                  Voto del Público
              </h2>
              {connected && <p className="text-xs text-green-400 flex items-center mt-1"><Wifi size={10} className="mr-1"/> En vivo</p>}
            </div>
            <button onClick={onBack} className="text-xs bg-white/10 px-3 py-1 rounded-full border border-white/10 hover:bg-white/20 transition-colors">Salir</button>
        </div>
      </div>

      {/* Project List */}
      <div className="flex-1 p-4 space-y-4">
        {PROJECTS.map(project => {
          const isDone = submittedProjects.includes(project.id);
          return (
            <div key={project.id} className={`bg-white/5 rounded-2xl p-4 border transition-all ${isDone ? 'border-green-500/30 opacity-60' : 'border-white/10 shadow-lg'}`}>
              <div className="flex space-x-4 mb-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-black/30 flex-shrink-0">
                      <img src={project.image} className="w-full h-full object-cover" alt={project.name} />
                  </div>
                  <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-base leading-tight text-white">{project.name}</h3>
                        {isDone && <CheckCircle size={16} className="text-green-500" />}
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{project.description}</p>
                  </div>
              </div>

              {!isDone ? (
                <button 
                    onClick={() => handleOpenVote(project.id)}
                    className="w-full bg-gradient-to-r from-brand-base to-brand-red hover:from-brand-red hover:to-brand-base text-white py-2 rounded-xl font-bold text-sm shadow-md active:scale-95 transition-transform border border-white/10"
                >
                    Evaluar Proyecto
                </button>
              ) : (
                <div className="text-center text-xs text-green-400 font-medium bg-green-900/10 py-2 rounded-xl border border-green-900/20">
                    ¡Voto Registrado!
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Voting Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-brand-dark w-full max-w-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-float">
            
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                <h3 className="font-bold text-white">
                    Evaluando: <span className="text-brand-teal">{PROJECTS.find(p => p.id === selectedProject)?.name}</span>
                </h3>
                <button onClick={() => setSelectedProject(null)} className="text-slate-400 text-2xl leading-none hover:text-white">&times;</button>
            </div>

            <div className="p-6 space-y-6">
                {/* Criteria Stars */}
                {AUDIENCE_CRITERIA.map(criteria => (
                    <div key={criteria.id} className="space-y-2">
                        <div className="flex justify-between text-sm text-slate-300">
                            <span>{criteria.label}</span>
                            <span className="font-mono font-bold text-brand-gold">{ratings[criteria.id] > 0 ? ratings[criteria.id] : '-'}</span>
                        </div>
                        <div className="flex justify-between px-2">
                            {[1, 2, 3, 4, 5].map(star => (
                                <button 
                                    key={star}
                                    onClick={() => handleRate(criteria.id, star)}
                                    className="p-1 focus:outline-none transition-transform active:scale-125"
                                >
                                    <Star 
                                        size={32} 
                                        className={`${ratings[criteria.id] >= star ? 'fill-brand-gold text-brand-gold' : 'text-slate-600'}`} 
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Comment */}
                <div>
                    <label className="block text-xs text-slate-400 uppercase font-bold mb-2">Comentario (Opcional)</label>
                    <textarea 
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="¿Qué te pareció lo más interesante?"
                        className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-brand-teal outline-none resize-none h-24"
                    />
                </div>

                <button 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="w-full bg-brand-teal hover:bg-cyan-700 text-white font-bold py-3 rounded-xl shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? (
                        <span>Enviando...</span>
                    ) : (
                        <>
                            <span>Enviar Voto</span>
                            <Send size={18} />
                        </>
                    )}
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};