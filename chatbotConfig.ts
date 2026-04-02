export type UserIntent = 'courses' | 'consulting' | 'contact' | 'quote' | 'faq' | 'unknown';

export type Message = {
  role: 'assistant' | 'user';
  text: string;
  timestamp: string;
};

export type LeadForm = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  notes: string;
};

export const BOT_NAME = 'AWI';

export const BRAND = {
  siteName: 'DarwinQuevedo.com',
};

export const QUICK_ACTIONS = [
  'Ver cursos disponibles',
  'Servicios de consultoría',
  'Canales de contacto',
  'Solicitar presupuesto',
  'Preguntas frecuentes',
  'Hablar con asesor humano',
];

export const COURSES = [
  {
    title: 'Inteligencia Artificial aplicada a negocios',
    mode: 'Online en vivo',
    duration: '8 semanas',
    summary: 'Implementación práctica de IA para productividad, ventas y automatización.',
  },
  {
    title: 'Automatización con herramientas No-Code',
    mode: 'Híbrido',
    duration: '6 semanas',
    summary: 'Diseño de flujos automáticos para marketing, atención y operaciones.',
  },
  {
    title: 'Transformación Digital para equipos directivos',
    mode: 'In-company',
    duration: '16 horas',
    summary: 'Roadmap estratégico para modernizar procesos y acelerar resultados.',
  },
];

export const CONSULTING_SERVICES = [
  {
    name: 'Diagnóstico digital empresarial',
    description: 'Evaluación de madurez digital, prioridades y plan de acción por fases.',
  },
  {
    name: 'Implementación de IA y automatización',
    description: 'Selección de herramientas, diseño de casos de uso y despliegue guiado.',
  },
  {
    name: 'Mentoría ejecutiva y acompañamiento',
    description: 'Sesiones estratégicas para líderes y equipos con seguimiento de KPIs.',
  },
];

export const CONTACT_CHANNELS = [
  {
    label: 'WhatsApp',
    value: '+58 412 000 0000',
  },
  {
    label: 'Correo',
    value: 'contacto@darwinquevedo.com',
  },
  {
    label: 'Instagram',
    value: '@darwinquevedo',
  },
];

export const FAQ = [
  {
    question: '¿Cómo me inscribo en un curso?',
    answer:
      'Puedes solicitar inscripción desde este chat. Solo escribe “solicitar presupuesto” y AWI te guiará paso a paso para registrar tus datos.',
    keywords: ['inscrib', 'registro', 'matricula'],
  },
  {
    question: '¿Entregan certificado?',
    answer: 'Sí, los programas incluyen certificado digital de participación al completar los requisitos.',
    keywords: ['certificado', 'constancia', 'diploma'],
  },
  {
    question: '¿Ofrecen planes corporativos?',
    answer:
      'Sí, hay planes para empresas con contenido personalizado, sesiones privadas y métricas de impacto.',
    keywords: ['corporativo', 'empresa', 'in-company'],
  },
];
