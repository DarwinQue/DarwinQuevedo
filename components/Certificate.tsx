import React, { useEffect, useState } from 'react';
import { Project, Score } from '../types';
import { INSTITUTE_NAME, INSTITUTE_SUB, DIPLOMA_NAME, DIPLOMA_CONTEXT, JUDGES } from '../constants';
import { getProjectScores } from '../services/dataService';

interface CertificateProps {
  project: Project;
  score: number;
  onClose: () => void;
}

export const Certificate: React.FC<CertificateProps> = ({ project, score, onClose }) => {
  const [scores, setScores] = useState<Score[]>([]);

  useEffect(() => {
    setScores(getProjectScores(project.id));
    // Trigger print automatically when mounted
    setTimeout(() => {
        window.print();
    }, 500);
  }, [project.id]);

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col text-black overflow-auto">
      {/* Screen Controls */}
      <div className="no-print fixed top-0 left-0 w-full bg-brand-base text-white p-4 flex justify-between items-center z-50 shadow-lg">
        <span className="font-bold">Vista Previa de Certificado</span>
        <button onClick={onClose} className="bg-white text-brand-base px-4 py-2 rounded font-bold hover:bg-gray-100 text-sm">Cerrar / Volver</button>
      </div>

      {/* Certificate Content - A4 Landscape */}
      <div className="w-[297mm] min-h-[210mm] mx-auto bg-white relative flex flex-col mt-20 print:mt-0 shadow-2xl print:shadow-none overflow-hidden">
        
        {/* Corporate Header Bar */}
        <div className="bg-brand-base h-4 w-full absolute top-0 left-0"></div>
        
        {/* Logos Section */}
        <div className="px-16 pt-12 pb-4 flex justify-between items-end border-b border-brand-base/20 mx-16">
            <div className="flex flex-col items-start">
                <div className="bg-brand-red text-white font-bold px-3 py-2 text-2xl rounded-sm shadow-sm tracking-tighter">
                    S SUDEASEG
                </div>
                <span className="text-[10px] text-brand-base mt-1 font-semibold uppercase">Superintendencia de la Actividad Aseguradora</span>
            </div>
            <div className="text-right">
                 <h1 className="text-brand-base font-serif font-bold text-xl leading-tight max-w-md">{INSTITUTE_NAME}</h1>
                 {INSTITUTE_SUB && <h2 className="text-brand-gold font-serif italic font-bold text-lg">{INSTITUTE_SUB}</h2>}
            </div>
        </div>

        {/* Background Element */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none z-0">
            <div className="w-[600px] h-[600px] rounded-full border-[40px] border-brand-base"></div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center z-10 py-8 px-12 text-center">
            
            <p className="text-lg text-gray-600 mb-2 font-light">Certificado de Aprobación de Proyecto Final</p>
            
            <h2 className="text-3xl font-bold text-brand-base uppercase tracking-wide mb-6 max-w-4xl">
                {DIPLOMA_NAME}
            </h2>

            <div className="bg-gradient-to-r from-brand-base to-brand-red text-white py-2 px-12 rounded-full mb-8 shadow-lg">
                <span className="font-bold tracking-widest uppercase text-sm">{DIPLOMA_CONTEXT}</span>
            </div>

            <div className="mb-8">
                <p className="text-gray-500 italic mb-2">Se otorga el presente reconocimiento al proyecto:</p>
                <h3 className="text-5xl font-bold text-brand-teal mb-3">{project.name}</h3>
                <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">{project.description}</p>
            </div>

            {/* Score Breakdown */}
            <div className="w-full max-w-3xl bg-gray-50 border border-gray-200 rounded-xl p-6 flex items-center justify-between">
                
                <div className="flex-1 text-left border-r border-gray-200 pr-6">
                    <h4 className="text-xs font-bold text-brand-base uppercase tracking-widest mb-3">Desglose de Evaluación</h4>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                        {scores.map((s) => {
                             const judgeName = JUDGES.find(j => j.id === s.judgeId)?.name || 'Juez';
                             return (
                                <div key={s.judgeId} className="flex justify-between text-xs">
                                    <span className="text-gray-600 truncate max-w-[120px]">{judgeName}</span>
                                    <span className="font-mono font-bold text-brand-teal">{s.criteriaScore} / 4</span>
                                </div>
                             );
                        })}
                        {scores.length < JUDGES.length && (
                             <div className="col-span-2 text-xs text-red-500 italic">Evaluación parcial</div>
                        )}
                    </div>
                </div>

                <div className="pl-8 flex flex-col items-center justify-center min-w-[200px]">
                    <span className="text-xs text-gray-400 uppercase tracking-widest mb-1">Calificación Final</span>
                    <div className="relative">
                        <span className="text-6xl font-mono font-bold text-brand-base">{score.toFixed(1)}</span>
                        <span className="text-xl text-gray-400 absolute -top-2 -right-6">/20</span>
                    </div>
                    <div className="w-full h-1 bg-gray-200 mt-2 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-teal" style={{ width: `${(score / 20) * 100}%` }}></div>
                    </div>
                </div>
            </div>
        </div>

        {/* Footer */}
        <div className="px-16 pb-12 pt-4 flex justify-between items-end z-10">
            <div className="text-center">
                <div className="w-48 border-t border-gray-400 mb-2"></div>
                <p className="font-bold text-sm text-brand-base">{INSTITUTE_SUB}</p>
                <p className="text-[10px] text-gray-500 uppercase">Director del Instituto</p>
            </div>

            <div className="text-center text-[9px] text-gray-300">
                Validación Electrónica • InnovaScore System<br/>
                {new Date().toLocaleDateString()}
            </div>

            <div className="text-center">
                <div className="w-48 border-t border-gray-400 mb-2"></div>
                <p className="font-bold text-sm text-brand-base">Comité Académico</p>
                <p className="text-[10px] text-gray-500 uppercase">Jurado Evaluador</p>
            </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="bg-brand-teal h-2 w-full absolute bottom-0 left-0"></div>
      </div>
    </div>
  );
};