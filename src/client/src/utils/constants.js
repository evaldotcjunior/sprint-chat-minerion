/**
 * Quick action buttons for the chat
 */
export const QUICK_ACTIONS = [
  {
    id: 'tasks-by-dev',
    label: 'Tarefas por desenvolvedor',
    question: 'Me mostre as tarefas por desenvolvedor'
  },
  {
    id: 'sprint-status',
    label: 'Status das sprints',
    question: 'Me mostre um resumo detalhado do status de todas as sprints em andamento?'
  },
  {
    id: 'delayed-tasks',
    label: 'Tarefas atrasadas',
    question: 'Quais são as tarefas atrasadas?'
  },
  {
    id: 'metrics',
    label: 'Análises e métricas',
    question: 'Me mostre análises e métricas das sprints'
  }
];

/**
 * Welcome message
 */
export const WELCOME_MESSAGE = {
  id: 'welcome',
  type: 'bot',
  content: `Olá! 👋 Sou o **Sprint Assistant**.

Pergunte-me sobre:
- Tarefas por desenvolvedor
- Status das sprints
- Tarefas atrasadas
- Análises e métricas

Como posso ajudar?`,
  timestamp: new Date().toISOString()
};

/**
 * API Configuration
 */
export const API_CONFIG = {
  // In development, Vite proxy will redirect /api to localhost:3000
  // In production, it will use the same host
  baseURL: '/api',
  timeout: 180000, // 180 seconds (3 minutos para queries muito complexas do n8n)
};

/**
 * Message types
 */
export const MESSAGE_TYPES = {
  USER: 'user',
  BOT: 'bot',
  SYSTEM: 'system',
  ERROR: 'error'
};
