import React from 'react';
import type { ChannelListProps } from '../types';

const ChannelList: React.FC<ChannelListProps> = ({
  channels,
  selectedChannel,
  onChannelSelect
}) => {
  return (
    <div>
      <p>2. Choose your Channel</p>
      <ul className="users">
        {channels.map((channel) => (
          <li 
            key={channel.id} 
            className={`channel ${selectedChannel?.id === channel.id ? 'active-user' : ''}`}
            onClick={() => onChannelSelect(channel)}
            style={{ cursor: 'pointer' }}
          >
            <p className="name-time">
              <span className="name">{channel.name} Channel</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChannelList;
