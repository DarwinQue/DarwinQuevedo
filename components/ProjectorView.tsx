import React, { useEffect, useState } from 'react';
import { PROJECTS, JUDGES, INSTITUTE_NAME, INSTITUTE_SUB, DIPLOMA_NAME, DIPLOMA_CONTEXT, MAX_SCORE_PER_JUDGE } from '../constants';
import { calculateAggregates, getScores, initializeHost } from '../services/dataService';
import { AggregatedScore } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Award, Download, Trophy, Star, MessageCircle, Wifi, Link as LinkIcon, Copy } from 'lucide-react';

interface ProjectorViewProps {
  onGenerateCertificate: (projectId: string) => void;
  onBack: () => void;
}

export const ProjectorView: React.FC<ProjectorViewProps> = ({ onGenerateCertificate, onBack }) => {
  const [aggregates, setAggregates] = useState<AggregatedScore[]>([]);
  const [latestFeedback, setLatestFeedback] = useState<string>('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [hostId, setHostId] = useState<string>('...');
  const [status, setStatus] = useState<'connecting' | 'live'>('connecting');
  const [shareUrl, setShareUrl] = useState<string>('');

  const refreshData = () => {
    const data = calculateAggregates();
    setAggregates(data);
    
    const scores = getScores().sort((a, b) => b.timestamp - a.timestamp);
    if (scores.length > 0 && scores[0].feedback) {
        const projName = PROJECTS.find(p => p.id === scores[0].projectId)?.name;
        setLatestFeedback(`"${scores[0].feedback}" - Juez sobre ${projName}`);
    }
  };

  useEffect(() => {
    // Initialize P2P Host
    initializeHost().then(id => {
        setHostId(id);
        setStatus('live');
        
        // Construct the base URL without query params
        const baseUrl = window.location.origin + window.location.pathname;
        // Append correct params for general audience
        const audienceLink = `${baseUrl}?v=audience&host=${id}`;
        setShareUrl(audienceLink);
    });

    refreshData();
    const handleStorage = () => refreshData();
    window.addEventListener('storage', handleStorage);
    const interval = setInterval(() => {
        refreshData();
        setCurrentTime(new Date());
    }, 2000);

    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);

  const copyToClipboard = () => {
      navigator.clipboard.writeText(shareUrl);
      alert("Enlace copiado al portapapeles");
  };

  // Data for Chart
  const chartData = aggregates.map(agg => {
    const proj = PROJECTS.find(p => p.id === agg.projectId);
    return {
      name: proj?.name || agg.projectId,
      score: agg.totalScore,
    };
  });

  const sortedAggregates = [...aggregates].sort((a, b) => b.totalScore - a.totalScore);
  const maxPossibleScore = JUDGES.length * MAX_SCORE_PER_JUDGE;

  return (
    <div className="min-h-screen bg-brand-dark text-white p-6 flex flex-col overflow-hidden relative">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20">
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-brand-base rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-teal rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        </div>

        {/* Header */}
        <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-4">
            <div className="flex items-start space-x-6">
                {/* Connection Info Panel */}
                <div className="bg-white/10 border border-white/20 p-3 rounded-lg shadow-lg hidden xl:block max-w-xs">
                     <div className="flex items-center justify-between mb-2 border-b border-white/10 pb-1">
                        <span className="text-[10px] text-brand-teal font-bold uppercase tracking-wider">Conexión Remota</span>
                        {status === 'live' ? (
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        ) : (
                            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                        )}
                     </div>
                     
                     <div className="space-y-2">
                        <div>
                            <p className="text-[10px] text-slate-400">ID de Sesión (Host):</p>
                            <p className="text-xs font-mono text-white select-all">{hostId}</p>
                        </div>
                        
                        {shareUrl && (
                            <div>
                                <p className="text-[10px] text-slate-400 mb-1">Enlace para Asistentes:</p>
                                <div className="flex items-center bg-black/30 rounded p-1">
                                    <input 
                                        readOnly 
                                        value={shareUrl} 
                                        className="bg-transparent text-[10px] text-slate-300 w-full outline-none font-mono truncate"
                                    />
                                    <button onClick={copyToClipboard} className="ml-1 text-brand-gold hover:text-white p-1">
                                        <Copy size={12} />
                                    </button>
                                </div>
                                <p className="text-[9px] text-slate-500 mt-1 italic text-center">Comparte este enlace por WhatsApp</p>
                            </div>
                        )}
                     </div>
                </div>

                <div>
                    <h2 className="text-lg text-brand-teal font-bold tracking-wider uppercase mb-1">{DIPLOMA_CONTEXT}</h2>
                    <h1 className="text-2xl xl:text-3xl font-extrabold text-white tracking-tight max-w-3xl leading-tight">
                        {DIPLOMA_NAME}
                    </h1>
                    <div className="mt-1">
                        <p className="text-sm text-slate-400 font-serif">{INSTITUTE_NAME}</p>
                        {INSTITUTE_SUB && <p className="text-md text-brand-gold font-serif italic font-bold">{INSTITUTE_SUB}</p>}
                    </div>
                </div>
            </div>
            
            <div className="text-right">
                 <div className="flex items-center justify-end mb-2 space-x-4">
                    {status === 'live' ? (
                        <span className="flex items-center text-green-400 text-xs font-mono bg-green-900/30 px-2 py-1 rounded">
                            <Wifi size={12} className="mr-1" /> Sistema En Línea
                        </span>
                    ) : (
                        <span className="text-orange-400 text-xs animate-pulse">Iniciando Servidor...</span>
                    )}
                    
                    <div className="flex items-center">
                        <span className="animate-pulse w-3 h-3 bg-brand-red rounded-full mr-2 shadow-[0_0_10px_rgba(166,26,46,0.8)]"></span>
                        <span className="text-brand-red font-bold tracking-widest text-sm">EN VIVO</span>
                    </div>
                 </div>
                 <p className="text-3xl font-mono font-bold text-slate-200">
                    {currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                 </p>
            </div>
        </div>

        <div className="flex-1 grid grid-cols-12 gap-6 h-full min-h-0">
            
            {/* Left: Ranking List */}
            <div className="col-span-4 flex flex-col space-y-3 overflow-y-auto pr-2">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-bold text-slate-300 flex items-center">
                        <Trophy className="mr-2 text-brand-gold" size={20} /> Ranking Oficial
                    </h3>
                    <span className="text-xs text-slate-500">{sortedAggregates.filter(a => a.judgeCount > 0).length} Proyectos activos</span>
                </div>
                
                {sortedAggregates.map((agg, index) => {
                    const proj = PROJECTS.find(p => p.id === agg.projectId);
                    const isWinner = index === 0;
                    const isComplete = agg.judgeCount === JUDGES.length;
                    
                    return (
                        <div 
                            key={agg.projectId} 
                            className={`relative p-4 rounded-xl border transition-all duration-700 transform ${
                                isWinner ? 'bg-gradient-to-r from-brand-base/40 to-brand-dark border-brand-gold/50 scale-[1.02] z-10 shadow-[0_0_30px_rgba(217,119,6,0.1)]' : 'bg-white/5 border-white/10'
                            }`}
                        >
                            <div className="flex justify-between items-center relative z-10">
                                <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 text-sm ${
                                        isWinner ? 'bg-brand-gold text-black' : 'bg-slate-700 text-slate-300'
                                    }`}>
                                        {index + 1}
                                    </div>
                                    <div>
                                        <h4 className={`font-bold text-base ${isWinner ? 'text-white' : 'text-slate-300'}`}>{proj?.name}</h4>
                                        <div className="flex items-center text-xs text-slate-500 space-x-2">
                                            <span className={isComplete ? 'text-brand-teal font-bold' : ''}>{agg.judgeCount} / {JUDGES.length} Jueces</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-white">
                                        {agg.totalScore.toFixed(1)}
                                    </div>
                                    
                                    {/* Download Certificate Button (Only if complete) */}
                                    {isComplete && (
                                        <button 
                                            onClick={() => onGenerateCertificate(agg.projectId)}
                                            className="mt-1 flex items-center text-[10px] bg-white/10 hover:bg-brand-teal hover:text-white text-slate-300 px-2 py-1 rounded transition-colors ml-auto"
                                        >
                                            <Download size={10} className="mr-1" /> Certificado
                                        </button>
                                    )}
                                </div>
                            </div>
                            
                            {/* Progress Bar */}
                            <div 
                                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-brand-base to-brand-teal transition-all duration-1000"
                                style={{ width: `${(agg.totalScore / maxPossibleScore) * 100}%` }}
                            ></div>
                        </div>
                    );
                })}

                {/* Judge Access Hint */}
                <div className="mt-auto pt-4 opacity-40">
                     <div className="bg-brand-dark border border-dashed border-slate-700 rounded p-2 text-center">
                        <p className="text-[10px] text-slate-500 uppercase">
                            Para Jueces usar: {shareUrl ? shareUrl.replace('audience', 'judge') : '...'}
                        </p>
                     </div>
                </div>
            </div>

            {/* Center: Visualizations */}
            <div className="col-span-5 flex flex-col">
                <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 relative flex flex-col shadow-inner">
                    <h3 className="text-sm font-bold text-slate-400 mb-2 text-center uppercase tracking-wide">Puntuación Técnica (Jurado)</h3>
                    <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.3} />
                                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#94a3b8', fontSize: 10}} interval={0} />
                                <YAxis domain={[0, 20]} stroke="#64748b" tick={{fill: '#cbd5e1'}} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#1a0508', borderColor: '#334155', color: 'white' }}
                                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                                />
                                <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 0 && entry.score === sortedAggregates[0].totalScore ? '#d97706' : 'url(#colorGradient)'} />
                                    ))}
                                </Bar>
                                <defs>
                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#007d8d" />
                                        <stop offset="100%" stopColor="#1a0508" />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Right: Audience & Actions */}
            <div className="col-span-3 flex flex-col space-y-4">
                {/* Audience Pulse */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-white flex items-center">
                            <Star className="mr-2 text-brand-gold fill-brand-gold animate-pulse" size={16} />
                            Voto del Público
                        </h3>
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] bg-brand-gold/20 text-brand-gold px-2 py-0.5 rounded uppercase mb-1">Tiempo Real</span>
                        </div>
                    </div>
                    <div className="space-y-3 flex-1 overflow-y-auto">
                        {aggregates.sort((a,b) => b.audienceScore - a.audienceScore).map(agg => {
                            const proj = PROJECTS.find(p => p.id === agg.projectId);
                            return (
                                <div key={agg.projectId} className="flex flex-col text-sm border-b border-white/5 pb-2">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-slate-300 truncate pr-2">{proj?.name}</span>
                                        <div className="flex items-center bg-brand-gold/10 px-1.5 py-0.5 rounded border border-brand-gold/20">
                                            <Star size={10} className="text-brand-gold fill-brand-gold mr-1" />
                                            <span className="font-bold text-white">{agg.audienceScore}</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between text-[10px] text-slate-500">
                                        <span>{agg.audienceCount} votos</span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                 {/* Latest Feedback */}
                 <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="flex items-center mb-2">
                         <MessageCircle size={12} className="text-brand-teal mr-2" />
                         <span className="text-brand-teal text-[10px] font-bold uppercase block">Último Comentario</span>
                    </div>
                    <p className="text-sm text-white italic opacity-90 line-clamp-3 font-serif">
                       {latestFeedback || "Esperando evaluaciones..."}
                    </p>
                </div>
            </div>
        </div>

        {/* Footer Controls */}
        <div className="absolute bottom-2 right-4 opacity-30 hover:opacity-100 transition-opacity z-50">
             <button onClick={onBack} className="text-[10px] text-slate-500 uppercase tracking-widest">Inicio</button>
        </div>
    </div>
  );
};