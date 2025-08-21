/**
 * Utility functions for message handling
 */

export const sanitizeMessage = (message: string): string => {
  return message.trim().replace(/\s+/g, ' ');
};

export const validateMessage = (message: string): boolean => {
  const sanitized = sanitizeMessage(message);
  return sanitized.length > 0 && sanitized.length <= 1000; // Max 1000 characters
};

export const getMessagePreview = (message: string, maxLength: number = 50): string => {
  if (message.length <= maxLength) return message;
  return message.substring(0, maxLength) + '...';
};

export const detectUrls = (text: string): string[] => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.match(urlRegex) || [];
};

export const generateTempMessageId = (): string => {
  return `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
