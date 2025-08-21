import React, { useState, useEffect, useCallback } from 'react';
import { ApolloProvider, useLazyQuery, useMutation } from '@apollo/client';
import { apolloClient } from './graphql/client';
import { FETCH_LATEST_MESSAGES, FETCH_MORE_MESSAGES } from './graphql/queries';
import { POST_MESSAGE } from './graphql/mutations';
import type { User, Channel, Message } from './types';
import { USERS, CHANNELS, STORAGE_KEYS } from './constants';
import { useLocalStorage } from './hooks/useLocalStorage';
import UserSelector from './components/UserSelector';
import ChannelList from './components/ChannelList';
import ChatArea from './components/ChatArea';
import './App.css';

const ChatApp: React.FC = () => {
  // Local storage hooks
  const [draftMessage, setDraftMessage] = useLocalStorage<string>(STORAGE_KEYS.DRAFT_MESSAGE, '');
  const [selectedUser, setSelectedUser] = useLocalStorage<User | null>(STORAGE_KEYS.SELECTED_USER, null);
  const [selectedChannel, setSelectedChannel] = useLocalStorage<Channel | null>(STORAGE_KEYS.SELECTED_CHANNEL, CHANNELS[0]); // Default to General channel

  // Ensure selectedChannel is set on mount
  useEffect(() => {
    console.log('Checking selectedChannel:', selectedChannel);
    if (!selectedChannel) {
      console.log('No selectedChannel found, setting to default:', CHANNELS[0]);
      setSelectedChannel(CHANNELS[0]);
    } else {
      console.log('SelectedChannel is set:', selectedChannel);
    }
  }, [selectedChannel, setSelectedChannel]);

  // App state
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMoreMessages, setHasMoreMessages] = useState(true);

  // GraphQL hooks (lazy)
  const [fetchLatestMessages, { data: latestData, error: latestError }] = useLazyQuery(
    FETCH_LATEST_MESSAGES,
    { fetchPolicy: 'no-cache', errorPolicy: 'all' }
  );

  const [fetchMoreMessages, { data: moreData, error: moreError }] = useLazyQuery(
    FETCH_MORE_MESSAGES,
    { fetchPolicy: 'no-cache', errorPolicy: 'all' }
  );

  // React to latestData / errors
  useEffect(() => {
    if (latestData?.fetchLatestMessages) {
      const sortedMessages = latestData.fetchLatestMessages
        .slice()
        .sort((a: Message, b: Message) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
      setMessages(sortedMessages);
      setHasMoreMessages(sortedMessages.length >= 10);
      setIsLoading(false);
      setError(null);
    }
    if (latestError) {
      setError(latestError.message);
      setIsLoading(false);
    }
  }, [latestData, latestError]);

  // React to moreData / errors
  useEffect(() => {
    if (moreData?.fetchMoreMessages) {
      const sortedNewMessages = moreData.fetchMoreMessages
        .slice()
        .sort((a: Message, b: Message) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
      setMessages(prev => [...sortedNewMessages, ...prev]);
      setHasMoreMessages(sortedNewMessages.length >= 10);
      setIsLoading(false);
      setError(null);
    }
    if (moreError) {
      setError(moreError.message);
      setIsLoading(false);
    }
  }, [moreData, moreError]);

  const [postMessage] = useMutation(POST_MESSAGE, {
    onCompleted: (data) => {
      if (data.postMessage) {
        setMessages(prev => {
          const newMessages = [...prev, data.postMessage];
          // New messages should be added to the end, maintain oldest first order
          return newMessages.sort((a: Message, b: Message) => 
            new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
          );
        });
        setDraftMessage('');
        setError(null);
      }
    },
    onError: (err) => {
      throw new Error(err.message);
    }
  });

  // Load messages when channel changes or component mounts
  useEffect(() => {
    console.log('Channel effect triggered:', selectedChannel);
    if (selectedChannel) {
      console.log('Fetching messages for channel:', selectedChannel.id);
      setIsLoading(true);
      setMessages([]);
      setError(null);
      setHasMoreMessages(true); // Reset hasMoreMessages for new channel
      
      // Fetch data immediately
      fetchLatestMessages({
        variables: { channelId: selectedChannel.id },
        fetchPolicy: 'no-cache'
      });
    }
  }, [selectedChannel?.id, fetchLatestMessages]); // Only trigger when channel ID changes

  // Polling for new messages every 3 seconds (start after initial load)
  useEffect(() => {
    if (!selectedChannel) return;

    // Wait 3 seconds before starting polling to avoid immediate duplicate fetch
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        fetchLatestMessages({
          variables: { channelId: selectedChannel.id },
          fetchPolicy: 'no-cache'
        });
      }, 3000); // Poll every 3 seconds

      // store interval cleanup in outer scope
      pollRef.current = interval as unknown as number;
    }, 3000);
    timeoutRef.current = timeout as unknown as number;

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [selectedChannel, fetchLatestMessages]);

  // refs to manage timeouts/intervals
  const timeoutRef = React.useRef<number | null>(null);
  const pollRef = React.useRef<number | null>(null);

  const handleUserSelect = useCallback((user: User) => {
    setSelectedUser(user);
  }, [setSelectedUser]);

  const handleChannelSelect = useCallback((channel: Channel) => {
    setSelectedChannel(channel);
  }, [setSelectedChannel]);

  const handleDraftChange = useCallback((message: string) => {
    setDraftMessage(message);
  }, [setDraftMessage]);

  const handleSendMessage = useCallback(async () => {
    if (!draftMessage.trim() || !selectedUser || !selectedChannel) return;

    await postMessage({
      variables: {
        channelId: selectedChannel.id,
        text: draftMessage.trim(),
        userId: selectedUser.id
      }
    });
  }, [draftMessage, selectedUser, selectedChannel, postMessage]);

  const handleLoadMore = useCallback(() => {
    if (!selectedChannel || messages.length === 0 || isLoading) return;

    setIsLoading(true);
    const oldestMessage = messages[0];
    
    // Check if messageId exists
    if (!oldestMessage || !oldestMessage.messageId) {
      setError('Cannot load more messages: invalid message ID');
      setIsLoading(false);
      return;
    }

    fetchMoreMessages({
      variables: {
        channelId: selectedChannel.id,
        messageId: oldestMessage.messageId
      },
      fetchPolicy: 'no-cache'
    });
  }, [selectedChannel, messages, isLoading, fetchMoreMessages]);

  return (
    <div className="container">
      {/* Page Title */}
      <div className="page-title">
        <div className="row gutters">
          <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-12">
            <h5 className="title">1 day chat App</h5>
            <p>All messages will be deleted at every 00:00 UTC</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-wrapper">
        <div className="row gutters">
          <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="card m-0">
              <div className="row no-gutters">
                {/* Left Sidebar - col-4 */}
                <div className="col-xl-4 col-lg-4 col-md-4 col-sm-3 col-3">
                  <div className="users-container">
                    <UserSelector
                      users={USERS}
                      selectedUser={selectedUser}
                      onUserSelect={handleUserSelect}
                    />
                    <ChannelList
                      channels={CHANNELS}
                      selectedChannel={selectedChannel}
                      onChannelSelect={handleChannelSelect}
                    />
                  </div>
                </div>

                {/* Right Side - Chat Area - col-8 */}
                <div className="col-xl-8 col-lg-8 col-md-8 col-sm-9 col-9">
                  <ChatArea
                    messages={messages}
                    selectedChannel={selectedChannel}
                    selectedUser={selectedUser}
                    draftMessage={draftMessage}
                    onDraftChange={handleDraftChange}
                    onSendMessage={handleSendMessage}
                    onLoadMore={handleLoadMore}
                    hasMoreMessages={hasMoreMessages}
                    isLoading={isLoading}
                    error={error}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <ChatApp />
    </ApolloProvider>
  );
}

export default App;