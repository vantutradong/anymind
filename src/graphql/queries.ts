import { gql } from '@apollo/client';

export const FETCH_LATEST_MESSAGES = gql`
  query FetchLatestMessages($channelId: String!) {
    fetchLatestMessages(channelId: $channelId) {
      messageId
      text
      datetime
      userId
    }
  }
`;

export const FETCH_MORE_MESSAGES = gql`
  query FetchMoreMessages($channelId: String!, $messageId: String!) {
    fetchMoreMessages(channelId: $channelId, messageId: $messageId) {
      messageId
      text
      datetime
      userId
    }
  }
`;
