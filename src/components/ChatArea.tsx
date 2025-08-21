import React, { useState, useRef, useEffect } from 'react';
import type { ChatAreaProps } from '../types';
import MessageItem from './MessageItem';
import { validateMessage, sanitizeMessage } from '../utils/messageUtils';
import { formatMessageTime } from '../utils/dateUtils';

const ChatArea: React.FC<ChatAreaProps> = ({
  messages,
  selectedChannel,
  selectedUser,
  draftMessage,
  onDraftChange,
  onSendMessage,
  onLoadMore,
  hasMoreMessages,
  isLoading,
  error
}) => {
  const [unsentMessages, setUnsentMessages] = useState<Array<{ id: string; text: string; error: string; datetime: string; userId: string }>>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);



  const handleSend = async () => {
    const sanitizedMessage = sanitizeMessage(draftMessage);
    if (!validateMessage(sanitizedMessage) || !selectedUser || !selectedChannel) return;
    
    const tempId = Date.now().toString();
    const messageText = sanitizedMessage;
    
    try {
      await onSendMessage();
      // Remove any unsent message with same text if send was successful
      setUnsentMessages(prev => prev.filter(msg => msg.text !== messageText));
    } catch (err) {
      // Add to unsent messages if send failed
      setUnsentMessages(prev => [...prev, {
        id: tempId,
        text: messageText,
        datetime: new Date().toISOString(),
        userId: selectedUser.id,
        error: err instanceof Error ? err.message : 'Failed to send message'
      }]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const retryMessage = async (unsentMessage: { id: string; text: string; error: string; datetime: string; userId: string }) => {
    try {
      // Set the message text to draft
      onDraftChange(unsentMessage.text);
      // Remove from unsent messages
      setUnsentMessages(prev => prev.filter(msg => msg.id !== unsentMessage.id));
      // Try to send the message
      await onSendMessage();
    } catch (err) {
      // If retry fails, add back to unsent messages
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setUnsentMessages(prev => [...prev, {
        ...unsentMessage,
        error: errorMessage
      }]);
    }
  };

  const removeUnsentMessage = (messageId: string) => {
    setUnsentMessages(prev => prev.filter(msg => msg.id !== messageId));
  };

  if (!selectedChannel) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="text-6xl mb-4">💬</div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">Welcome to 1 day chat App</h3>
          <p className="text-gray-600">Please select a channel to start chatting</p>
        </div>
      </div>
    );
  }

  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="text-6xl mb-4">👤</div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">Almost there!</h3>
          <p className="text-gray-600">Please select a user to start chatting</p>
        </div>
      </div>
    );
  }

  return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <div className="selected-user">
            <span>{selectedChannel.name} Channel</span>
          </div>

          {/* Messages Area */}
          <div className="chat-container">
            <ul className="chat-box chatContainerScroll">
              {/* Load More Button - Top (for older messages) */}
              {hasMoreMessages && (
                <li className="chat-left">
                  <button 
                    type="button" 
                    className="btn btn-info"
                    onClick={onLoadMore}
                    disabled={isLoading}
                  >
                    Read More <i className="fa fa-arrow-up"></i>
                  </button>
                </li>
              )}

              {/* Loading indicator for channel change */}
              {isLoading && messages.length === 0 && (
                <li className="chat-left" style={{ textAlign: 'center', padding: '20px' }}>
                  <div className="text-muted">
                    <i className="fa fa-spinner fa-spin"></i> ::: Loading messages...
                  </div>
                </li>
              )}

              {/* Messages - Show all messages in scrollable container */}
              {messages.map((message) => (
                <MessageItem
                  key={message.messageId}
                  message={message}
                  isCurrentUser={message.userId === selectedUser?.id}
                />
              ))}

              {/* Error Display */}
              {error && (
                <li className="chat-left">
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                </li>
              )}

              {/* (Removed duplicate message rendering) */}

              {/* Load More Button - Bottom (for newer messages) */}
              {hasMoreMessages && messages.length > 0 && (
                <li className="chat-left">
                  <button 
                    type="button" 
                    className="btn btn-info"
                    onClick={onLoadMore}
                    disabled={isLoading}
                  >
                    Read More <i className="fa fa-arrow-down"></i>
                  </button>
                </li>
              )}

              {/* Unsent Messages - Display as chat messages with warning */}
              {unsentMessages.map((unsentMsg) => (
                <li key={unsentMsg.id} className="chat-right">
                  <div className="chat-hour">
                    {formatMessageTime(unsentMsg.datetime)} 
                    <span className="fa fa-exclamation-triangle text-danger"></span>
                    <span className="chat-message text-danger">Error</span>
                  </div>
                  <div className="chat-text chat-text-error">
                    {unsentMsg.text}
                    <div className="error-details">
                      <small className="text-danger">{unsentMsg.error}</small>
                      <div className="error-actions mt-2">
                        <button
                          onClick={() => retryMessage(unsentMsg)}
                          className="btn btn-sm btn-primary mr-2"
                        >
                          <i className="fa fa-refresh"></i> Retry
                        </button>
                        <button
                          onClick={() => removeUnsentMessage(unsentMsg.id)}
                          className="btn btn-sm btn-secondary"
                        >
                          <i className="fa fa-times"></i> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="chat-avatar">
                    <div className="avatar-placeholder">{unsentMsg.userId.charAt(0).toUpperCase()}</div>
                    <div className="chat-name">{unsentMsg.userId}</div>
                  </div>
                </li>
              ))}



              {/* Welcome message when no messages */}
              {!isLoading && messages.length === 0 && (
                <li className="chat-left" style={{ textAlign: 'center', padding: '20px' }}>
                  <div className="text-muted">
                    <i className="fa fa-comments"></i> No messages yet. Start the conversation!
                  </div>
                </li>
              )}
            </ul>
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="chat-input">
            <div className="input-group">
              <textarea
                ref={textareaRef}
                value={draftMessage}
                onChange={(e) => onDraftChange(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="form-control"
                rows={2}
                style={{
                  minHeight: '60px',
                  maxHeight: '120px',
                  width: '100%'
                }}
                disabled={!selectedUser}
              />
              <div className="input-group-append">
                <button
                  onClick={handleSend}
                  disabled={!draftMessage.trim() || isLoading || !selectedUser}
                  className="btn btn-primary"
                  type="button"
                >
                  Send Message <i className="fa fa-paper-plane"></i>
                </button>
              </div>
            </div>
            {!selectedUser && (
              <small className="text-muted">Please select a user to send messages</small>
            )}
          </div>
        </div>
      );
};

export default ChatArea;
