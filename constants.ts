import { Project, Judge } from './types';

export const INSTITUTE_NAME = "Instituto de Altos Estudios Especializados de Seguros y Reaseguros";
export const INSTITUTE_SUB = "Lic. Frederick Senior"; 
export const DIPLOMA_NAME = "Diplomado en Gestión de la Innovación Digital en la Actividad Aseguradora";
export const DIPLOMA_CONTEXT = "VIDEO PITCH FINAL";

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'PetSure',
    description: 'Seguros paramétricos y de salud para mascotas con identificación biométrica.',
    teamMembers: ['Equipo 1'],
    image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p2',
    name: 'Instituto Virtual Frederick Senior',
    description: 'Plataforma educativa inmersiva para la formación especializada en seguros.',
    teamMembers: ['Equipo 2'],
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p3',
    name: 'Regulando RCV',
    description: 'Sistema automatizado de control y regulación para Responsabilidad Civil Vehicular.',
    teamMembers: ['Equipo 3'],
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p4',
    name: 'Microseguros 360',
    description: 'Ecosistema de microseguros accesibles gestionados vía app móvil.',
    teamMembers: ['Equipo 4'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'
  }
];

export const JUDGES: Judge[] = [
  { id: 'j1', name: 'Profa. Mercy Ospina' },
  { id: 'j2', name: 'Prof. José Antonio Fernández' },
  { id: 'j3', name: 'Prof. Carlos Acosta' },
  { id: 'j4', name: 'Prof. Franky Uzcátegui' },
  { id: 'j5', name: 'Prof. Darwin Quevedo' },
];

export const MAX_SCORE_PER_JUDGE = 4; 

export const AUDIENCE_CRITERIA = [
  { id: 'innovation', label: 'Innovación' },
  { id: 'impact', label: 'Impacto' }
];