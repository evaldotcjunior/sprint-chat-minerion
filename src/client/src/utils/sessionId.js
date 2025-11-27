import { v4 as uuidv4 } from 'uuid';

const SESSION_KEY = 'sprint_chat_session_id';

/**
 * Get or create a session ID
 * @returns {string} Session ID
 */
export const getSessionId = () => {
  let sessionId = localStorage.getItem(SESSION_KEY);

  if (!sessionId) {
    sessionId = uuidv4();
    localStorage.setItem(SESSION_KEY, sessionId);
  }

  return sessionId;
};

/**
 * Clear current session
 */
export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

/**
 * Check if session exists
 * @returns {boolean}
 */
export const hasSession = () => {
  return !!localStorage.getItem(SESSION_KEY);
};
