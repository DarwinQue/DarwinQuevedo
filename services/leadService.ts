import type { LeadForm } from '../chatbotConfig';

export type LeadRecord = LeadForm & {
  id: string;
  createdAt: string;
  source: 'chat-awi';
};

const STORAGE_KEY = 'awi_leads';

const generateId = () => `LEAD-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

export const saveLeadLocally = (lead: LeadForm): LeadRecord => {
  const record: LeadRecord = {
    ...lead,
    id: generateId(),
    createdAt: new Date().toISOString(),
    source: 'chat-awi',
  };

  const current = localStorage.getItem(STORAGE_KEY);
  const leads: LeadRecord[] = current ? JSON.parse(current) : [];
  leads.unshift(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));

  return record;
};

export const submitLead = async (lead: LeadForm): Promise<LeadRecord> => {
  const localRecord = saveLeadLocally(lead);
  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL;
  const apiToken = import.meta.env.VITE_AWI_API_TOKEN;

  if (!webhookUrl) {
    return localRecord;
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(apiToken ? { 'X-AWI-Token': apiToken } : {}),
    },
    body: JSON.stringify(localRecord),
  });

  if (!response.ok) {
    throw new Error('No se pudo enviar el lead al webhook.');
  }

  return localRecord;
};
