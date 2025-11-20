import React, { useState, useEffect } from 'react';
import { ViewMode } from './types';
import { JudgeView } from './components/JudgeView';
import { AudienceView } from './components/AudienceView';
import { ProjectorView } from './components/ProjectorView';
import { Certificate } from './components/Certificate';
import { INSTITUTE_NAME, INSTITUTE_SUB, PROJECTS, DIPLOMA_CONTEXT } from './constants';
import { calculateAggregates, resetScores } from './services/dataService';
import { Smartphone, Monitor, Trash2, Users, Link as LinkIcon } from 'lucide-react';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.WELCOME);
  const [certProjectId, setCertProjectId] = useState<string | null>(null);
  const [hostId, setHostId] = useState<string | null>(null);

  // URL Routing simulation
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('v');
    const host = params.get('host');
    
    if (host) {
        setHostId(host);
    }
    
    if (mode === 'judge') {
      setViewMode(ViewMode.JUDGE);
    } else if (mode === 'audience') {
      setViewMode(ViewMode.AUDIENCE);
    } else if (mode === 'projector') {
      setViewMode(ViewMode.PROJECTOR);
    }
  }, []);

  const handleReset = () => {
    if(confirm("¿Estás seguro de borrar todas las puntuaciones? Esto no se puede deshacer.")) {
        resetScores();
        alert("Sistema reiniciado.");
    }
  };

  const renderContent = () => {
    switch (viewMode) {
      case ViewMode.JUDGE:
        return <JudgeView onBack={() => setViewMode(ViewMode.WELCOME)} hostId={hostId} />;
      
      case ViewMode.AUDIENCE:
        return <AudienceView onBack={() => setViewMode(ViewMode.WELCOME)} hostId={hostId} />;

      case ViewMode.PROJECTOR:
        return (
            <ProjectorView 
                onBack={() => setViewMode(ViewMode.WELCOME)}
                onGenerateCertificate={(id) => {
                    setCertProjectId(id);
                    setViewMode(ViewMode.CERTIFICATE);
                }}
            />
        );

      case ViewMode.CERTIFICATE:
        if (!certProjectId) return null;
        const project = PROJECTS.find(p => p.id === certProjectId)!;
        const aggregates = calculateAggregates();
        const score = aggregates.find(a => a.projectId === certProjectId)?.totalScore || 0;
        return (
            <Certificate 
                project={project} 
                score={score} 
                onClose={() => setViewMode(ViewMode.PROJECTOR)} 
            />
        );

      case ViewMode.WELCOME:
      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-brand-red text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
            
            <div className="absolute top-4 right-4 z-10 flex space-x-2">
                <button onClick={handleReset} className="text-slate-500 hover:text-red-500 p-2" title="Reset System">
                    <Trash2 size={20} />
                </button>
            </div>

            <div className="text-center mb-10 max-w-2xl relative z-10">
              <div className="w-20 h-20 bg-white/10 rounded-2xl mx-auto flex items-center justify-center mb-6 backdrop-blur-lg border border-white/20 shadow-[0_0_50px_rgba(8,145,178,0.3)]">
                <span className="text-4xl">🚀</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
                InnovaScore
              </h1>
              <h2 className="text-xl text-brand-teal font-bold uppercase tracking-widest mb-4">{DIPLOMA_CONTEXT}</h2>
              <p className="text-slate-400 text-sm">{INSTITUTE_NAME}</p>
              {INSTITUTE_SUB && <p className="text-brand-gold text-sm font-serif italic">{INSTITUTE_SUB}</p>}
            </div>

            <div className="grid md:grid-cols-3 gap-4 w-full max-w-5xl relative z-10">
              {/* Option 1: Audience */}
              <div className="relative group">
                <button 
                    onClick={() => setViewMode(ViewMode.AUDIENCE)}
                    className="w-full h-full relative overflow-hidden bg-slate-800/60 hover:bg-purple-900/20 border border-slate-700 hover:border-purple-500 p-6 rounded-2xl transition-all duration-300 text-left flex flex-col"
                >
                    <div className="mb-4 text-purple-400 group-hover:scale-110 transition-transform">
                        <Users size={40} />
                    </div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-purple-400 transition-colors">Soy Audiencia</h3>
                    <p className="text-slate-400 text-xs mb-4 flex-1">Votación pública y comentarios.</p>
                    <div className="flex items-center text-purple-400 font-bold text-xs uppercase tracking-wider">
                        Entrar <span className="ml-2">→</span>
                    </div>
                </button>
              </div>

              {/* Option 2: Judge */}
              <div className="relative group">
                <button 
                    onClick={() => setViewMode(ViewMode.JUDGE)}
                    className="w-full h-full relative overflow-hidden bg-slate-800/60 hover:bg-brand-teal/20 border border-slate-700 hover:border-brand-teal p-6 rounded-2xl transition-all duration-300 text-left flex flex-col"
                >
                    <div className="mb-4 text-brand-teal group-hover:scale-110 transition-transform">
                        <Smartphone size={40} />
                    </div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-brand-teal transition-colors">Soy Jurado</h3>
                    <p className="text-slate-400 text-xs mb-4 flex-1">Acceso exclusivo para profesores.</p>
                    <div className="flex items-center text-brand-teal font-bold text-xs uppercase tracking-wider">
                        Evaluar <span className="ml-2">→</span>
                    </div>
                </button>
              </div>

              {/* Option 3: Projector */}
              <button 
                onClick={() => setViewMode(ViewMode.PROJECTOR)}
                className="group relative overflow-hidden bg-slate-800/60 hover:bg-brand-red/20 border border-slate-700 hover:border-brand-red p-6 rounded-2xl transition-all duration-300 text-left flex flex-col"
              >
                <div className="mb-4 text-brand-red group-hover:scale-110 transition-transform">
                    <Monitor size={40} />
                </div>
                <h3 className="text-xl font-bold mb-1 group-hover:text-brand-red transition-colors">Proyector</h3>
                <p className="text-slate-400 text-xs mb-4 flex-1">Vista principal para el evento.</p>
                <div className="flex items-center text-brand-red font-bold text-xs uppercase tracking-wider">
                    Ver <span className="ml-2">→</span>
                </div>
              </button>
            </div>

            <footer className="absolute bottom-6 text-slate-600 text-xs">
                © {new Date().getFullYear()} {INSTITUTE_NAME}
            </footer>
          </div>
        );
    }
  };

  return (
    <div className="antialiased">
      {renderContent()}
    </div>
  );
};

export default App;