/**
 * ALGorith AI Agent Main Entry Point
 */

export * from './aiAgent/types';
export * from './aiAgent/responseFactory';
export * from './aiAgent/responseValidator';
export * from './aiAgent/requestValidator';
export * from './aiAgent/circuitBreaker';
export * from './aiAgent/rateLimiter';
export * from './aiAgent/provider';
export * from './aiAgent/geminiProvider';
export * from './aiAgent/fallbackProvider';
export * from './aiAgent/aiAgentService';

import { ChatMessage } from './aiAgent/types';
import { ResponseFactory } from './aiAgent/responseFactory';

export interface PromptCategoryCard {
  category: string;
  prompt: string;
}

export const V2_CONTEXTUAL_PROMPT_CARDS: PromptCategoryCard[] = [
  { category: 'BUILD', prompt: 'Help me plan a software product.' },
  { category: 'AUTOMATE', prompt: 'How can I automate a repetitive business process?' },
  { category: 'AI', prompt: 'Where could AI help my business?' },
  { category: 'DATA', prompt: 'How can I turn business data into useful insights?' },
  { category: 'ALGorith', prompt: 'What does ALGorith Technologies build?' }
];

export const V2_SUGGESTED_PROMPTS: string[] = [
  'Explore all 5 services',
  'Business Systems & bookings',
  'View packages & pricing',
  'Automate my business',
  'What does ALGorith Technologies build?'
];

export const V2_INITIAL_AGENT_MESSAGE: ChatMessage = {
  id: 'msg-welcome-v2',
  sender: 'agent',
  text: "Hi. I'm ALGorith AI Agent.\n\nWhat are you trying to build, automate or improve?",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  responsePayload: ResponseFactory.createCompanyResponse()
};
