import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface ConversationParticipant_Key {
  userId: UUIDString;
  conversationId: UUIDString;
  __typename?: 'ConversationParticipant_Key';
}

export interface Conversation_Key {
  id: UUIDString;
  __typename?: 'Conversation_Key';
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  displayName: string;
  email: string;
  username: string;
}

export interface Friendship_Key {
  initiatorId: UUIDString;
  recipientId: UUIDString;
  __typename?: 'Friendship_Key';
}

export interface GetUserData {
  user?: {
    id: UUIDString;
    displayName: string;
    email: string;
    profilePictureUrl?: string | null;
    status?: string | null;
    username: string;
    createdAt: TimestampString;
  } & User_Key;
}

export interface ListConversationsData {
  conversations: ({
    id: UUIDString;
    createdAt: TimestampString;
    description?: string | null;
    lastMessageTimestamp?: TimestampString | null;
    name?: string | null;
    type: string;
  } & Conversation_Key)[];
}

export interface MessageReadBy_Key {
  messageId: UUIDString;
  readerId: UUIDString;
  __typename?: 'MessageReadBy_Key';
}

export interface Message_Key {
  id: UUIDString;
  __typename?: 'Message_Key';
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  displayName?: string | null;
  email?: string | null;
  profilePictureUrl?: string | null;
  status?: string | null;
  username?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect): QueryPromise<GetUserData, undefined>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface ListConversationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListConversationsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListConversationsData, undefined>;
  operationName: string;
}
export const listConversationsRef: ListConversationsRef;

export function listConversations(): QueryPromise<ListConversationsData, undefined>;
export function listConversations(dc: DataConnect): QueryPromise<ListConversationsData, undefined>;

