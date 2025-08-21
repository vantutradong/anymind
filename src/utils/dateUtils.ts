/**
 * Utility functions for date formatting in the chat application
 */

export const formatMessageTime = (datetime: string): string => {
  try {
    const date = new Date(datetime);
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

export const formatMessageDate = (datetime: string): string => {
  try {
    const date = new Date(datetime);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

export const isToday = (datetime: string): boolean => {
  try {
    const date = new Date(datetime);
    const today = new Date();
    return date.toDateString() === today.toDateString();
  } catch {
    return false;
  }
};
