// GraphQL Types based on schema analysis
export type UserId = string;
export type ChannelId = string;

export interface Message {
  messageId: string;
  text: string;
  datetime: string;
  userId: UserId;
}

export interface User {
  id: UserId;
  name: string;
}

export interface Channel {
  id: ChannelId;
  name: string;
}

export const MessageEnum = {
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR'
} as const;

export type MessageEnum = typeof MessageEnum[keyof typeof MessageEnum];

// Application State Types
export interface AppState {
  selectedUser: User | null;
  selectedChannel: Channel | null;
  messages: Message[];
  draftMessage: string;
  isLoading: boolean;
  error: string | null;
  hasMoreMessages: boolean;
}

// Component Props Types
export interface UserSelectorProps {
  users: User[];
  selectedUser: User | null;
  onUserSelect: (user: User) => void;
}

export interface ChannelListProps {
  channels: Channel[];
  selectedChannel: Channel | null;
  onChannelSelect: (channel: Channel) => void;
}

export interface ChatAreaProps {
  messages: Message[];
  selectedChannel: Channel | null;
  selectedUser: User | null;
  draftMessage: string;
  onDraftChange: (message: string) => void;
  onSendMessage: () => void;
  onLoadMore: () => void;
  hasMoreMessages: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface MessageItemProps {
  message: Message;
  isCurrentUser: boolean;
}
