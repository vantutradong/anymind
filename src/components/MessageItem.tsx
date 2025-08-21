import React from 'react';
import type { MessageItemProps } from '../types';
import { formatMessageTime } from '../utils/dateUtils';

const MessageItem: React.FC<MessageItemProps> = ({ message, isCurrentUser }) => {
  if (isCurrentUser) {
    return (
      <li className="chat-right">
        <div className="chat-hour">
          {formatMessageTime(message.datetime)} 
          <span className="fa fa-check-circle"></span>
          <span className="chat-message">Sent</span>
        </div>
        <div className="chat-text">{message.text}</div>
        <div className="chat-avatar">
          <div className="avatar-placeholder">{message.userId.charAt(0).toUpperCase()}</div>
          <div className="chat-name">{message.userId}</div>
        </div>
      </li>
    );
  }

  return (
    <li className="chat-left">
      <div className="chat-avatar">
        <div className="avatar-placeholder">{message.userId.charAt(0).toUpperCase()}</div>
        <div className="chat-name">{message.userId}</div>
      </div>
      <div className="chat-text">{message.text}</div>
      <div className="chat-hour">{formatMessageTime(message.datetime)}</div>
    </li>
  );
};

export default MessageItem;
