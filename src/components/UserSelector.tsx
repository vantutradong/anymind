import React from 'react';
import type { UserSelectorProps } from '../types';

const UserSelector: React.FC<UserSelectorProps> = ({
  users,
  selectedUser,
  onUserSelect
}) => {
  return (
    <div className="form-group">
      <label htmlFor="exampleFormControlSelect1">1. Choose your user</label>
      <select 
        className="form-control" 
        id="exampleFormControlSelect1"
        value={selectedUser?.id || ''}
        onChange={(e) => {
          const user = users.find(u => u.id === e.target.value);
          if (user) onUserSelect(user);
        }}
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default UserSelector;
