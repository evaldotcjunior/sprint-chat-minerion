import { API_CONFIG } from '../utils/constants';
import { getSessionId } from '../utils/sessionId';

/**
 * Send a message to the n8n webhook
 * @param {string} message - User message
 * @param {string} team - Team identifier ('dev' or 'support')
 * @returns {Promise<string>} Bot response
 */
export const sendMessage = async (message, team = 'dev') => {
  const sessionId = getSessionId();

  try {
    const response = await fetch(`${API_CONFIG.baseURL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chatInput: message,
        sessionId: sessionId,
        team: team
      }),
      signal: AbortSignal.timeout(API_CONFIG.timeout) // 90s para queries complexas
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // n8n response format: { output: "response text" }
    if (!data.output) {
      throw new Error('Invalid response format from server');
    }

    return data.output;
  } catch (error) {
    console.error('API Error:', error);

    if (error.name === 'TimeoutError') {
      throw new Error('A requisição demorou muito. Por favor, tente novamente.');
    }

    if (error.message.includes('Failed to fetch')) {
      throw new Error('Não foi possível conectar ao servidor. Verifique sua conexão.');
    }

    throw error;
  }
};

/**
 * Health check endpoint
 * @returns {Promise<boolean>}
 */
export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}/health`);
    return response.ok;
  } catch (error) {
    console.error('Health check failed:', error);
    return false;
  }
};
