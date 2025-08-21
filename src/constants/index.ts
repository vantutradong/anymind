import type { User, Channel } from '../types';

// Mock data for users and channels based on wireframe requirements
export const USERS: User[] = [
  { id: 'Joyse', name: 'Joyse' },
  { id: 'Sam', name: 'Sam' },
  { id: 'Russell', name: 'Russell' }
];

export const CHANNELS: Channel[] = [
  { id: '1', name: 'General' },
  { id: '2', name: 'Technology' },
  { id: '3', name: 'LGTM' }
];

// LocalStorage keys
export const STORAGE_KEYS = {
  DRAFT_MESSAGE: 'chat_draft_message',
  SELECTED_USER: 'chat_selected_user',
  SELECTED_CHANNEL: 'chat_selected_channel'
} as const;
