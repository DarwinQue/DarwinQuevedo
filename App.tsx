import React, { useMemo, useState } from 'react';
import {
  BOT_NAME,
  BRAND,
  CONTACT_CHANNELS,
  CONSULTING_SERVICES,
  COURSES,
  FAQ,
  QUICK_ACTIONS,
  type LeadForm,
  type Message,
  type UserIntent,
} from './chatbotConfig';
import { submitLead } from './services/leadService';

type PendingLeadStep = 'fullName' | 'email' | 'phone' | 'service' | 'notes';

const initialLead: LeadForm = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  notes: '',
};

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const isValidPhone = (value: string) => /^\+?[0-9\s-]{8,20}$/.test(value.trim());

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: `¡Hola! Soy ${BOT_NAME}, tu asistente virtual de ${BRAND.siteName}. Te puedo ayudar con cursos, consultorías, preguntas frecuentes, canales de contacto y solicitudes de presupuesto. ¿Qué te gustaría hacer hoy?`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [leadData, setLeadData] = useState<LeadForm>(initialLead);
  const [pendingStep, setPendingStep] = useState<PendingLeadStep | null>(null);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);

  const normalizedFaq = useMemo(
    () =>
      FAQ.map((item) => ({
        ...item,
        matchers: [item.question, ...item.keywords].map((v) => v.toLowerCase()),
      })),
    []
  );

  const pushMessage = (role: Message['role'], text: string) => {
    setMessages((prev) => [...prev, { role, text, timestamp: new Date().toISOString() }]);
  };

  const detectIntent = (raw: string): UserIntent => {
    const value = raw.toLowerCase();
    if (value.includes('curso') || value.includes('capacit')) return 'courses';
    if (value.includes('consultor') || value.includes('asesor')) return 'consulting';
    if (value.includes('contact') || value.includes('whatsapp') || value.includes('email')) return 'contact';
    if (value.includes('presupuesto') || value.includes('cotiz') || value.includes('precio')) return 'quote';
    if (value.includes('faq') || value.includes('preguntas')) return 'faq';
    return 'unknown';
  };

  const validateStep = (step: PendingLeadStep, value: string): string | null => {
    const cleaned = value.trim();
    if (!cleaned) return 'Este dato es obligatorio para continuar.';

    if (step === 'fullName' && cleaned.length < 5) {
      return 'Por favor ingresa tu nombre completo (mínimo nombre y apellido).';
    }

    if (step === 'email' && !isValidEmail(cleaned)) {
      return 'Ese correo no parece válido. Ejemplo: nombre@empresa.com';
    }

    if (step === 'phone' && !isValidPhone(cleaned)) {
      return 'Ese WhatsApp no parece válido. Incluye código de país. Ejemplo: +584120001234';
    }

    return null;
  };

  const handleLeadFlow = async (value: string): Promise<boolean> => {
    if (!pendingStep) return false;

    const validationError = validateStep(pendingStep, value);
    if (validationError) {
      pushMessage('assistant', validationError);
      return true;
    }

    const updated = { ...leadData, [pendingStep]: value.trim() };
    setLeadData(updated);

    if (pendingStep === 'fullName') {
      setPendingStep('email');
      pushMessage('assistant', 'Perfecto. Ahora indícame tu correo electrónico para enviarte la propuesta.');
      return true;
    }

    if (pendingStep === 'email') {
      setPendingStep('phone');
      pushMessage('assistant', 'Gracias. ¿Cuál es tu número de WhatsApp con código de país?');
      return true;
    }

    if (pendingStep === 'phone') {
      setPendingStep('service');
      pushMessage('assistant', '¿Qué te interesa solicitar: curso, consultoría o ambos?');
      return true;
    }

    if (pendingStep === 'service') {
      setPendingStep('notes');
      pushMessage('assistant', 'Cuéntame brevemente el objetivo, cantidad de participantes y fecha estimada.');
      return true;
    }

    try {
      setIsSubmittingLead(true);
      const savedLead = await submitLead(updated);
      const summary = `✅ Solicitud registrada con ID ${savedLead.id}.\n\nNombre: ${updated.fullName}\nEmail: ${updated.email}\nWhatsApp: ${updated.phone}\nInterés: ${updated.service}\nDetalle: ${updated.notes}\n\nEn breve recibirás una respuesta por los canales indicados.`;
      pushMessage('assistant', summary);
      pushMessage(
        'assistant',
        `Si prefieres acelerar la gestión, también puedes escribir directamente a ${CONTACT_CHANNELS[0].value} o ${CONTACT_CHANNELS[1].value}.`
      );
      setPendingStep(null);
      setLeadData(initialLead);
    } catch (error) {
      pushMessage(
        'assistant',
        'Registré tu solicitud localmente, pero no pude enviarla al webhook. Verifica VITE_LEAD_WEBHOOK_URL y vuelve a intentar.'
      );
    } finally {
      setIsSubmittingLead(false);
    }

    return true;
  };

  const answerByIntent = (intent: UserIntent, value: string): string => {
    if (intent === 'courses') {
      const courseLines = COURSES.map(
        (course) => `• ${course.title} (${course.mode}) — ${course.duration}. ${course.summary}`
      ).join('\n');

      return `Estos son los cursos disponibles actualmente:\n${courseLines}\n\nSi deseas, te ayudo a seleccionar el curso ideal según tu perfil y objetivos.`;
    }

    if (intent === 'consulting') {
      const lines = CONSULTING_SERVICES.map(
        (service) => `• ${service.name}: ${service.description}`
      ).join('\n');

      return `Estas son las consultorías disponibles:\n${lines}\n\nTambién puedo registrar tu necesidad para proponerte un plan a medida.`;
    }

    if (intent === 'contact') {
      const lines = CONTACT_CHANNELS.map(
        (channel) => `• ${channel.label}: ${channel.value}`
      ).join('\n');

      return `Puedes contactar al equipo de ${BRAND.siteName} a través de:\n${lines}\n\nSi quieres, te dejo un mensaje modelo para que lo envíes ahora.`;
    }

    if (intent === 'quote') {
      setPendingStep('fullName');
      return 'Excelente, iniciemos tu solicitud de presupuesto. Para comenzar, indícame tu nombre completo.';
    }

    const faqMatch = normalizedFaq.find((item) => item.matchers.some((matcher) => value.toLowerCase().includes(matcher)));

    if (faqMatch) return `${faqMatch.answer}\n\n¿Deseas que te guíe al siguiente paso?`;

    return 'Puedo ayudarte con cursos, consultorías, contacto, preguntas frecuentes y presupuesto. Escribe por ejemplo: “quiero un curso de IA”, “necesito consultoría” o “solicitar presupuesto”.';
  };

  const onSend = async (preset?: string) => {
    const value = (preset ?? input).trim();
    if (!value || isSubmittingLead) return;

    pushMessage('user', value);
    setInput('');

    if (await handleLeadFlow(value)) return;

    const intent = detectIntent(value);
    const answer = answerByIntent(intent, value);
    pushMessage('assistant', answer);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <section className="w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        <header className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 sm:p-6 flex gap-4 items-center">
          <img
            src="/awi-avatar.svg"
            alt="Avatar de AWI"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-white/80 object-cover bg-white"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blue-50/90">Asistente Virtual</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{BOT_NAME}</h1>
            <p className="text-sm text-blue-50">Chatbot conversacional de {BRAND.siteName}</p>
          </div>
        </header>

        <div className="grid lg:grid-cols-[2fr,1fr] gap-0">
          <div className="p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-800">
            <div className="h-[55vh] overflow-y-auto space-y-4 pr-2">
              {messages.map((message, index) => (
                <article
                  key={`${message.timestamp}-${index}`}
                  className={`max-w-[90%] p-3 rounded-2xl whitespace-pre-line ${
                    message.role === 'assistant'
                      ? 'bg-slate-800 text-slate-100 rounded-tl-sm'
                      : 'ml-auto bg-cyan-600 text-white rounded-tr-sm'
                  }`}
                >
                  {message.text}
                </article>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action}
                  onClick={() => void onSend(action)}
                  className="text-xs sm:text-sm px-3 py-2 rounded-full border border-slate-700 hover:border-cyan-400 hover:text-cyan-300 transition"
                >
                  {action}
                </button>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    void onSend();
                  }
                }}
                placeholder="Escribe tu mensaje aquí..."
                className="flex-1 rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <button
                onClick={() => void onSend()}
                disabled={isSubmittingLead}
                className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-700 disabled:text-slate-300 text-slate-950 font-bold px-5 rounded-xl"
              >
                {isSubmittingLead ? 'Enviando...' : 'Enviar'}
              </button>
            </div>
          </div>

          <aside className="p-4 sm:p-6 bg-slate-900/70">
            <h2 className="font-bold text-lg mb-3">Panel informativo</h2>
            <div className="space-y-4 text-sm text-slate-300">
              <div>
                <h3 className="font-semibold text-slate-100">Qué puede hacer AWI</h3>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Responder preguntas frecuentes.</li>
                  <li>Mostrar cursos disponibles.</li>
                  <li>Explicar consultorías y alcances.</li>
                  <li>Compartir canales de contacto oficiales.</li>
                  <li>Registrar solicitudes y presupuestos con ID.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-slate-100">Activación de leads en producción</h3>
                <p>
                  Define la variable <code>VITE_LEAD_WEBHOOK_URL</code> para enviar cada solicitud a tu CRM,
                  Google Sheets, Make o Zapier.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default App;
