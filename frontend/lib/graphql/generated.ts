/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { gql } from '@apollo/client';
import * as ApolloReactCommon from './ApolloCompat';
import * as ApolloReactHooks from './ApolloCompat';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigDecimal: { input: unknown; output: unknown; }
  BigInteger: { input: unknown; output: unknown; }
  Date: { input: unknown; output: unknown; }
  DateTime: { input: unknown; output: unknown; }
};

export type Collaboration = {
  __typename?: 'Collaboration';
  collaborationState?: Maybe<CollaborationState>;
  collaborationType?: Maybe<CollaborationType>;
  id?: Maybe<Scalars['String']['output']>;
  user?: Maybe<User>;
};

export type CollaborationCreateDtoInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};

export type CollaborationDto = {
  __typename?: 'CollaborationDTO';
  collaborationState?: Maybe<CollaborationState>;
  collaborationType?: Maybe<CollaborationType>;
  id?: Maybe<Scalars['String']['output']>;
  owner?: Maybe<UserMinimalDto>;
  shotlist?: Maybe<Shotlist>;
  user?: Maybe<UserDto>;
};

export type CollaborationEditDtoInput = {
  collaborationState?: InputMaybe<CollaborationState>;
  collaborationType?: InputMaybe<CollaborationType>;
  id?: InputMaybe<Scalars['String']['input']>;
};

export type CollaborationPayload = {
  __typename?: 'CollaborationPayload';
  type?: Maybe<CollaborationType>;
  userId?: Maybe<Scalars['String']['output']>;
};

export enum CollaborationState {
  Accepted = 'ACCEPTED',
  Declined = 'DECLINED',
  Pending = 'PENDING'
}

export enum CollaborationType {
  Comment = 'COMMENT',
  Edit = 'EDIT',
  View = 'VIEW'
}

export type Comment = {
  __typename?: 'Comment';
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** ISO-8601 */
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  isArchived: Scalars['Boolean']['output'];
  isEdited: Scalars['Boolean']['output'];
  owner?: Maybe<User>;
  shot?: Maybe<Shot>;
  text?: Maybe<Scalars['String']['output']>;
};

export type CommentCreateDtoInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  shotId?: InputMaybe<Scalars['String']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
};

export type CommentDto = {
  __typename?: 'CommentDTO';
  archived?: Maybe<Scalars['Boolean']['output']>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  edited?: Maybe<Scalars['Boolean']['output']>;
  /** ISO-8601 */
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  owner?: Maybe<UserMinimalDto>;
  sceneId?: Maybe<Scalars['String']['output']>;
  shotId?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
};

export type CommentEditDtoInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  isArchived?: InputMaybe<Scalars['Boolean']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
};

export type CommentPayload = {
  __typename?: 'CommentPayload';
  comment?: Maybe<CommentDto>;
};

export type EmptyPayload = {
  __typename?: 'EmptyPayload';
  success: Scalars['Boolean']['output'];
};

/** Mutation root */
export type Mutation = {
  __typename?: 'Mutation';
  acceptOrDeclineCollaboration?: Maybe<CollaborationDto>;
  addCollaboration?: Maybe<Array<Maybe<CollaborationDto>>>;
  addComment?: Maybe<CommentDto>;
  adminUpdateUser?: Maybe<UserDto>;
  createScene?: Maybe<SceneDto>;
  createSceneAttributeDefinition?: Maybe<SceneAttributeDefinitionBaseDto>;
  createSceneAttributeTemplate?: Maybe<SceneAttributeTemplateBaseDto>;
  createSceneSelectAttributeOption?: Maybe<SceneSelectAttributeOptionDefinition>;
  createSceneSelectAttributeOptionTemplate?: Maybe<SceneSelectAttributeOptionTemplate>;
  createShot?: Maybe<ShotDto>;
  createShotAttributeDefinition?: Maybe<ShotAttributeDefinitionBaseDto>;
  createShotAttributeTemplate?: Maybe<ShotAttributeTemplateBaseDto>;
  createShotSelectAttributeOption?: Maybe<ShotSelectAttributeOptionDefinition>;
  createShotSelectAttributeOptionTemplate?: Maybe<ShotSelectAttributeOptionTemplate>;
  createShotlist?: Maybe<ShotlistDto>;
  createTemplate?: Maybe<TemplateDto>;
  deleteCollaboration?: Maybe<CollaborationDto>;
  deleteScene?: Maybe<SceneDto>;
  deleteSceneAttributeDefinition?: Maybe<SceneAttributeDefinitionBaseDto>;
  deleteSceneAttributeTemplate?: Maybe<SceneAttributeTemplateBaseDto>;
  deleteSceneSelectAttributeOption?: Maybe<SceneSelectAttributeOptionDefinition>;
  deleteSceneSelectAttributeOptionTemplate?: Maybe<SceneSelectAttributeOptionTemplate>;
  deleteShot?: Maybe<ShotDto>;
  deleteShotAttributeDefinition?: Maybe<ShotAttributeDefinitionBaseDto>;
  deleteShotAttributeTemplate?: Maybe<ShotAttributeTemplateBaseDto>;
  deleteShotSelectAttributeOption?: Maybe<ShotSelectAttributeOptionDefinition>;
  deleteShotSelectAttributeOptionTemplate?: Maybe<ShotSelectAttributeOptionTemplate>;
  deleteShotlist?: Maybe<ShotlistDto>;
  deleteTemplate?: Maybe<TemplateDto>;
  deleteUser?: Maybe<UserDto>;
  editCollaboration?: Maybe<CollaborationDto>;
  howDidYourHearReason?: Maybe<UserDto>;
  leaveCollaboration?: Maybe<CollaborationDto>;
  refreshCollaboration?: Maybe<CollaborationDto>;
  syncShotlistCellSelected: Scalars['Boolean']['output'];
  syncShotlistOptionsUpdated: Scalars['Boolean']['output'];
  syncShotlistSceneAttributeSelected: Scalars['Boolean']['output'];
  syncShotlistSceneSelected: Scalars['Boolean']['output'];
  triggerPasswordReset?: Maybe<Scalars['String']['output']>;
  updateComment?: Maybe<CommentDto>;
  updateScene?: Maybe<SceneDto>;
  updateSceneAttribute?: Maybe<SceneAttributeBaseDto>;
  updateSceneAttributeDefinition?: Maybe<SceneAttributeDefinitionBaseDto>;
  updateSceneAttributeTemplate?: Maybe<SceneAttributeTemplateBaseDto>;
  updateSceneSelectAttributeOption?: Maybe<SceneSelectAttributeOptionDefinition>;
  updateSceneSelectAttributeOptionTemplate?: Maybe<SceneSelectAttributeOptionTemplate>;
  updateShot?: Maybe<ShotDto>;
  updateShotAttribute?: Maybe<ShotAttributeBaseDto>;
  updateShotAttributeDefinition?: Maybe<ShotAttributeDefinitionBaseDto>;
  updateShotAttributeTemplate?: Maybe<ShotAttributeTemplateBaseDto>;
  updateShotSelectAttributeOption?: Maybe<ShotSelectAttributeOptionDefinition>;
  updateShotSelectAttributeOptionTemplate?: Maybe<ShotSelectAttributeOptionTemplate>;
  updateShotlist?: Maybe<ShotlistDto>;
  updateShotlistAsOwner?: Maybe<ShotlistDto>;
  updateTemplate?: Maybe<TemplateDto>;
  updateUser?: Maybe<UserDto>;
  updateUserBlocking?: Maybe<UserDto>;
};


/** Mutation root */
export type MutationAcceptOrDeclineCollaborationArgs = {
  editDTO?: InputMaybe<CollaborationEditDtoInput>;
};


/** Mutation root */
export type MutationAddCollaborationArgs = {
  createDTO?: InputMaybe<CollaborationCreateDtoInput>;
};


/** Mutation root */
export type MutationAddCommentArgs = {
  createDTO?: InputMaybe<CommentCreateDtoInput>;
};


/** Mutation root */
export type MutationAdminUpdateUserArgs = {
  updateDTO?: InputMaybe<UserAdminUpdateDtoInput>;
};


/** Mutation root */
export type MutationCreateSceneArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationCreateSceneAttributeDefinitionArgs = {
  createDTO?: InputMaybe<SceneAttributeDefinitionCreateDtoInput>;
};


/** Mutation root */
export type MutationCreateSceneAttributeTemplateArgs = {
  createDTO?: InputMaybe<SceneAttributeTemplateCreateDtoInput>;
};


/** Mutation root */
export type MutationCreateSceneSelectAttributeOptionArgs = {
  createDTO?: InputMaybe<SceneSelectAttributeOptionCreateDtoInput>;
};


/** Mutation root */
export type MutationCreateSceneSelectAttributeOptionTemplateArgs = {
  attributeTemplateId?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationCreateShotArgs = {
  sceneId?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationCreateShotAttributeDefinitionArgs = {
  createDTO?: InputMaybe<ShotAttributeDefinitionCreateDtoInput>;
};


/** Mutation root */
export type MutationCreateShotAttributeTemplateArgs = {
  createDTO?: InputMaybe<ShotAttributeTemplateCreateDtoInput>;
};


/** Mutation root */
export type MutationCreateShotSelectAttributeOptionArgs = {
  createDTO?: InputMaybe<ShotSelectAttributeOptionCreateDtoInput>;
};


/** Mutation root */
export type MutationCreateShotSelectAttributeOptionTemplateArgs = {
  attributeTemplateId?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationCreateShotlistArgs = {
  createDTO?: InputMaybe<ShotlistCreateDtoInput>;
};


/** Mutation root */
export type MutationCreateTemplateArgs = {
  createDTO?: InputMaybe<TemplateCreateDtoInput>;
};


/** Mutation root */
export type MutationDeleteCollaborationArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationDeleteSceneArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationDeleteSceneAttributeDefinitionArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationDeleteSceneAttributeTemplateArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationDeleteSceneSelectAttributeOptionArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationDeleteSceneSelectAttributeOptionTemplateArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationDeleteShotArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationDeleteShotAttributeDefinitionArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationDeleteShotAttributeTemplateArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationDeleteShotSelectAttributeOptionArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationDeleteShotSelectAttributeOptionTemplateArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Mutation root */
export type MutationDeleteShotlistArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationDeleteTemplateArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationEditCollaborationArgs = {
  editDTO?: InputMaybe<CollaborationEditDtoInput>;
};


/** Mutation root */
export type MutationHowDidYourHearReasonArgs = {
  reason?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationLeaveCollaborationArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationRefreshCollaborationArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationSyncShotlistCellSelectedArgs = {
  payload?: InputMaybe<SelectedCellPayloadInput>;
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationSyncShotlistOptionsUpdatedArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationSyncShotlistSceneAttributeSelectedArgs = {
  payload?: InputMaybe<SelectedSceneAttributePayloadInput>;
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationSyncShotlistSceneSelectedArgs = {
  payload?: InputMaybe<SelectedScenePayloadInput>;
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Mutation root */
export type MutationUpdateCommentArgs = {
  updateDTO?: InputMaybe<CommentEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateSceneArgs = {
  editDTO?: InputMaybe<SceneEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateSceneAttributeArgs = {
  editDTO?: InputMaybe<SceneAttributeEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateSceneAttributeDefinitionArgs = {
  editDTO?: InputMaybe<SceneAttributeDefinitionEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateSceneAttributeTemplateArgs = {
  editDTO?: InputMaybe<SceneAttributeTemplateEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateSceneSelectAttributeOptionArgs = {
  editDTO?: InputMaybe<SceneSelectAttributeOptionEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateSceneSelectAttributeOptionTemplateArgs = {
  editDTO?: InputMaybe<SceneSelectAttributeOptionTemplateEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateShotArgs = {
  editDTO?: InputMaybe<ShotEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateShotAttributeArgs = {
  editDTO?: InputMaybe<ShotAttributeEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateShotAttributeDefinitionArgs = {
  editDTO?: InputMaybe<ShotAttributeDefinitionEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateShotAttributeTemplateArgs = {
  editDTO?: InputMaybe<ShotAttributeTemplateEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateShotSelectAttributeOptionArgs = {
  editDTO?: InputMaybe<ShotSelectAttributeOptionEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateShotSelectAttributeOptionTemplateArgs = {
  editDTO?: InputMaybe<ShotSelectAttributeOptionTemplateEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateShotlistArgs = {
  editDTO?: InputMaybe<ShotlistEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateShotlistAsOwnerArgs = {
  editDTO?: InputMaybe<ShotlistEditAsOwnerDtoInput>;
};


/** Mutation root */
export type MutationUpdateTemplateArgs = {
  editDTO?: InputMaybe<TemplateEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateUserArgs = {
  editDTO?: InputMaybe<UserEditDtoInput>;
};


/** Mutation root */
export type MutationUpdateUserBlockingArgs = {
  blockDTO?: InputMaybe<UserBlockDtoInput>;
};

export type PresentCollaborator = {
  __typename?: 'PresentCollaborator';
  /** ISO-8601 */
  joinedAt?: Maybe<Scalars['DateTime']['output']>;
  selectedSceneId?: Maybe<Scalars['String']['output']>;
  user?: Maybe<UserMinimalDto>;
};

export type PresentCollaboratorsPayload = {
  __typename?: 'PresentCollaboratorsPayload';
  collaborators?: Maybe<Array<Maybe<PresentCollaborator>>>;
};

/** Query root */
export type Query = {
  __typename?: 'Query';
  allShotlists?: Maybe<Array<Maybe<ShotlistDto>>>;
  allTemplates?: Maybe<Array<Maybe<TemplateDto>>>;
  archivedComments?: Maybe<Array<Maybe<CommentDto>>>;
  archivedShotlists?: Maybe<ShotlistCollection>;
  comments?: Maybe<Array<Maybe<CommentDto>>>;
  currentUser?: Maybe<UserDto>;
  pendingCollaborations?: Maybe<Array<Maybe<CollaborationDto>>>;
  recentActiveUserStats?: Maybe<StatCounts>;
  recentCreatedShotlistStats?: Maybe<StatCounts>;
  recentCreatedUserStats?: Maybe<StatCounts>;
  sceneAttributeDefinitions?: Maybe<Array<Maybe<SceneAttributeDefinitionBaseDto>>>;
  sceneSelectAttributeOptions?: Maybe<Array<Maybe<SceneSelectAttributeOptionDefinition>>>;
  scenes?: Maybe<Array<Maybe<SceneDto>>>;
  searchSceneSelectAttributeOptions?: Maybe<Array<Maybe<SceneSelectAttributeOptionDefinition>>>;
  searchShotSelectAttributeOptions?: Maybe<Array<Maybe<ShotSelectAttributeOptionDefinition>>>;
  shotAttributeDefinitions?: Maybe<Array<Maybe<ShotAttributeDefinitionBaseDto>>>;
  shotSelectAttributeOptions?: Maybe<Array<Maybe<ShotSelectAttributeOptionDefinition>>>;
  shotlist?: Maybe<ShotlistDto>;
  shotlistCollaborationType?: Maybe<CollaborationType>;
  shotlists?: Maybe<ShotlistCollection>;
  shots?: Maybe<Array<Maybe<ShotDto>>>;
  template?: Maybe<TemplateDto>;
  templates?: Maybe<Array<Maybe<TemplateDto>>>;
  users?: Maybe<Array<Maybe<UserDto>>>;
};


/** Query root */
export type QueryArchivedCommentsArgs = {
  shotId?: InputMaybe<Scalars['String']['input']>;
};


/** Query root */
export type QueryCommentsArgs = {
  shotId?: InputMaybe<Scalars['String']['input']>;
};


/** Query root */
export type QuerySceneAttributeDefinitionsArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Query root */
export type QuerySceneSelectAttributeOptionsArgs = {
  attributeDefinitionId?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Query root */
export type QueryScenesArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Query root */
export type QuerySearchSceneSelectAttributeOptionsArgs = {
  searchDTO?: InputMaybe<SceneSelectAttributeOptionSearchDtoInput>;
};


/** Query root */
export type QuerySearchShotSelectAttributeOptionsArgs = {
  searchDTO?: InputMaybe<ShotSelectAttributeOptionSearchDtoInput>;
};


/** Query root */
export type QueryShotAttributeDefinitionsArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Query root */
export type QueryShotSelectAttributeOptionsArgs = {
  attributeDefinitionId?: InputMaybe<Scalars['BigInteger']['input']>;
};


/** Query root */
export type QueryShotlistArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


/** Query root */
export type QueryShotlistCollaborationTypeArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


/** Query root */
export type QueryShotsArgs = {
  sceneId?: InputMaybe<Scalars['String']['input']>;
};


/** Query root */
export type QueryTemplateArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};

export type Scene = {
  __typename?: 'Scene';
  attributes?: Maybe<Array<Maybe<SceneAttributeBase>>>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
  shots?: Maybe<Array<Maybe<Shot>>>;
};

export type SceneAttributeBase = {
  __typename?: 'SceneAttributeBase';
  definition?: Maybe<SceneAttributeDefinitionBase>;
  id?: Maybe<Scalars['BigInteger']['output']>;
};

export type SceneAttributeBaseDto = {
  definition?: Maybe<SceneAttributeDefinitionBaseDto>;
  id?: Maybe<Scalars['BigInteger']['output']>;
};

export type SceneAttributeDefinitionBase = {
  __typename?: 'SceneAttributeDefinitionBase';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type SceneAttributeDefinitionBaseDto = {
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type SceneAttributeDefinitionCreateDtoInput = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<SceneAttributeType>;
};

export type SceneAttributeDefinitionEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
};

export type SceneAttributeEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  multiSelectValue?: InputMaybe<Array<InputMaybe<Scalars['BigInteger']['input']>>>;
  singleSelectValue?: InputMaybe<Scalars['BigInteger']['input']>;
  textValue?: InputMaybe<Scalars['String']['input']>;
};

export type SceneAttributePayload = {
  __typename?: 'SceneAttributePayload';
  attribute?: Maybe<SceneAttributeBaseDto>;
};

export type SceneAttributeTemplateBase = {
  __typename?: 'SceneAttributeTemplateBase';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
  template?: Maybe<Template>;
};

export type SceneAttributeTemplateBaseDto = {
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type SceneAttributeTemplateCreateDtoInput = {
  templateId?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<SceneAttributeType>;
};

export type SceneAttributeTemplateEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
};

export enum SceneAttributeType {
  SceneMultiSelectAttribute = 'SceneMultiSelectAttribute',
  SceneSingleSelectAttribute = 'SceneSingleSelectAttribute',
  SceneTextAttribute = 'SceneTextAttribute'
}

export type SceneDto = {
  __typename?: 'SceneDTO';
  attributes?: Maybe<Array<Maybe<SceneAttributeBaseDto>>>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
  shotCount: Scalars['Int']['output'];
  shots?: Maybe<Array<Maybe<ShotDto>>>;
};

export type SceneEditDtoInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  position: Scalars['Int']['input'];
};

export type SceneMultiSelectAttributeDto = SceneAttributeBaseDto & {
  __typename?: 'SceneMultiSelectAttributeDTO';
  definition?: Maybe<SceneAttributeDefinitionBaseDto>;
  id?: Maybe<Scalars['BigInteger']['output']>;
  multiSelectValue?: Maybe<Array<Maybe<SceneSelectAttributeOptionDefinition>>>;
};

export type SceneMultiSelectAttributeDefinitionDto = SceneAttributeDefinitionBaseDto & {
  __typename?: 'SceneMultiSelectAttributeDefinitionDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Maybe<SceneSelectAttributeOptionDefinition>>>;
  position: Scalars['Int']['output'];
};

export type SceneMultiSelectAttributeTemplateDto = SceneAttributeTemplateBaseDto & {
  __typename?: 'SceneMultiSelectAttributeTemplateDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Maybe<SceneSelectAttributeOptionTemplate>>>;
  position: Scalars['Int']['output'];
};

export type ScenePayload = {
  __typename?: 'ScenePayload';
  scene?: Maybe<SceneDto>;
};

export type SceneSelectAttributeOptionCreateDtoInput = {
  attributeDefinitionId?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type SceneSelectAttributeOptionDefinition = {
  __typename?: 'SceneSelectAttributeOptionDefinition';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sceneAttributeDefinition?: Maybe<SceneAttributeDefinitionBase>;
};

export type SceneSelectAttributeOptionEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type SceneSelectAttributeOptionSearchDtoInput = {
  sceneAttributeDefinitionId?: InputMaybe<Scalars['BigInteger']['input']>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
};

export type SceneSelectAttributeOptionTemplate = {
  __typename?: 'SceneSelectAttributeOptionTemplate';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sceneAttributeTemplate?: Maybe<SceneAttributeTemplateBase>;
};

export type SceneSelectAttributeOptionTemplateEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type SceneSelectOptionPayload = {
  __typename?: 'SceneSelectOptionPayload';
  optionDefinition?: Maybe<SceneSelectAttributeOptionDefinition>;
};

export type SceneSingleSelectAttributeDto = SceneAttributeBaseDto & {
  __typename?: 'SceneSingleSelectAttributeDTO';
  definition?: Maybe<SceneAttributeDefinitionBaseDto>;
  id?: Maybe<Scalars['BigInteger']['output']>;
  singleSelectValue?: Maybe<SceneSelectAttributeOptionDefinition>;
};

export type SceneSingleSelectAttributeDefinitionDto = SceneAttributeDefinitionBaseDto & {
  __typename?: 'SceneSingleSelectAttributeDefinitionDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Maybe<SceneSelectAttributeOptionDefinition>>>;
  position: Scalars['Int']['output'];
};

export type SceneSingleSelectAttributeTemplateDto = SceneAttributeTemplateBaseDto & {
  __typename?: 'SceneSingleSelectAttributeTemplateDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Maybe<SceneSelectAttributeOptionTemplate>>>;
  position: Scalars['Int']['output'];
};

export type SceneTextAttributeDto = SceneAttributeBaseDto & {
  __typename?: 'SceneTextAttributeDTO';
  definition?: Maybe<SceneAttributeDefinitionBaseDto>;
  id?: Maybe<Scalars['BigInteger']['output']>;
  textValue?: Maybe<Scalars['String']['output']>;
};

export type SceneTextAttributeDefinitionDto = SceneAttributeDefinitionBaseDto & {
  __typename?: 'SceneTextAttributeDefinitionDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type SceneTextAttributeTemplateDto = SceneAttributeTemplateBaseDto & {
  __typename?: 'SceneTextAttributeTemplateDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type SelectedCellPayload = {
  __typename?: 'SelectedCellPayload';
  column: Scalars['Int']['output'];
  row: Scalars['Int']['output'];
  sceneId?: Maybe<Scalars['String']['output']>;
};

export type SelectedCellPayloadInput = {
  column: Scalars['Int']['input'];
  row: Scalars['Int']['input'];
  sceneId?: InputMaybe<Scalars['String']['input']>;
};

export type SelectedSceneAttributePayload = {
  __typename?: 'SelectedSceneAttributePayload';
  attributeId?: Maybe<Scalars['BigInteger']['output']>;
  sceneId?: Maybe<Scalars['String']['output']>;
};

export type SelectedSceneAttributePayloadInput = {
  attributeId?: InputMaybe<Scalars['BigInteger']['input']>;
  sceneId?: InputMaybe<Scalars['String']['input']>;
};

export type SelectedScenePayload = {
  __typename?: 'SelectedScenePayload';
  sceneId?: Maybe<Scalars['String']['output']>;
};

export type SelectedScenePayloadInput = {
  sceneId?: InputMaybe<Scalars['String']['input']>;
};

export type Shot = {
  __typename?: 'Shot';
  attributes?: Maybe<Array<Maybe<ShotAttributeBase>>>;
  comments?: Maybe<Array<Maybe<Comment>>>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  isSubshot: Scalars['Boolean']['output'];
  position: Scalars['Int']['output'];
};

export type ShotAttributeBase = {
  __typename?: 'ShotAttributeBase';
  definition?: Maybe<ShotAttributeDefinitionBase>;
  id?: Maybe<Scalars['BigInteger']['output']>;
};

export type ShotAttributeBaseDto = {
  definition?: Maybe<ShotAttributeDefinitionBaseDto>;
  id?: Maybe<Scalars['BigInteger']['output']>;
};

export type ShotAttributeDefinitionBase = {
  __typename?: 'ShotAttributeDefinitionBase';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type ShotAttributeDefinitionBaseDto = {
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type ShotAttributeDefinitionCreateDtoInput = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<ShotAttributeType>;
};

export type ShotAttributeDefinitionEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
};

export type ShotAttributeEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  multiSelectValue?: InputMaybe<Array<InputMaybe<Scalars['BigInteger']['input']>>>;
  singleSelectValue?: InputMaybe<Scalars['BigInteger']['input']>;
  textValue?: InputMaybe<Scalars['String']['input']>;
};

export type ShotAttributePayload = {
  __typename?: 'ShotAttributePayload';
  attribute?: Maybe<ShotAttributeBaseDto>;
  sceneId?: Maybe<Scalars['String']['output']>;
  shotId?: Maybe<Scalars['String']['output']>;
};

export type ShotAttributeTemplateBase = {
  __typename?: 'ShotAttributeTemplateBase';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
  template?: Maybe<Template>;
};

export type ShotAttributeTemplateBaseDto = {
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type ShotAttributeTemplateCreateDtoInput = {
  templateId?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<ShotAttributeType>;
};

export type ShotAttributeTemplateEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
};

export enum ShotAttributeType {
  ShotMultiSelectAttribute = 'ShotMultiSelectAttribute',
  ShotSingleSelectAttribute = 'ShotSingleSelectAttribute',
  ShotTextAttribute = 'ShotTextAttribute'
}

export type ShotDto = {
  __typename?: 'ShotDTO';
  activeComments?: Maybe<Array<Maybe<CommentDto>>>;
  attributes?: Maybe<Array<Maybe<ShotAttributeBaseDto>>>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
  sceneId?: Maybe<Scalars['String']['output']>;
  subshot: Scalars['Boolean']['output'];
};

export type ShotEditDtoInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  position: Scalars['Int']['input'];
};

export type ShotMultiSelectAttributeDto = ShotAttributeBaseDto & {
  __typename?: 'ShotMultiSelectAttributeDTO';
  definition?: Maybe<ShotAttributeDefinitionBaseDto>;
  id?: Maybe<Scalars['BigInteger']['output']>;
  multiSelectValue?: Maybe<Array<Maybe<ShotSelectAttributeOptionDefinition>>>;
};

export type ShotMultiSelectAttributeDefinitionDto = ShotAttributeDefinitionBaseDto & {
  __typename?: 'ShotMultiSelectAttributeDefinitionDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Maybe<ShotSelectAttributeOptionDefinition>>>;
  position: Scalars['Int']['output'];
};

export type ShotMultiSelectAttributeTemplateDto = ShotAttributeTemplateBaseDto & {
  __typename?: 'ShotMultiSelectAttributeTemplateDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Maybe<ShotSelectAttributeOptionTemplate>>>;
  position: Scalars['Int']['output'];
};

export type ShotPayload = {
  __typename?: 'ShotPayload';
  shot?: Maybe<ShotDto>;
};

export type ShotSelectAttributeOptionCreateDtoInput = {
  attributeDefinitionId?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type ShotSelectAttributeOptionDefinition = {
  __typename?: 'ShotSelectAttributeOptionDefinition';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  shotAttributeDefinition?: Maybe<ShotAttributeDefinitionBase>;
};

export type ShotSelectAttributeOptionEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type ShotSelectAttributeOptionSearchDtoInput = {
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  shotAttributeDefinitionId?: InputMaybe<Scalars['BigInteger']['input']>;
};

export type ShotSelectAttributeOptionTemplate = {
  __typename?: 'ShotSelectAttributeOptionTemplate';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  shotAttributeTemplate?: Maybe<ShotAttributeTemplateBase>;
};

export type ShotSelectAttributeOptionTemplateEditDtoInput = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type ShotSelectOptionPayload = {
  __typename?: 'ShotSelectOptionPayload';
  optionDefinition?: Maybe<ShotSelectAttributeOptionDefinition>;
};

export type ShotSingleSelectAttributeDto = ShotAttributeBaseDto & {
  __typename?: 'ShotSingleSelectAttributeDTO';
  definition?: Maybe<ShotAttributeDefinitionBaseDto>;
  id?: Maybe<Scalars['BigInteger']['output']>;
  singleSelectValue?: Maybe<ShotSelectAttributeOptionDefinition>;
};

export type ShotSingleSelectAttributeDefinitionDto = ShotAttributeDefinitionBaseDto & {
  __typename?: 'ShotSingleSelectAttributeDefinitionDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Maybe<ShotSelectAttributeOptionDefinition>>>;
  position: Scalars['Int']['output'];
};

export type ShotSingleSelectAttributeTemplateDto = ShotAttributeTemplateBaseDto & {
  __typename?: 'ShotSingleSelectAttributeTemplateDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Maybe<ShotSelectAttributeOptionTemplate>>>;
  position: Scalars['Int']['output'];
};

export type ShotTextAttributeDto = ShotAttributeBaseDto & {
  __typename?: 'ShotTextAttributeDTO';
  definition?: Maybe<ShotAttributeDefinitionBaseDto>;
  id?: Maybe<Scalars['BigInteger']['output']>;
  textValue?: Maybe<Scalars['String']['output']>;
};

export type ShotTextAttributeDefinitionDto = ShotAttributeDefinitionBaseDto & {
  __typename?: 'ShotTextAttributeDefinitionDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type ShotTextAttributeTemplateDto = ShotAttributeTemplateBaseDto & {
  __typename?: 'ShotTextAttributeTemplateDTO';
  id?: Maybe<Scalars['BigInteger']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type Shotlist = {
  __typename?: 'Shotlist';
  collaborations?: Maybe<Array<Maybe<Collaboration>>>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** ISO-8601 */
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  isArchived: Scalars['Boolean']['output'];
  name?: Maybe<Scalars['String']['output']>;
  sceneAttributeDefinitions?: Maybe<Array<Maybe<SceneAttributeDefinitionBase>>>;
  scenes?: Maybe<Array<Maybe<Scene>>>;
  shotAttributeDefinitions?: Maybe<Array<Maybe<ShotAttributeDefinitionBase>>>;
  template?: Maybe<Template>;
};

export type ShotlistCollection = {
  __typename?: 'ShotlistCollection';
  personal?: Maybe<Array<Maybe<ShotlistDto>>>;
  shared?: Maybe<Array<Maybe<ShotlistDto>>>;
};

export type ShotlistCreateDtoInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  templateId?: InputMaybe<Scalars['String']['input']>;
};

export type ShotlistDto = {
  __typename?: 'ShotlistDTO';
  archived?: Maybe<Scalars['Boolean']['output']>;
  collaborations?: Maybe<Array<Maybe<CollaborationDto>>>;
  collaboratorCount?: Maybe<Scalars['Int']['output']>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** ISO-8601 */
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  owner?: Maybe<UserDto>;
  sceneAttributeDefinitionCount?: Maybe<Scalars['Int']['output']>;
  sceneAttributeDefinitions?: Maybe<Array<Maybe<SceneAttributeDefinitionBaseDto>>>;
  sceneCount?: Maybe<Scalars['Int']['output']>;
  scenes?: Maybe<Array<Maybe<SceneDto>>>;
  shotAttributeDefinitionCount?: Maybe<Scalars['Int']['output']>;
  shotAttributeDefinitions?: Maybe<Array<Maybe<ShotAttributeDefinitionBaseDto>>>;
  shotCount?: Maybe<Scalars['Int']['output']>;
  template?: Maybe<Template>;
};

export type ShotlistEditAsOwnerDtoInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  isArchived: Scalars['Boolean']['input'];
};

export type ShotlistEditDtoInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type ShotlistMinimalDto = {
  __typename?: 'ShotlistMinimalDTO';
  archived?: Maybe<Scalars['Boolean']['output']>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** ISO-8601 */
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  templateId?: Maybe<Scalars['String']['output']>;
};

export type ShotlistPayload = {
  __typename?: 'ShotlistPayload';
  shotlist?: Maybe<ShotlistMinimalDto>;
};

export type ShotlistUpdateDto = {
  __typename?: 'ShotlistUpdateDTO';
  payload?: Maybe<ShotlistUpdatePayload>;
  /** ISO-8601 */
  timestamp?: Maybe<Scalars['DateTime']['output']>;
  type?: Maybe<ShotlistUpdateType>;
  userId?: Maybe<Scalars['String']['output']>;
};

export type ShotlistUpdatePayload = CollaborationPayload | CommentPayload | EmptyPayload | PresentCollaboratorsPayload | SceneAttributePayload | ScenePayload | SceneSelectOptionPayload | SelectedCellPayload | SelectedSceneAttributePayload | SelectedScenePayload | ShotAttributePayload | ShotPayload | ShotSelectOptionPayload | ShotlistPayload | UserPayload;

export enum ShotlistUpdateType {
  CollaborationDeleted = 'COLLABORATION_DELETED',
  CollaborationTypeUpdated = 'COLLABORATION_TYPE_UPDATED',
  CollaboratorCellSelected = 'COLLABORATOR_CELL_SELECTED',
  CollaboratorSceneAttributeSelected = 'COLLABORATOR_SCENE_ATTRIBUTE_SELECTED',
  CollaboratorSceneSelected = 'COLLABORATOR_SCENE_SELECTED',
  CommentAdded = 'COMMENT_ADDED',
  CommentArchival = 'COMMENT_ARCHIVAL',
  CommentText = 'COMMENT_TEXT',
  PresentCollaborators = 'PRESENT_COLLABORATORS',
  SceneAdded = 'SCENE_ADDED',
  SceneAttributeUpdated = 'SCENE_ATTRIBUTE_UPDATED',
  SceneDeleted = 'SCENE_DELETED',
  SceneSelectOptionCreated = 'SCENE_SELECT_OPTION_CREATED',
  SceneUpdated = 'SCENE_UPDATED',
  ShotlistDeleted = 'SHOTLIST_DELETED',
  ShotlistOptionsUpdated = 'SHOTLIST_OPTIONS_UPDATED',
  ShotlistUpdated = 'SHOTLIST_UPDATED',
  ShotAdded = 'SHOT_ADDED',
  ShotAttributeUpdated = 'SHOT_ATTRIBUTE_UPDATED',
  ShotDeleted = 'SHOT_DELETED',
  ShotSelectOptionCreated = 'SHOT_SELECT_OPTION_CREATED',
  ShotUpdated = 'SHOT_UPDATED',
  UserJoined = 'USER_JOINED',
  UserLeft = 'USER_LEFT'
}

export type StatCounts = {
  __typename?: 'StatCounts';
  eightHours?: Maybe<Scalars['Int']['output']>;
  fourHours?: Maybe<Scalars['Int']['output']>;
  lastHour?: Maybe<Scalars['Int']['output']>;
  sevenDays?: Maybe<Scalars['Int']['output']>;
  thirtyDays?: Maybe<Scalars['Int']['output']>;
  twentyFourHours?: Maybe<Scalars['Int']['output']>;
};

/** Subscription root */
export type Subscription = {
  __typename?: 'Subscription';
  shotlistUpdates?: Maybe<ShotlistUpdateDto>;
};


/** Subscription root */
export type SubscriptionShotlistUpdatesArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type Template = {
  __typename?: 'Template';
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** ISO-8601 */
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sceneAttributes?: Maybe<Array<Maybe<SceneAttributeTemplateBase>>>;
  shotAttributes?: Maybe<Array<Maybe<ShotAttributeTemplateBase>>>;
};

export type TemplateCreateDtoInput = {
  name?: InputMaybe<Scalars['String']['input']>;
};

export type TemplateDto = {
  __typename?: 'TemplateDTO';
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** ISO-8601 */
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  owner?: Maybe<UserDto>;
  sceneAttributeCount?: Maybe<Scalars['Int']['output']>;
  sceneAttributes?: Maybe<Array<Maybe<SceneAttributeTemplateBaseDto>>>;
  shotAttributeCount?: Maybe<Scalars['Int']['output']>;
  shotAttributes?: Maybe<Array<Maybe<ShotAttributeTemplateBaseDto>>>;
};

export type TemplateEditDtoInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  __typename?: 'User';
  auth0Sub?: Maybe<Scalars['String']['output']>;
  blockedUsers?: Maybe<Array<Maybe<User>>>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  hasCancelled: Scalars['Boolean']['output'];
  howDidYouHearReason?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  /** ISO-8601 */
  lastActiveAt?: Maybe<Scalars['DateTime']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  pro: Scalars['Boolean']['output'];
  /** ISO-8601 */
  proPaidUntil?: Maybe<Scalars['DateTime']['output']>;
  /** ISO-8601 */
  revokeProAfter?: Maybe<Scalars['Date']['output']>;
  shotlists?: Maybe<Array<Maybe<Shotlist>>>;
  stripeCustomerId?: Maybe<Scalars['String']['output']>;
  templates?: Maybe<Array<Maybe<Template>>>;
  tier?: Maybe<UserTier>;
  version?: Maybe<Scalars['BigInteger']['output']>;
};

export type UserAdminUpdateDtoInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** ISO-8601 */
  revokeProAfter?: InputMaybe<Scalars['Date']['input']>;
  tier?: InputMaybe<UserTier>;
};

export type UserBlockDtoInput = {
  isBlocked: Scalars['Boolean']['input'];
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type UserDto = {
  __typename?: 'UserDTO';
  active?: Maybe<Scalars['Boolean']['output']>;
  auth0Sub?: Maybe<Scalars['String']['output']>;
  blockedUsers?: Maybe<Array<Maybe<UserMinimalDto>>>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  hasCancelled?: Maybe<Scalars['Boolean']['output']>;
  howDidYouHearReason?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  /** ISO-8601 */
  lastActiveAt?: Maybe<Scalars['DateTime']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  /** ISO-8601 */
  revokeProAfter?: Maybe<Scalars['Date']['output']>;
  shotlistCount?: Maybe<Scalars['Int']['output']>;
  shotlists?: Maybe<Array<Maybe<Shotlist>>>;
  stripeCustomerId?: Maybe<Scalars['String']['output']>;
  templateCount?: Maybe<Scalars['Int']['output']>;
  templates?: Maybe<Array<Maybe<Template>>>;
  tier?: Maybe<UserTier>;
};

export type UserEditDtoInput = {
  name?: InputMaybe<Scalars['String']['input']>;
};

export type UserMinimalDto = {
  __typename?: 'UserMinimalDTO';
  auth0Sub?: Maybe<Scalars['String']['output']>;
  /** ISO-8601 */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  tier?: Maybe<UserTier>;
};

export type UserPayload = {
  __typename?: 'UserPayload';
  collaborator?: Maybe<PresentCollaborator>;
};

export enum UserTier {
  Basic = 'BASIC',
  Pro = 'PRO',
  ProFree = 'PRO_FREE',
  ProStudent = 'PRO_STUDENT',
  ProSuspended = 'PRO_SUSPENDED'
}

export type CollaborationState =
  | 'ACCEPTED'
  | 'DECLINED'
  | 'PENDING';

export type CollaborationType =
  | 'COMMENT'
  | 'EDIT'
  | 'VIEW';

export type SceneAttributeType =
  | 'SceneMultiSelectAttribute'
  | 'SceneSingleSelectAttribute'
  | 'SceneTextAttribute';

export type SelectedCellPayloadInput = {
  column: number;
  row: number;
  sceneId?: string | null | undefined;
};

export type SelectedSceneAttributePayloadInput = {
  attributeId?: unknown;
  sceneId?: string | null | undefined;
};

export type SelectedScenePayloadInput = {
  sceneId?: string | null | undefined;
};

export type ShotAttributeType =
  | 'ShotMultiSelectAttribute'
  | 'ShotSingleSelectAttribute'
  | 'ShotTextAttribute';

export type ShotlistUpdateType =
  | 'COLLABORATION_DELETED'
  | 'COLLABORATION_TYPE_UPDATED'
  | 'COLLABORATOR_CELL_SELECTED'
  | 'COLLABORATOR_SCENE_ATTRIBUTE_SELECTED'
  | 'COLLABORATOR_SCENE_SELECTED'
  | 'COMMENT_ADDED'
  | 'COMMENT_ARCHIVAL'
  | 'COMMENT_TEXT'
  | 'PRESENT_COLLABORATORS'
  | 'SCENE_ADDED'
  | 'SCENE_ATTRIBUTE_UPDATED'
  | 'SCENE_DELETED'
  | 'SCENE_SELECT_OPTION_CREATED'
  | 'SCENE_UPDATED'
  | 'SHOTLIST_DELETED'
  | 'SHOTLIST_OPTIONS_UPDATED'
  | 'SHOTLIST_UPDATED'
  | 'SHOT_ADDED'
  | 'SHOT_ATTRIBUTE_UPDATED'
  | 'SHOT_DELETED'
  | 'SHOT_SELECT_OPTION_CREATED'
  | 'SHOT_UPDATED'
  | 'USER_JOINED'
  | 'USER_LEFT';

export type UserTier =
  | 'BASIC'
  | 'PRO'
  | 'PRO_FREE'
  | 'PRO_STUDENT'
  | 'PRO_SUSPENDED';

export type ArchiveQueryVariables = Exact<{ [key: string]: never; }>;


export type ArchiveQuery = { archivedShotlists: { personal: Array<{ id: string | null, name: string | null, sceneCount: number | null, shotCount: number | null, editedAt: unknown, owner: { name: string | null, email: string | null } | null } | null> | null, shared: Array<{ id: string | null, name: string | null, sceneCount: number | null, shotCount: number | null, editedAt: unknown, owner: { name: string | null, email: string | null } | null } | null> | null } | null };

export type TemplateQueryVariables = Exact<{
  id: string;
}>;


export type TemplateQuery = { template: { id: string | null, name: string | null, shotAttributes: Array<
      | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
      | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
      | { id: unknown, name: string | null, position: number }
     | null> | null, sceneAttributes: Array<
      | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
      | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
      | { id: unknown, name: string | null, position: number }
     | null> | null } | null };

export type UpdateTemplateMutationVariables = Exact<{
  templateId: string;
  name: string;
}>;


export type UpdateTemplateMutation = { updateTemplate: { id: string | null, name: string | null } | null };

export type DeleteTemplateMutationVariables = Exact<{
  templateId: string;
}>;


export type DeleteTemplateMutation = { deleteTemplate: { id: string | null } | null };

export type UpdateShotAttributeTemplatePositionMutationVariables = Exact<{
  id: unknown;
  position: number;
}>;


export type UpdateShotAttributeTemplatePositionMutation = { updateShotAttributeTemplate:
    | { id: unknown, position: number }
    | { id: unknown, position: number }
    | { id: unknown, position: number }
   | null };

export type UpdateSceneAttributeTemplatePositionMutationVariables = Exact<{
  id: unknown;
  position: number;
}>;


export type UpdateSceneAttributeTemplatePositionMutation = { updateSceneAttributeTemplate:
    | { id: unknown, position: number }
    | { id: unknown, position: number }
    | { id: unknown, position: number }
   | null };

export type ShotlistQueryVariables = Exact<{
  id: string;
}>;


export type ShotlistQuery = { shotlistCollaborationType: CollaborationType | null, shotlist: { id: string | null, name: string | null, archived: boolean | null, scenes: Array<{ id: string | null, position: number, shotCount: number, attributes: Array<
        | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
            | { id: unknown, name: string | null, position: number }
            | { id: unknown, name: string | null, position: number }
            | { id: unknown, name: string | null, position: number }
           | null }
        | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
            | { id: unknown, name: string | null, position: number }
            | { id: unknown, name: string | null, position: number }
            | { id: unknown, name: string | null, position: number }
           | null }
        | { textValue: string | null, id: unknown, definition:
            | { id: unknown, name: string | null, position: number }
            | { id: unknown, name: string | null, position: number }
            | { id: unknown, name: string | null, position: number }
           | null }
       | null> | null } | null> | null, sceneAttributeDefinitions: Array<
      | { id: unknown, name: string | null, position: number }
      | { id: unknown, name: string | null, position: number }
      | { id: unknown, name: string | null, position: number }
     | null> | null, shotAttributeDefinitions: Array<
      | { id: unknown, name: string | null, position: number }
      | { id: unknown, name: string | null, position: number }
      | { id: unknown, name: string | null, position: number }
     | null> | null, owner: { id: string | null, tier: UserTier | null, shotlistCount: number | null } | null, collaborations: Array<{ collaborationType: CollaborationType | null, user: { id: string | null } | null } | null> | null } | null };

export type GetShotSelectAttributeOptionsQueryVariables = Exact<{
  definitionId: unknown;
}>;


export type GetShotSelectAttributeOptionsQuery = { shotSelectAttributeOptions: Array<{ id: unknown, name: string | null } | null> | null };

export type GetSceneSelectAttributeOptionsQueryVariables = Exact<{
  definitionId: unknown;
}>;


export type GetSceneSelectAttributeOptionsQuery = { sceneSelectAttributeOptions: Array<{ id: unknown, name: string | null } | null> | null };

export type UpdateUserMutationVariables = Exact<{
  name: string;
}>;


export type UpdateUserMutation = { updateUser: { id: string | null, name: string | null } | null };

export type SetHowDidYourHearReasonMutationVariables = Exact<{
  reason: string;
}>;


export type SetHowDidYourHearReasonMutation = { howDidYourHearReason: { id: string | null } | null };

export type PendingCollaborationsQueryVariables = Exact<{ [key: string]: never; }>;


export type PendingCollaborationsQuery = { pendingCollaborations: Array<{ id: string | null, collaborationState: CollaborationState | null, owner: { id: string | null, name: string | null, email: string | null } | null, shotlist: { name: string | null } | null } | null> | null };

export type AcceptOrDeclineCollaborationMutationVariables = Exact<{
  collaborationId: string;
  newState: CollaborationState;
}>;


export type AcceptOrDeclineCollaborationMutation = { acceptOrDeclineCollaboration: { id: string | null, collaborationType: CollaborationType | null, collaborationState: CollaborationState | null, user: { id: string | null, email: string | null, name: string | null } | null } | null };

export type BlockUserMutationVariables = Exact<{
  userId: string;
}>;


export type BlockUserMutation = { updateUserBlocking: { id: string | null } | null };

export type TriggerPasswordResetMutationVariables = Exact<{ [key: string]: never; }>;


export type TriggerPasswordResetMutation = { triggerPasswordReset: string | null };

export type DeleteUserMutationVariables = Exact<{ [key: string]: never; }>;


export type DeleteUserMutation = { deleteUser: { id: string | null } | null };

export type UnblockUserMutationVariables = Exact<{
  userId: string;
}>;


export type UnblockUserMutation = { updateUserBlocking: { id: string | null } | null };

export type CreateShotlistMutationVariables = Exact<{
  name: string;
  templateId?: string | null | undefined;
}>;


export type CreateShotlistMutation = { createShotlist: { id: string | null } | null };

export type CreateTemplateMutationVariables = Exact<{
  name: string;
}>;


export type CreateTemplateMutation = { createTemplate: { id: string | null } | null };

export type CreateShotAttributeDefinitionMutationVariables = Exact<{
  shotlistId: string;
  attributeType: ShotAttributeType;
}>;


export type CreateShotAttributeDefinitionMutation = { createShotAttributeDefinition:
    | { id: unknown, name: string | null, position: number }
    | { id: unknown, name: string | null, position: number }
    | { id: unknown, name: string | null, position: number }
   | null };

export type UpdateShotDefinitionMutationVariables = Exact<{
  id: unknown;
  position: number;
}>;


export type UpdateShotDefinitionMutation = { updateShotAttributeDefinition:
    | { id: unknown, position: number }
    | { id: unknown, position: number }
    | { id: unknown, position: number }
   | null };

export type CreateSceneAttributeDefinitionMutationVariables = Exact<{
  shotlistId: string;
  attributeType: SceneAttributeType;
}>;


export type CreateSceneAttributeDefinitionMutation = { createSceneAttributeDefinition:
    | { id: unknown, name: string | null, position: number }
    | { id: unknown, name: string | null, position: number }
    | { id: unknown, name: string | null, position: number }
   | null };

export type UpdateSceneDefinitionMutationVariables = Exact<{
  id: unknown;
  position: number;
}>;


export type UpdateSceneDefinitionMutation = { updateSceneAttributeDefinition:
    | { id: unknown, position: number }
    | { id: unknown, position: number }
    | { id: unknown, position: number }
   | null };

export type UpdateSceneAttributeDefinitionMutationVariables = Exact<{
  id: unknown;
  name: string;
}>;


export type UpdateSceneAttributeDefinitionMutation = { updateSceneAttributeDefinition:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type DeleteSceneAttributeDefinitionMutationVariables = Exact<{
  definitionId: unknown;
}>;


export type DeleteSceneAttributeDefinitionMutation = { deleteSceneAttributeDefinition:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type CreateSceneSelectAttributeOptionMutationVariables = Exact<{
  definitionId: unknown;
}>;


export type CreateSceneSelectAttributeOptionMutation = { createSceneSelectAttributeOption: { id: unknown, name: string | null } | null };

export type DeleteSceneSelectAttributeOptionMutationVariables = Exact<{
  optionId: unknown;
}>;


export type DeleteSceneSelectAttributeOptionMutation = { deleteSceneSelectAttributeOption: { id: unknown } | null };

export type UpdateSceneSelectAttributeOptionMutationVariables = Exact<{
  id: unknown;
  name: string;
}>;


export type UpdateSceneSelectAttributeOptionMutation = { updateSceneSelectAttributeOption: { id: unknown } | null };

export type UpdateShotAttributeDefinitionMutationVariables = Exact<{
  id: unknown;
  name: string;
}>;


export type UpdateShotAttributeDefinitionMutation = { updateShotAttributeDefinition:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type DeleteShotAttributeDefinitionMutationVariables = Exact<{
  definitionId: unknown;
}>;


export type DeleteShotAttributeDefinitionMutation = { deleteShotAttributeDefinition:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type CreateShotSelectAttributeOptionMutationVariables = Exact<{
  definitionId: unknown;
}>;


export type CreateShotSelectAttributeOptionMutation = { createShotSelectAttributeOption: { id: unknown, name: string | null } | null };

export type DeleteShotSelectAttributeOptionMutationVariables = Exact<{
  optionId: unknown;
}>;


export type DeleteShotSelectAttributeOptionMutation = { deleteShotSelectAttributeOption: { id: unknown } | null };

export type UpdateShotSelectAttributeOptionMutationVariables = Exact<{
  id: unknown;
  name: string;
}>;


export type UpdateShotSelectAttributeOptionMutation = { updateShotSelectAttributeOption: { id: unknown } | null };

export type AddCollaborationMutationVariables = Exact<{
  shotlistId: string;
  email: string;
}>;


export type AddCollaborationMutation = { addCollaboration: Array<{ id: string | null, collaborationType: CollaborationType | null, collaborationState: CollaborationState | null, user: { id: string | null, email: string | null, name: string | null, auth0Sub: string | null } | null } | null> | null };

export type UpdateCollaborationMutationVariables = Exact<{
  collaborationId: string;
  collaborationType: CollaborationType;
}>;


export type UpdateCollaborationMutation = { editCollaboration: { id: string | null, collaborationType: CollaborationType | null } | null };

export type DeleteCollaborationMutationVariables = Exact<{
  collaborationId: string;
}>;


export type DeleteCollaborationMutation = { deleteCollaboration: { id: string | null } | null };

export type RefreshCollaborationMutationVariables = Exact<{
  collaborationId: string;
}>;


export type RefreshCollaborationMutation = { refreshCollaboration: { id: string | null } | null };

export type LeaveCollaborationMutationVariables = Exact<{
  shotlistId: string;
}>;


export type LeaveCollaborationMutation = { leaveCollaboration: { id: string | null } | null };

export type ShotlistForExportQueryVariables = Exact<{
  id: string;
}>;


export type ShotlistForExportQuery = { shotlist: { id: string | null, name: string | null, scenes: Array<{ id: string | null, position: number, attributes: Array<
        | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
            | { id: unknown, position: number }
            | { id: unknown, position: number }
            | { id: unknown, position: number }
           | null }
        | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
            | { id: unknown, position: number }
            | { id: unknown, position: number }
            | { id: unknown, position: number }
           | null }
        | { textValue: string | null, id: unknown, definition:
            | { id: unknown, position: number }
            | { id: unknown, position: number }
            | { id: unknown, position: number }
           | null }
       | null> | null, shots: Array<{ id: string | null, position: number, sceneId: string | null, attributes: Array<
          | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
              | { id: unknown, position: number }
              | { id: unknown, position: number }
              | { id: unknown, position: number }
             | null }
          | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
              | { id: unknown, position: number }
              | { id: unknown, position: number }
              | { id: unknown, position: number }
             | null }
          | { textValue: string | null, id: unknown, definition:
              | { id: unknown, position: number }
              | { id: unknown, position: number }
              | { id: unknown, position: number }
             | null }
         | null> | null } | null> | null } | null> | null, sceneAttributeDefinitions: Array<
      | { id: unknown, name: string | null }
      | { id: unknown, name: string | null }
      | { id: unknown, name: string | null }
     | null> | null, shotAttributeDefinitions: Array<
      | { id: unknown, name: string | null }
      | { id: unknown, name: string | null }
      | { id: unknown, name: string | null }
     | null> | null } | null };

export type UpdateShotlistNameMutationVariables = Exact<{
  shotlistId: string;
  name: string;
}>;


export type UpdateShotlistNameMutation = { updateShotlist: { id: string | null, name: string | null } | null };

export type DeleteShotlistMutationVariables = Exact<{
  id: string;
}>;


export type DeleteShotlistMutation = { deleteShotlist: { id: string | null } | null };

export type ArchiveShotlistMutationVariables = Exact<{
  id: string;
  isArchived: boolean;
}>;


export type ArchiveShotlistMutation = { updateShotlistAsOwner: { id: string | null } | null };

export type DataQueryVariables = Exact<{
  shotlistId: string;
}>;


export type DataQuery = { shotlist: { id: string | null, name: string | null, sceneCount: number | null, shotCount: number | null, editedAt: unknown, createdAt: unknown, template: { name: string | null } | null, owner: { id: string | null, name: string | null, tier: UserTier | null, shotlistCount: number | null, email: string | null } | null, collaborations: Array<{ id: string | null, collaborationState: CollaborationState | null, collaborationType: CollaborationType | null, user: { id: string | null, email: string | null, name: string | null, auth0Sub: string | null } | null } | null> | null, scenes: Array<{ attributes: Array<
        | { multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null }
        | { singleSelectValue: { id: unknown, name: string | null } | null }
        | { textValue: string | null }
       | null> | null } | null> | null } | null, shotAttributeDefinitions: Array<
    | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
    | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
    | { id: unknown, name: string | null, position: number }
   | null> | null, sceneAttributeDefinitions: Array<
    | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
    | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
    | { id: unknown, name: string | null, position: number }
   | null> | null };

export type DeleteSceneMutationVariables = Exact<{
  sceneId: string;
}>;


export type DeleteSceneMutation = { deleteScene: { id: string | null } | null };

export type CreateSceneOptionMutationVariables = Exact<{
  definitionId: unknown;
  name: string;
}>;


export type CreateSceneOptionMutation = { createSceneSelectAttributeOption: { id: unknown, name: string | null } | null };

export type UpdateSceneAttributeMutationVariables = Exact<{
  id: unknown;
  textValue?: string | null | undefined;
  singleSelectValue?: unknown;
  multiSelectValue?: Array<unknown> | unknown | null | undefined;
}>;


export type UpdateSceneAttributeMutation = { updateSceneAttribute:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type UpdateSceneMutationVariables = Exact<{
  id: string;
  position: number;
}>;


export type UpdateSceneMutation = { updateScene: { id: string | null, position: number } | null };

export type CreateSceneMutationVariables = Exact<{
  shotlistId: string;
}>;


export type CreateSceneMutation = { createScene: { id: string | null, position: number, attributes: Array<
      | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
      | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
      | { textValue: string | null, id: unknown, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
     | null> | null } | null };

export type UpdateShotlistMutationVariables = Exact<{
  shotlistId: string;
  name: string;
}>;


export type UpdateShotlistMutation = { updateShotlist: { id: string | null, name: string | null } | null };

export type UpdateShotAttributeMutationVariables = Exact<{
  id: unknown;
  textValue?: string | null | undefined;
  singleSelectValue?: unknown;
  multiSelectValue?: Array<unknown> | unknown | null | undefined;
}>;


export type UpdateShotAttributeMutation = { updateShotAttribute:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type UpdateCommentMutationVariables = Exact<{
  id: string;
  text: string;
}>;


export type UpdateCommentMutation = { updateComment: { id: string | null } | null };

export type ArchiveCommentMutationVariables = Exact<{
  id: string;
}>;


export type ArchiveCommentMutation = { updateComment: { id: string | null } | null };

export type AddCommentMutationVariables = Exact<{
  id: string;
  shotId: string;
  text: string;
}>;


export type AddCommentMutation = { addComment: { id: string | null } | null };

export type CreateShotOptionMutationVariables = Exact<{
  definitionId: unknown;
  name: string;
}>;


export type CreateShotOptionMutation = { createShotSelectAttributeOption: { id: unknown, name: string | null } | null };

export type DeleteShotMutationVariables = Exact<{
  shotId: string;
}>;


export type DeleteShotMutation = { deleteShot: { id: string | null } | null };

export type ShotsQueryVariables = Exact<{
  sceneId: string;
}>;


export type ShotsQuery = { shots: Array<{ id: string | null, position: number, sceneId: string | null, attributes: Array<
      | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
      | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
      | { textValue: string | null, id: unknown, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
     | null> | null, activeComments: Array<{ id: string | null, text: string | null, edited: boolean | null, shotId: string | null, createdAt: unknown, owner: { id: string | null, name: string | null } | null } | null> | null } | null> | null };

export type CreateShotMutationVariables = Exact<{
  sceneId: string;
}>;


export type CreateShotMutation = { createShot: { id: string | null, position: number, attributes: Array<
      | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
      | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
      | { textValue: string | null, id: unknown, definition:
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
          | { id: unknown, name: string | null, position: number }
         | null }
     | null> | null } | null };

export type UpdateShotMutationVariables = Exact<{
  id: string;
  position: number;
}>;


export type UpdateShotMutation = { updateShot: { id: string | null, position: number } | null };

export type CreateSceneAttributeTemplateMutationVariables = Exact<{
  templateId: string;
  attributeType: SceneAttributeType;
}>;


export type CreateSceneAttributeTemplateMutation = { createSceneAttributeTemplate:
    | { id: unknown, name: string | null, position: number }
    | { id: unknown, name: string | null, position: number }
    | { id: unknown, name: string | null, position: number }
   | null };

export type CreateShotAttributeTemplateMutationVariables = Exact<{
  templateId: string;
  attributeType: ShotAttributeType;
}>;


export type CreateShotAttributeTemplateMutation = { createShotAttributeTemplate:
    | { id: unknown, name: string | null, position: number }
    | { id: unknown, name: string | null, position: number }
    | { id: unknown, name: string | null, position: number }
   | null };

export type UpdateSceneAttributeTemplateNameMutationVariables = Exact<{
  id: unknown;
  name: string;
}>;


export type UpdateSceneAttributeTemplateNameMutation = { updateSceneAttributeTemplate:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type DeleteSceneAttributeTemplateMutationVariables = Exact<{
  definitionId: unknown;
}>;


export type DeleteSceneAttributeTemplateMutation = { deleteSceneAttributeTemplate:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type CreateSceneSelectAttributeOptionTemplateMutationVariables = Exact<{
  templateId: unknown;
}>;


export type CreateSceneSelectAttributeOptionTemplateMutation = { createSceneSelectAttributeOptionTemplate: { id: unknown, name: string | null } | null };

export type DeleteSceneSelectAttributeOptionTemplateMutationVariables = Exact<{
  optionId: unknown;
}>;


export type DeleteSceneSelectAttributeOptionTemplateMutation = { deleteSceneSelectAttributeOptionTemplate: { id: unknown } | null };

export type UpdateSceneSelectAttributeOptionTemplateMutationVariables = Exact<{
  id: unknown;
  name: string;
}>;


export type UpdateSceneSelectAttributeOptionTemplateMutation = { updateSceneSelectAttributeOptionTemplate: { id: unknown } | null };

export type UpdateShotAttributeTemplateNameMutationVariables = Exact<{
  id: unknown;
  name: string;
}>;


export type UpdateShotAttributeTemplateNameMutation = { updateShotAttributeTemplate:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type DeleteShotAttributeTemplateMutationVariables = Exact<{
  definitionId: unknown;
}>;


export type DeleteShotAttributeTemplateMutation = { deleteShotAttributeTemplate:
    | { id: unknown }
    | { id: unknown }
    | { id: unknown }
   | null };

export type CreateShotSelectAttributeOptionTemplateMutationVariables = Exact<{
  templateId: unknown;
}>;


export type CreateShotSelectAttributeOptionTemplateMutation = { createShotSelectAttributeOptionTemplate: { id: unknown, name: string | null } | null };

export type DeleteShotSelectAttributeOptionTemplateMutationVariables = Exact<{
  optionId: unknown;
}>;


export type DeleteShotSelectAttributeOptionTemplateMutation = { deleteShotSelectAttributeOptionTemplate: { id: unknown } | null };

export type UpdateShotSelectAttributeOptionTemplateMutationVariables = Exact<{
  id: unknown;
  name: string;
}>;


export type UpdateShotSelectAttributeOptionTemplateMutation = { updateShotSelectAttributeOptionTemplate: { id: unknown } | null };

export type AppQueryVariables = Exact<{ [key: string]: never; }>;


export type AppQuery = { currentUser: { id: string | null, name: string | null, email: string | null, howDidYouHearReason: string | null, createdAt: unknown, tier: UserTier | null, hasCancelled: boolean | null, revokeProAfter: unknown, shotlists: Array<{ id: string | null, name: string | null } | null> | null, templates: Array<{ id: string | null, name: string | null } | null> | null, blockedUsers: Array<{ id: string | null, name: string | null, email: string | null } | null> | null } | null };

export type JsonExportQueryVariables = Exact<{
  id: string;
}>;


export type JsonExportQuery = { shotlist: { id: string | null, name: string | null, archived: boolean | null, createdAt: unknown, editedAt: unknown, template: { id: string | null, name: string | null } | null, scenes: Array<{ id: string | null, position: number, attributes: Array<
        | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
            | { id: unknown, name: string | null }
            | { id: unknown, name: string | null }
            | { id: unknown, name: string | null }
           | null }
        | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
            | { id: unknown, name: string | null }
            | { id: unknown, name: string | null }
            | { id: unknown, name: string | null }
           | null }
        | { textValue: string | null, id: unknown, definition:
            | { id: unknown, name: string | null }
            | { id: unknown, name: string | null }
            | { id: unknown, name: string | null }
           | null }
       | null> | null, shots: Array<{ id: string | null, position: number, sceneId: string | null, attributes: Array<
          | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
              | { id: unknown, name: string | null }
              | { id: unknown, name: string | null }
              | { id: unknown, name: string | null }
             | null }
          | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
              | { id: unknown, name: string | null }
              | { id: unknown, name: string | null }
              | { id: unknown, name: string | null }
             | null }
          | { textValue: string | null, id: unknown, definition:
              | { id: unknown, name: string | null }
              | { id: unknown, name: string | null }
              | { id: unknown, name: string | null }
             | null }
         | null> | null } | null> | null } | null> | null, sceneAttributeDefinitions: Array<
      | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
      | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
      | { id: unknown, name: string | null, position: number }
     | null> | null, shotAttributeDefinitions: Array<
      | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
      | { id: unknown, name: string | null, position: number, options: Array<{ id: unknown, name: string | null } | null> | null }
      | { id: unknown, name: string | null, position: number }
     | null> | null, owner: { id: string | null, email: string | null, name: string | null } | null, collaborations: Array<{ collaborationType: CollaborationType | null, collaborationState: CollaborationState | null, user: { id: string | null, email: string | null, name: string | null } | null } | null> | null } | null };

export type OnShotlistUpdateSubscriptionVariables = Exact<{
  shotlistId: string;
  userId: string;
}>;


export type OnShotlistUpdateSubscription = { shotlistUpdates: { type: ShotlistUpdateType | null, userId: string | null, timestamp: unknown, payload:
      | { userId: string | null, type: CollaborationType | null }
      | { comment: { id: string | null, text: string | null, edited: boolean | null, shotId: string | null, sceneId: string | null, archived: boolean | null, createdAt: unknown, owner: { id: string | null, name: string | null } | null } | null }
      | { success: boolean }
      | { collaborators: Array<{ joinedAt: unknown, selectedSceneId: string | null, user: { id: string | null, name: string | null } | null } | null> | null }
      | { attribute:
          | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
             | null }
          | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
             | null }
          | { textValue: string | null, id: unknown, definition:
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
             | null }
         | null }
      | { scene: { id: string | null, position: number, shotCount: number, attributes: Array<
            | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
               | null }
            | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
               | null }
            | { textValue: string | null, id: unknown, definition:
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
               | null }
           | null> | null } | null }
      | { optionDefinition: { id: unknown, name: string | null, sceneAttributeDefinition: { id: unknown } | null } | null }
      | { row: number, column: number, sceneId: string | null }
      | { attributeId: unknown, sceneId: string | null }
      | { sceneId: string | null }
      | { shotId: string | null, sceneId: string | null, attribute:
          | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
             | null }
          | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
             | null }
          | { textValue: string | null, id: unknown, definition:
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
              | { id: unknown, name: string | null, position: number }
             | null }
         | null }
      | { shot: { id: string | null, position: number, sceneId: string | null, subshot: boolean, attributes: Array<
            | { id: unknown, multiSelectValue: Array<{ id: unknown, name: string | null } | null> | null, definition:
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
               | null }
            | { id: unknown, singleSelectValue: { id: unknown, name: string | null } | null, definition:
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
               | null }
            | { textValue: string | null, id: unknown, definition:
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
                | { id: unknown, name: string | null, position: number }
               | null }
           | null> | null } | null }
      | { optionDefinition: { id: unknown, name: string | null, shotAttributeDefinition: { id: unknown } | null } | null }
      | { shotlist: { name: string | null, archived: boolean | null } | null }
      | { collaborator: { joinedAt: unknown, selectedSceneId: string | null, user: { id: string | null, name: string | null } | null } | null }
     | null } | null };

export type SyncShotlistOptionsUpdatedMutationVariables = Exact<{
  shotlistId?: string | null | undefined;
}>;


export type SyncShotlistOptionsUpdatedMutation = { syncShotlistOptionsUpdated: boolean };

export type SyncShotlistCellSelectedMutationVariables = Exact<{
  shotlistId?: string | null | undefined;
  payload?: SelectedCellPayloadInput | null | undefined;
}>;


export type SyncShotlistCellSelectedMutation = { syncShotlistCellSelected: boolean };

export type SyncShotlistSceneSelectedMutationVariables = Exact<{
  shotlistId?: string | null | undefined;
  payload?: SelectedScenePayloadInput | null | undefined;
}>;


export type SyncShotlistSceneSelectedMutation = { syncShotlistSceneSelected: boolean };

export type SyncShotlistSceneAttributeSelectedMutationVariables = Exact<{
  shotlistId?: string | null | undefined;
  payload?: SelectedSceneAttributePayloadInput | null | undefined;
}>;


export type SyncShotlistSceneAttributeSelectedMutation = { syncShotlistSceneAttributeSelected: boolean };


export const ArchiveDocument = gql`
    query archive {
  archivedShotlists {
    personal {
      id
      name
      sceneCount
      shotCount
      editedAt
      owner {
        name
        email
      }
    }
    shared {
      id
      name
      sceneCount
      shotCount
      editedAt
      owner {
        name
        email
      }
    }
  }
}
    `;

/**
 * __useArchiveQuery__
 *
 * To run a query within a React component, call `useArchiveQuery` and pass it any options that fit your needs.
 * When your component renders, `useArchiveQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useArchiveQuery({
 *   variables: {
 *   },
 * });
 */
export function useArchiveQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ArchiveQuery, ArchiveQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ArchiveQuery, ArchiveQueryVariables>(ArchiveDocument, options);
      }
export function useArchiveLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ArchiveQuery, ArchiveQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ArchiveQuery, ArchiveQueryVariables>(ArchiveDocument, options);
        }
// @ts-ignore
export function useArchiveSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ArchiveQuery, ArchiveQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ArchiveQuery, ArchiveQueryVariables>;
export function useArchiveSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ArchiveQuery, ArchiveQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ArchiveQuery | undefined, ArchiveQueryVariables>;
export function useArchiveSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ArchiveQuery, ArchiveQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ArchiveQuery, ArchiveQueryVariables>(ArchiveDocument, options);
        }
export type ArchiveQueryHookResult = ReturnType<typeof useArchiveQuery>;
export type ArchiveLazyQueryHookResult = ReturnType<typeof useArchiveLazyQuery>;
export type ArchiveSuspenseQueryHookResult = ReturnType<typeof useArchiveSuspenseQuery>;
export type ArchiveQueryResult = ApolloReactCommon.QueryResult<ArchiveQuery, ArchiveQueryVariables>;
export const TemplateDocument = gql`
    query template($id: String!) {
  template(id: $id) {
    id
    name
    shotAttributes {
      id
      name
      position
      ... on ShotSingleSelectAttributeTemplateDTO {
        options {
          id
          name
        }
      }
      ... on ShotMultiSelectAttributeTemplateDTO {
        options {
          id
          name
        }
      }
    }
    sceneAttributes {
      id
      name
      position
      ... on SceneSingleSelectAttributeTemplateDTO {
        options {
          id
          name
        }
      }
      ... on SceneMultiSelectAttributeTemplateDTO {
        options {
          id
          name
        }
      }
    }
  }
}
    `;

/**
 * __useTemplateQuery__
 *
 * To run a query within a React component, call `useTemplateQuery` and pass it any options that fit your needs.
 * When your component renders, `useTemplateQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTemplateQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useTemplateQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TemplateQuery, TemplateQueryVariables> & ({ variables: TemplateQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TemplateQuery, TemplateQueryVariables>(TemplateDocument, options);
      }
export function useTemplateLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TemplateQuery, TemplateQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TemplateQuery, TemplateQueryVariables>(TemplateDocument, options);
        }
// @ts-ignore
export function useTemplateSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TemplateQuery, TemplateQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TemplateQuery, TemplateQueryVariables>;
export function useTemplateSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TemplateQuery, TemplateQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TemplateQuery | undefined, TemplateQueryVariables>;
export function useTemplateSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TemplateQuery, TemplateQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TemplateQuery, TemplateQueryVariables>(TemplateDocument, options);
        }
export type TemplateQueryHookResult = ReturnType<typeof useTemplateQuery>;
export type TemplateLazyQueryHookResult = ReturnType<typeof useTemplateLazyQuery>;
export type TemplateSuspenseQueryHookResult = ReturnType<typeof useTemplateSuspenseQuery>;
export type TemplateQueryResult = ApolloReactCommon.QueryResult<TemplateQuery, TemplateQueryVariables>;
export const UpdateTemplateDocument = gql`
    mutation updateTemplate($templateId: String!, $name: String!) {
  updateTemplate(editDTO: {id: $templateId, name: $name}) {
    id
    name
  }
}
    `;
export type UpdateTemplateMutationFn = ApolloReactCommon.MutationFunction<UpdateTemplateMutation, UpdateTemplateMutationVariables>;

/**
 * __useUpdateTemplateMutation__
 *
 * To run a mutation, you first call `useUpdateTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateTemplateMutation, { data, loading, error }] = useUpdateTemplateMutation({
 *   variables: {
 *      templateId: // value for 'templateId'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateTemplateMutation, UpdateTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateTemplateMutation, UpdateTemplateMutationVariables>(UpdateTemplateDocument, options);
      }
export type UpdateTemplateMutationHookResult = ReturnType<typeof useUpdateTemplateMutation>;
export type UpdateTemplateMutationResult = ApolloReactCommon.MutationResult<UpdateTemplateMutation>;
export type UpdateTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateTemplateMutation, UpdateTemplateMutationVariables>;
export const DeleteTemplateDocument = gql`
    mutation deleteTemplate($templateId: String!) {
  deleteTemplate(id: $templateId) {
    id
  }
}
    `;
export type DeleteTemplateMutationFn = ApolloReactCommon.MutationFunction<DeleteTemplateMutation, DeleteTemplateMutationVariables>;

/**
 * __useDeleteTemplateMutation__
 *
 * To run a mutation, you first call `useDeleteTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteTemplateMutation, { data, loading, error }] = useDeleteTemplateMutation({
 *   variables: {
 *      templateId: // value for 'templateId'
 *   },
 * });
 */
export function useDeleteTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteTemplateMutation, DeleteTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteTemplateMutation, DeleteTemplateMutationVariables>(DeleteTemplateDocument, options);
      }
export type DeleteTemplateMutationHookResult = ReturnType<typeof useDeleteTemplateMutation>;
export type DeleteTemplateMutationResult = ApolloReactCommon.MutationResult<DeleteTemplateMutation>;
export type DeleteTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteTemplateMutation, DeleteTemplateMutationVariables>;
export const UpdateShotAttributeTemplatePositionDocument = gql`
    mutation updateShotAttributeTemplatePosition($id: BigInteger!, $position: Int!) {
  updateShotAttributeTemplate(editDTO: {id: $id, position: $position}) {
    id
    position
  }
}
    `;
export type UpdateShotAttributeTemplatePositionMutationFn = ApolloReactCommon.MutationFunction<UpdateShotAttributeTemplatePositionMutation, UpdateShotAttributeTemplatePositionMutationVariables>;

/**
 * __useUpdateShotAttributeTemplatePositionMutation__
 *
 * To run a mutation, you first call `useUpdateShotAttributeTemplatePositionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotAttributeTemplatePositionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotAttributeTemplatePositionMutation, { data, loading, error }] = useUpdateShotAttributeTemplatePositionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      position: // value for 'position'
 *   },
 * });
 */
export function useUpdateShotAttributeTemplatePositionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotAttributeTemplatePositionMutation, UpdateShotAttributeTemplatePositionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotAttributeTemplatePositionMutation, UpdateShotAttributeTemplatePositionMutationVariables>(UpdateShotAttributeTemplatePositionDocument, options);
      }
export type UpdateShotAttributeTemplatePositionMutationHookResult = ReturnType<typeof useUpdateShotAttributeTemplatePositionMutation>;
export type UpdateShotAttributeTemplatePositionMutationResult = ApolloReactCommon.MutationResult<UpdateShotAttributeTemplatePositionMutation>;
export type UpdateShotAttributeTemplatePositionMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotAttributeTemplatePositionMutation, UpdateShotAttributeTemplatePositionMutationVariables>;
export const UpdateSceneAttributeTemplatePositionDocument = gql`
    mutation updateSceneAttributeTemplatePosition($id: BigInteger!, $position: Int!) {
  updateSceneAttributeTemplate(editDTO: {id: $id, position: $position}) {
    id
    position
  }
}
    `;
export type UpdateSceneAttributeTemplatePositionMutationFn = ApolloReactCommon.MutationFunction<UpdateSceneAttributeTemplatePositionMutation, UpdateSceneAttributeTemplatePositionMutationVariables>;

/**
 * __useUpdateSceneAttributeTemplatePositionMutation__
 *
 * To run a mutation, you first call `useUpdateSceneAttributeTemplatePositionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSceneAttributeTemplatePositionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSceneAttributeTemplatePositionMutation, { data, loading, error }] = useUpdateSceneAttributeTemplatePositionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      position: // value for 'position'
 *   },
 * });
 */
export function useUpdateSceneAttributeTemplatePositionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateSceneAttributeTemplatePositionMutation, UpdateSceneAttributeTemplatePositionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateSceneAttributeTemplatePositionMutation, UpdateSceneAttributeTemplatePositionMutationVariables>(UpdateSceneAttributeTemplatePositionDocument, options);
      }
export type UpdateSceneAttributeTemplatePositionMutationHookResult = ReturnType<typeof useUpdateSceneAttributeTemplatePositionMutation>;
export type UpdateSceneAttributeTemplatePositionMutationResult = ApolloReactCommon.MutationResult<UpdateSceneAttributeTemplatePositionMutation>;
export type UpdateSceneAttributeTemplatePositionMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateSceneAttributeTemplatePositionMutation, UpdateSceneAttributeTemplatePositionMutationVariables>;
export const ShotlistDocument = gql`
    query shotlist($id: String!) {
  shotlist(id: $id) {
    id
    name
    archived
    scenes {
      id
      position
      attributes {
        id
        definition {
          id
          name
          position
        }
        ... on SceneSingleSelectAttributeDTO {
          singleSelectValue {
            id
            name
          }
        }
        ... on SceneMultiSelectAttributeDTO {
          multiSelectValue {
            id
            name
          }
        }
        ... on SceneTextAttributeDTO {
          textValue
        }
      }
      shotCount
    }
    sceneAttributeDefinitions {
      id
      name
      position
    }
    shotAttributeDefinitions {
      id
      name
      position
    }
    owner {
      id
      tier
      shotlistCount
    }
    collaborations {
      user {
        id
      }
      collaborationType
    }
  }
  shotlistCollaborationType(shotlistId: $id)
}
    `;

/**
 * __useShotlistQuery__
 *
 * To run a query within a React component, call `useShotlistQuery` and pass it any options that fit your needs.
 * When your component renders, `useShotlistQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useShotlistQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useShotlistQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ShotlistQuery, ShotlistQueryVariables> & ({ variables: ShotlistQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ShotlistQuery, ShotlistQueryVariables>(ShotlistDocument, options);
      }
export function useShotlistLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ShotlistQuery, ShotlistQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ShotlistQuery, ShotlistQueryVariables>(ShotlistDocument, options);
        }
// @ts-ignore
export function useShotlistSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ShotlistQuery, ShotlistQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ShotlistQuery, ShotlistQueryVariables>;
export function useShotlistSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ShotlistQuery, ShotlistQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ShotlistQuery | undefined, ShotlistQueryVariables>;
export function useShotlistSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ShotlistQuery, ShotlistQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ShotlistQuery, ShotlistQueryVariables>(ShotlistDocument, options);
        }
export type ShotlistQueryHookResult = ReturnType<typeof useShotlistQuery>;
export type ShotlistLazyQueryHookResult = ReturnType<typeof useShotlistLazyQuery>;
export type ShotlistSuspenseQueryHookResult = ReturnType<typeof useShotlistSuspenseQuery>;
export type ShotlistQueryResult = ApolloReactCommon.QueryResult<ShotlistQuery, ShotlistQueryVariables>;
export const GetShotSelectAttributeOptionsDocument = gql`
    query getShotSelectAttributeOptions($definitionId: BigInteger!) {
  shotSelectAttributeOptions(attributeDefinitionId: $definitionId) {
    id
    name
  }
}
    `;

/**
 * __useGetShotSelectAttributeOptionsQuery__
 *
 * To run a query within a React component, call `useGetShotSelectAttributeOptionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetShotSelectAttributeOptionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetShotSelectAttributeOptionsQuery({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *   },
 * });
 */
export function useGetShotSelectAttributeOptionsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables> & ({ variables: GetShotSelectAttributeOptionsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>(GetShotSelectAttributeOptionsDocument, options);
      }
export function useGetShotSelectAttributeOptionsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>(GetShotSelectAttributeOptionsDocument, options);
        }
// @ts-ignore
export function useGetShotSelectAttributeOptionsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>;
export function useGetShotSelectAttributeOptionsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetShotSelectAttributeOptionsQuery | undefined, GetShotSelectAttributeOptionsQueryVariables>;
export function useGetShotSelectAttributeOptionsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>(GetShotSelectAttributeOptionsDocument, options);
        }
export type GetShotSelectAttributeOptionsQueryHookResult = ReturnType<typeof useGetShotSelectAttributeOptionsQuery>;
export type GetShotSelectAttributeOptionsLazyQueryHookResult = ReturnType<typeof useGetShotSelectAttributeOptionsLazyQuery>;
export type GetShotSelectAttributeOptionsSuspenseQueryHookResult = ReturnType<typeof useGetShotSelectAttributeOptionsSuspenseQuery>;
export type GetShotSelectAttributeOptionsQueryResult = ApolloReactCommon.QueryResult<GetShotSelectAttributeOptionsQuery, GetShotSelectAttributeOptionsQueryVariables>;
export const GetSceneSelectAttributeOptionsDocument = gql`
    query getSceneSelectAttributeOptions($definitionId: BigInteger!) {
  sceneSelectAttributeOptions(attributeDefinitionId: $definitionId) {
    id
    name
  }
}
    `;

/**
 * __useGetSceneSelectAttributeOptionsQuery__
 *
 * To run a query within a React component, call `useGetSceneSelectAttributeOptionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetSceneSelectAttributeOptionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetSceneSelectAttributeOptionsQuery({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *   },
 * });
 */
export function useGetSceneSelectAttributeOptionsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables> & ({ variables: GetSceneSelectAttributeOptionsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>(GetSceneSelectAttributeOptionsDocument, options);
      }
export function useGetSceneSelectAttributeOptionsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>(GetSceneSelectAttributeOptionsDocument, options);
        }
// @ts-ignore
export function useGetSceneSelectAttributeOptionsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>;
export function useGetSceneSelectAttributeOptionsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetSceneSelectAttributeOptionsQuery | undefined, GetSceneSelectAttributeOptionsQueryVariables>;
export function useGetSceneSelectAttributeOptionsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>(GetSceneSelectAttributeOptionsDocument, options);
        }
export type GetSceneSelectAttributeOptionsQueryHookResult = ReturnType<typeof useGetSceneSelectAttributeOptionsQuery>;
export type GetSceneSelectAttributeOptionsLazyQueryHookResult = ReturnType<typeof useGetSceneSelectAttributeOptionsLazyQuery>;
export type GetSceneSelectAttributeOptionsSuspenseQueryHookResult = ReturnType<typeof useGetSceneSelectAttributeOptionsSuspenseQuery>;
export type GetSceneSelectAttributeOptionsQueryResult = ApolloReactCommon.QueryResult<GetSceneSelectAttributeOptionsQuery, GetSceneSelectAttributeOptionsQueryVariables>;
export const UpdateUserDocument = gql`
    mutation updateUser($name: String!) {
  updateUser(editDTO: {name: $name}) {
    id
    name
  }
}
    `;
export type UpdateUserMutationFn = ApolloReactCommon.MutationFunction<UpdateUserMutation, UpdateUserMutationVariables>;

/**
 * __useUpdateUserMutation__
 *
 * To run a mutation, you first call `useUpdateUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateUserMutation, { data, loading, error }] = useUpdateUserMutation({
 *   variables: {
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateUserMutation, UpdateUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateUserMutation, UpdateUserMutationVariables>(UpdateUserDocument, options);
      }
export type UpdateUserMutationHookResult = ReturnType<typeof useUpdateUserMutation>;
export type UpdateUserMutationResult = ApolloReactCommon.MutationResult<UpdateUserMutation>;
export type UpdateUserMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateUserMutation, UpdateUserMutationVariables>;
export const SetHowDidYourHearReasonDocument = gql`
    mutation setHowDidYourHearReason($reason: String!) {
  howDidYourHearReason(reason: $reason) {
    id
  }
}
    `;
export type SetHowDidYourHearReasonMutationFn = ApolloReactCommon.MutationFunction<SetHowDidYourHearReasonMutation, SetHowDidYourHearReasonMutationVariables>;

/**
 * __useSetHowDidYourHearReasonMutation__
 *
 * To run a mutation, you first call `useSetHowDidYourHearReasonMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSetHowDidYourHearReasonMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [setHowDidYourHearReasonMutation, { data, loading, error }] = useSetHowDidYourHearReasonMutation({
 *   variables: {
 *      reason: // value for 'reason'
 *   },
 * });
 */
export function useSetHowDidYourHearReasonMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SetHowDidYourHearReasonMutation, SetHowDidYourHearReasonMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SetHowDidYourHearReasonMutation, SetHowDidYourHearReasonMutationVariables>(SetHowDidYourHearReasonDocument, options);
      }
export type SetHowDidYourHearReasonMutationHookResult = ReturnType<typeof useSetHowDidYourHearReasonMutation>;
export type SetHowDidYourHearReasonMutationResult = ApolloReactCommon.MutationResult<SetHowDidYourHearReasonMutation>;
export type SetHowDidYourHearReasonMutationOptions = ApolloReactCommon.BaseMutationOptions<SetHowDidYourHearReasonMutation, SetHowDidYourHearReasonMutationVariables>;
export const PendingCollaborationsDocument = gql`
    query pendingCollaborations {
  pendingCollaborations {
    id
    owner {
      id
      name
      email
    }
    shotlist {
      name
    }
    collaborationState
  }
}
    `;

/**
 * __usePendingCollaborationsQuery__
 *
 * To run a query within a React component, call `usePendingCollaborationsQuery` and pass it any options that fit your needs.
 * When your component renders, `usePendingCollaborationsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePendingCollaborationsQuery({
 *   variables: {
 *   },
 * });
 */
export function usePendingCollaborationsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>(PendingCollaborationsDocument, options);
      }
export function usePendingCollaborationsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>(PendingCollaborationsDocument, options);
        }
// @ts-ignore
export function usePendingCollaborationsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>;
export function usePendingCollaborationsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PendingCollaborationsQuery | undefined, PendingCollaborationsQueryVariables>;
export function usePendingCollaborationsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>(PendingCollaborationsDocument, options);
        }
export type PendingCollaborationsQueryHookResult = ReturnType<typeof usePendingCollaborationsQuery>;
export type PendingCollaborationsLazyQueryHookResult = ReturnType<typeof usePendingCollaborationsLazyQuery>;
export type PendingCollaborationsSuspenseQueryHookResult = ReturnType<typeof usePendingCollaborationsSuspenseQuery>;
export type PendingCollaborationsQueryResult = ApolloReactCommon.QueryResult<PendingCollaborationsQuery, PendingCollaborationsQueryVariables>;
export const AcceptOrDeclineCollaborationDocument = gql`
    mutation acceptOrDeclineCollaboration($collaborationId: String!, $newState: CollaborationState!) {
  acceptOrDeclineCollaboration(
    editDTO: {id: $collaborationId, collaborationState: $newState}
  ) {
    id
    user {
      id
      email
      name
    }
    collaborationType
    collaborationState
  }
}
    `;
export type AcceptOrDeclineCollaborationMutationFn = ApolloReactCommon.MutationFunction<AcceptOrDeclineCollaborationMutation, AcceptOrDeclineCollaborationMutationVariables>;

/**
 * __useAcceptOrDeclineCollaborationMutation__
 *
 * To run a mutation, you first call `useAcceptOrDeclineCollaborationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAcceptOrDeclineCollaborationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [acceptOrDeclineCollaborationMutation, { data, loading, error }] = useAcceptOrDeclineCollaborationMutation({
 *   variables: {
 *      collaborationId: // value for 'collaborationId'
 *      newState: // value for 'newState'
 *   },
 * });
 */
export function useAcceptOrDeclineCollaborationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AcceptOrDeclineCollaborationMutation, AcceptOrDeclineCollaborationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AcceptOrDeclineCollaborationMutation, AcceptOrDeclineCollaborationMutationVariables>(AcceptOrDeclineCollaborationDocument, options);
      }
export type AcceptOrDeclineCollaborationMutationHookResult = ReturnType<typeof useAcceptOrDeclineCollaborationMutation>;
export type AcceptOrDeclineCollaborationMutationResult = ApolloReactCommon.MutationResult<AcceptOrDeclineCollaborationMutation>;
export type AcceptOrDeclineCollaborationMutationOptions = ApolloReactCommon.BaseMutationOptions<AcceptOrDeclineCollaborationMutation, AcceptOrDeclineCollaborationMutationVariables>;
export const BlockUserDocument = gql`
    mutation blockUser($userId: String!) {
  updateUserBlocking(blockDTO: {userId: $userId, isBlocked: true}) {
    id
  }
}
    `;
export type BlockUserMutationFn = ApolloReactCommon.MutationFunction<BlockUserMutation, BlockUserMutationVariables>;

/**
 * __useBlockUserMutation__
 *
 * To run a mutation, you first call `useBlockUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useBlockUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [blockUserMutation, { data, loading, error }] = useBlockUserMutation({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useBlockUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<BlockUserMutation, BlockUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<BlockUserMutation, BlockUserMutationVariables>(BlockUserDocument, options);
      }
export type BlockUserMutationHookResult = ReturnType<typeof useBlockUserMutation>;
export type BlockUserMutationResult = ApolloReactCommon.MutationResult<BlockUserMutation>;
export type BlockUserMutationOptions = ApolloReactCommon.BaseMutationOptions<BlockUserMutation, BlockUserMutationVariables>;
export const TriggerPasswordResetDocument = gql`
    mutation triggerPasswordReset {
  triggerPasswordReset
}
    `;
export type TriggerPasswordResetMutationFn = ApolloReactCommon.MutationFunction<TriggerPasswordResetMutation, TriggerPasswordResetMutationVariables>;

/**
 * __useTriggerPasswordResetMutation__
 *
 * To run a mutation, you first call `useTriggerPasswordResetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useTriggerPasswordResetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [triggerPasswordResetMutation, { data, loading, error }] = useTriggerPasswordResetMutation({
 *   variables: {
 *   },
 * });
 */
export function useTriggerPasswordResetMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<TriggerPasswordResetMutation, TriggerPasswordResetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<TriggerPasswordResetMutation, TriggerPasswordResetMutationVariables>(TriggerPasswordResetDocument, options);
      }
export type TriggerPasswordResetMutationHookResult = ReturnType<typeof useTriggerPasswordResetMutation>;
export type TriggerPasswordResetMutationResult = ApolloReactCommon.MutationResult<TriggerPasswordResetMutation>;
export type TriggerPasswordResetMutationOptions = ApolloReactCommon.BaseMutationOptions<TriggerPasswordResetMutation, TriggerPasswordResetMutationVariables>;
export const DeleteUserDocument = gql`
    mutation deleteUser {
  deleteUser {
    id
  }
}
    `;
export type DeleteUserMutationFn = ApolloReactCommon.MutationFunction<DeleteUserMutation, DeleteUserMutationVariables>;

/**
 * __useDeleteUserMutation__
 *
 * To run a mutation, you first call `useDeleteUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteUserMutation, { data, loading, error }] = useDeleteUserMutation({
 *   variables: {
 *   },
 * });
 */
export function useDeleteUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteUserMutation, DeleteUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteUserMutation, DeleteUserMutationVariables>(DeleteUserDocument, options);
      }
export type DeleteUserMutationHookResult = ReturnType<typeof useDeleteUserMutation>;
export type DeleteUserMutationResult = ApolloReactCommon.MutationResult<DeleteUserMutation>;
export type DeleteUserMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteUserMutation, DeleteUserMutationVariables>;
export const UnblockUserDocument = gql`
    mutation unblockUser($userId: String!) {
  updateUserBlocking(blockDTO: {userId: $userId, isBlocked: false}) {
    id
  }
}
    `;
export type UnblockUserMutationFn = ApolloReactCommon.MutationFunction<UnblockUserMutation, UnblockUserMutationVariables>;

/**
 * __useUnblockUserMutation__
 *
 * To run a mutation, you first call `useUnblockUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnblockUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unblockUserMutation, { data, loading, error }] = useUnblockUserMutation({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useUnblockUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UnblockUserMutation, UnblockUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UnblockUserMutation, UnblockUserMutationVariables>(UnblockUserDocument, options);
      }
export type UnblockUserMutationHookResult = ReturnType<typeof useUnblockUserMutation>;
export type UnblockUserMutationResult = ApolloReactCommon.MutationResult<UnblockUserMutation>;
export type UnblockUserMutationOptions = ApolloReactCommon.BaseMutationOptions<UnblockUserMutation, UnblockUserMutationVariables>;
export const CreateShotlistDocument = gql`
    mutation createShotlist($name: String!, $templateId: String) {
  createShotlist(createDTO: {name: $name, templateId: $templateId}) {
    id
  }
}
    `;
export type CreateShotlistMutationFn = ApolloReactCommon.MutationFunction<CreateShotlistMutation, CreateShotlistMutationVariables>;

/**
 * __useCreateShotlistMutation__
 *
 * To run a mutation, you first call `useCreateShotlistMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateShotlistMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createShotlistMutation, { data, loading, error }] = useCreateShotlistMutation({
 *   variables: {
 *      name: // value for 'name'
 *      templateId: // value for 'templateId'
 *   },
 * });
 */
export function useCreateShotlistMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateShotlistMutation, CreateShotlistMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateShotlistMutation, CreateShotlistMutationVariables>(CreateShotlistDocument, options);
      }
export type CreateShotlistMutationHookResult = ReturnType<typeof useCreateShotlistMutation>;
export type CreateShotlistMutationResult = ApolloReactCommon.MutationResult<CreateShotlistMutation>;
export type CreateShotlistMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateShotlistMutation, CreateShotlistMutationVariables>;
export const CreateTemplateDocument = gql`
    mutation createTemplate($name: String!) {
  createTemplate(createDTO: {name: $name}) {
    id
  }
}
    `;
export type CreateTemplateMutationFn = ApolloReactCommon.MutationFunction<CreateTemplateMutation, CreateTemplateMutationVariables>;

/**
 * __useCreateTemplateMutation__
 *
 * To run a mutation, you first call `useCreateTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createTemplateMutation, { data, loading, error }] = useCreateTemplateMutation({
 *   variables: {
 *      name: // value for 'name'
 *   },
 * });
 */
export function useCreateTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateTemplateMutation, CreateTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateTemplateMutation, CreateTemplateMutationVariables>(CreateTemplateDocument, options);
      }
export type CreateTemplateMutationHookResult = ReturnType<typeof useCreateTemplateMutation>;
export type CreateTemplateMutationResult = ApolloReactCommon.MutationResult<CreateTemplateMutation>;
export type CreateTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateTemplateMutation, CreateTemplateMutationVariables>;
export const CreateShotAttributeDefinitionDocument = gql`
    mutation createShotAttributeDefinition($shotlistId: String!, $attributeType: ShotAttributeType!) {
  createShotAttributeDefinition(
    createDTO: {shotlistId: $shotlistId, type: $attributeType}
  ) {
    id
    name
    position
  }
}
    `;
export type CreateShotAttributeDefinitionMutationFn = ApolloReactCommon.MutationFunction<CreateShotAttributeDefinitionMutation, CreateShotAttributeDefinitionMutationVariables>;

/**
 * __useCreateShotAttributeDefinitionMutation__
 *
 * To run a mutation, you first call `useCreateShotAttributeDefinitionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateShotAttributeDefinitionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createShotAttributeDefinitionMutation, { data, loading, error }] = useCreateShotAttributeDefinitionMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      attributeType: // value for 'attributeType'
 *   },
 * });
 */
export function useCreateShotAttributeDefinitionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateShotAttributeDefinitionMutation, CreateShotAttributeDefinitionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateShotAttributeDefinitionMutation, CreateShotAttributeDefinitionMutationVariables>(CreateShotAttributeDefinitionDocument, options);
      }
export type CreateShotAttributeDefinitionMutationHookResult = ReturnType<typeof useCreateShotAttributeDefinitionMutation>;
export type CreateShotAttributeDefinitionMutationResult = ApolloReactCommon.MutationResult<CreateShotAttributeDefinitionMutation>;
export type CreateShotAttributeDefinitionMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateShotAttributeDefinitionMutation, CreateShotAttributeDefinitionMutationVariables>;
export const UpdateShotDefinitionDocument = gql`
    mutation updateShotDefinition($id: BigInteger!, $position: Int!) {
  updateShotAttributeDefinition(editDTO: {id: $id, position: $position}) {
    id
    position
  }
}
    `;
export type UpdateShotDefinitionMutationFn = ApolloReactCommon.MutationFunction<UpdateShotDefinitionMutation, UpdateShotDefinitionMutationVariables>;

/**
 * __useUpdateShotDefinitionMutation__
 *
 * To run a mutation, you first call `useUpdateShotDefinitionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotDefinitionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotDefinitionMutation, { data, loading, error }] = useUpdateShotDefinitionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      position: // value for 'position'
 *   },
 * });
 */
export function useUpdateShotDefinitionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotDefinitionMutation, UpdateShotDefinitionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotDefinitionMutation, UpdateShotDefinitionMutationVariables>(UpdateShotDefinitionDocument, options);
      }
export type UpdateShotDefinitionMutationHookResult = ReturnType<typeof useUpdateShotDefinitionMutation>;
export type UpdateShotDefinitionMutationResult = ApolloReactCommon.MutationResult<UpdateShotDefinitionMutation>;
export type UpdateShotDefinitionMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotDefinitionMutation, UpdateShotDefinitionMutationVariables>;
export const CreateSceneAttributeDefinitionDocument = gql`
    mutation createSceneAttributeDefinition($shotlistId: String!, $attributeType: SceneAttributeType!) {
  createSceneAttributeDefinition(
    createDTO: {shotlistId: $shotlistId, type: $attributeType}
  ) {
    id
    name
    position
  }
}
    `;
export type CreateSceneAttributeDefinitionMutationFn = ApolloReactCommon.MutationFunction<CreateSceneAttributeDefinitionMutation, CreateSceneAttributeDefinitionMutationVariables>;

/**
 * __useCreateSceneAttributeDefinitionMutation__
 *
 * To run a mutation, you first call `useCreateSceneAttributeDefinitionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSceneAttributeDefinitionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSceneAttributeDefinitionMutation, { data, loading, error }] = useCreateSceneAttributeDefinitionMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      attributeType: // value for 'attributeType'
 *   },
 * });
 */
export function useCreateSceneAttributeDefinitionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateSceneAttributeDefinitionMutation, CreateSceneAttributeDefinitionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateSceneAttributeDefinitionMutation, CreateSceneAttributeDefinitionMutationVariables>(CreateSceneAttributeDefinitionDocument, options);
      }
export type CreateSceneAttributeDefinitionMutationHookResult = ReturnType<typeof useCreateSceneAttributeDefinitionMutation>;
export type CreateSceneAttributeDefinitionMutationResult = ApolloReactCommon.MutationResult<CreateSceneAttributeDefinitionMutation>;
export type CreateSceneAttributeDefinitionMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateSceneAttributeDefinitionMutation, CreateSceneAttributeDefinitionMutationVariables>;
export const UpdateSceneDefinitionDocument = gql`
    mutation updateSceneDefinition($id: BigInteger!, $position: Int!) {
  updateSceneAttributeDefinition(editDTO: {id: $id, position: $position}) {
    id
    position
  }
}
    `;
export type UpdateSceneDefinitionMutationFn = ApolloReactCommon.MutationFunction<UpdateSceneDefinitionMutation, UpdateSceneDefinitionMutationVariables>;

/**
 * __useUpdateSceneDefinitionMutation__
 *
 * To run a mutation, you first call `useUpdateSceneDefinitionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSceneDefinitionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSceneDefinitionMutation, { data, loading, error }] = useUpdateSceneDefinitionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      position: // value for 'position'
 *   },
 * });
 */
export function useUpdateSceneDefinitionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateSceneDefinitionMutation, UpdateSceneDefinitionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateSceneDefinitionMutation, UpdateSceneDefinitionMutationVariables>(UpdateSceneDefinitionDocument, options);
      }
export type UpdateSceneDefinitionMutationHookResult = ReturnType<typeof useUpdateSceneDefinitionMutation>;
export type UpdateSceneDefinitionMutationResult = ApolloReactCommon.MutationResult<UpdateSceneDefinitionMutation>;
export type UpdateSceneDefinitionMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateSceneDefinitionMutation, UpdateSceneDefinitionMutationVariables>;
export const UpdateSceneAttributeDefinitionDocument = gql`
    mutation updateSceneAttributeDefinition($id: BigInteger!, $name: String!) {
  updateSceneAttributeDefinition(editDTO: {id: $id, name: $name}) {
    id
  }
}
    `;
export type UpdateSceneAttributeDefinitionMutationFn = ApolloReactCommon.MutationFunction<UpdateSceneAttributeDefinitionMutation, UpdateSceneAttributeDefinitionMutationVariables>;

/**
 * __useUpdateSceneAttributeDefinitionMutation__
 *
 * To run a mutation, you first call `useUpdateSceneAttributeDefinitionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSceneAttributeDefinitionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSceneAttributeDefinitionMutation, { data, loading, error }] = useUpdateSceneAttributeDefinitionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateSceneAttributeDefinitionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateSceneAttributeDefinitionMutation, UpdateSceneAttributeDefinitionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateSceneAttributeDefinitionMutation, UpdateSceneAttributeDefinitionMutationVariables>(UpdateSceneAttributeDefinitionDocument, options);
      }
export type UpdateSceneAttributeDefinitionMutationHookResult = ReturnType<typeof useUpdateSceneAttributeDefinitionMutation>;
export type UpdateSceneAttributeDefinitionMutationResult = ApolloReactCommon.MutationResult<UpdateSceneAttributeDefinitionMutation>;
export type UpdateSceneAttributeDefinitionMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateSceneAttributeDefinitionMutation, UpdateSceneAttributeDefinitionMutationVariables>;
export const DeleteSceneAttributeDefinitionDocument = gql`
    mutation deleteSceneAttributeDefinition($definitionId: BigInteger!) {
  deleteSceneAttributeDefinition(id: $definitionId) {
    id
  }
}
    `;
export type DeleteSceneAttributeDefinitionMutationFn = ApolloReactCommon.MutationFunction<DeleteSceneAttributeDefinitionMutation, DeleteSceneAttributeDefinitionMutationVariables>;

/**
 * __useDeleteSceneAttributeDefinitionMutation__
 *
 * To run a mutation, you first call `useDeleteSceneAttributeDefinitionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteSceneAttributeDefinitionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteSceneAttributeDefinitionMutation, { data, loading, error }] = useDeleteSceneAttributeDefinitionMutation({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *   },
 * });
 */
export function useDeleteSceneAttributeDefinitionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteSceneAttributeDefinitionMutation, DeleteSceneAttributeDefinitionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteSceneAttributeDefinitionMutation, DeleteSceneAttributeDefinitionMutationVariables>(DeleteSceneAttributeDefinitionDocument, options);
      }
export type DeleteSceneAttributeDefinitionMutationHookResult = ReturnType<typeof useDeleteSceneAttributeDefinitionMutation>;
export type DeleteSceneAttributeDefinitionMutationResult = ApolloReactCommon.MutationResult<DeleteSceneAttributeDefinitionMutation>;
export type DeleteSceneAttributeDefinitionMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteSceneAttributeDefinitionMutation, DeleteSceneAttributeDefinitionMutationVariables>;
export const CreateSceneSelectAttributeOptionDocument = gql`
    mutation createSceneSelectAttributeOption($definitionId: BigInteger!) {
  createSceneSelectAttributeOption(
    createDTO: {attributeDefinitionId: $definitionId}
  ) {
    id
    name
  }
}
    `;
export type CreateSceneSelectAttributeOptionMutationFn = ApolloReactCommon.MutationFunction<CreateSceneSelectAttributeOptionMutation, CreateSceneSelectAttributeOptionMutationVariables>;

/**
 * __useCreateSceneSelectAttributeOptionMutation__
 *
 * To run a mutation, you first call `useCreateSceneSelectAttributeOptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSceneSelectAttributeOptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSceneSelectAttributeOptionMutation, { data, loading, error }] = useCreateSceneSelectAttributeOptionMutation({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *   },
 * });
 */
export function useCreateSceneSelectAttributeOptionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateSceneSelectAttributeOptionMutation, CreateSceneSelectAttributeOptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateSceneSelectAttributeOptionMutation, CreateSceneSelectAttributeOptionMutationVariables>(CreateSceneSelectAttributeOptionDocument, options);
      }
export type CreateSceneSelectAttributeOptionMutationHookResult = ReturnType<typeof useCreateSceneSelectAttributeOptionMutation>;
export type CreateSceneSelectAttributeOptionMutationResult = ApolloReactCommon.MutationResult<CreateSceneSelectAttributeOptionMutation>;
export type CreateSceneSelectAttributeOptionMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateSceneSelectAttributeOptionMutation, CreateSceneSelectAttributeOptionMutationVariables>;
export const DeleteSceneSelectAttributeOptionDocument = gql`
    mutation deleteSceneSelectAttributeOption($optionId: BigInteger!) {
  deleteSceneSelectAttributeOption(id: $optionId) {
    id
  }
}
    `;
export type DeleteSceneSelectAttributeOptionMutationFn = ApolloReactCommon.MutationFunction<DeleteSceneSelectAttributeOptionMutation, DeleteSceneSelectAttributeOptionMutationVariables>;

/**
 * __useDeleteSceneSelectAttributeOptionMutation__
 *
 * To run a mutation, you first call `useDeleteSceneSelectAttributeOptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteSceneSelectAttributeOptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteSceneSelectAttributeOptionMutation, { data, loading, error }] = useDeleteSceneSelectAttributeOptionMutation({
 *   variables: {
 *      optionId: // value for 'optionId'
 *   },
 * });
 */
export function useDeleteSceneSelectAttributeOptionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteSceneSelectAttributeOptionMutation, DeleteSceneSelectAttributeOptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteSceneSelectAttributeOptionMutation, DeleteSceneSelectAttributeOptionMutationVariables>(DeleteSceneSelectAttributeOptionDocument, options);
      }
export type DeleteSceneSelectAttributeOptionMutationHookResult = ReturnType<typeof useDeleteSceneSelectAttributeOptionMutation>;
export type DeleteSceneSelectAttributeOptionMutationResult = ApolloReactCommon.MutationResult<DeleteSceneSelectAttributeOptionMutation>;
export type DeleteSceneSelectAttributeOptionMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteSceneSelectAttributeOptionMutation, DeleteSceneSelectAttributeOptionMutationVariables>;
export const UpdateSceneSelectAttributeOptionDocument = gql`
    mutation updateSceneSelectAttributeOption($id: BigInteger!, $name: String!) {
  updateSceneSelectAttributeOption(editDTO: {id: $id, name: $name}) {
    id
  }
}
    `;
export type UpdateSceneSelectAttributeOptionMutationFn = ApolloReactCommon.MutationFunction<UpdateSceneSelectAttributeOptionMutation, UpdateSceneSelectAttributeOptionMutationVariables>;

/**
 * __useUpdateSceneSelectAttributeOptionMutation__
 *
 * To run a mutation, you first call `useUpdateSceneSelectAttributeOptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSceneSelectAttributeOptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSceneSelectAttributeOptionMutation, { data, loading, error }] = useUpdateSceneSelectAttributeOptionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateSceneSelectAttributeOptionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateSceneSelectAttributeOptionMutation, UpdateSceneSelectAttributeOptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateSceneSelectAttributeOptionMutation, UpdateSceneSelectAttributeOptionMutationVariables>(UpdateSceneSelectAttributeOptionDocument, options);
      }
export type UpdateSceneSelectAttributeOptionMutationHookResult = ReturnType<typeof useUpdateSceneSelectAttributeOptionMutation>;
export type UpdateSceneSelectAttributeOptionMutationResult = ApolloReactCommon.MutationResult<UpdateSceneSelectAttributeOptionMutation>;
export type UpdateSceneSelectAttributeOptionMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateSceneSelectAttributeOptionMutation, UpdateSceneSelectAttributeOptionMutationVariables>;
export const UpdateShotAttributeDefinitionDocument = gql`
    mutation updateShotAttributeDefinition($id: BigInteger!, $name: String!) {
  updateShotAttributeDefinition(editDTO: {id: $id, name: $name}) {
    id
  }
}
    `;
export type UpdateShotAttributeDefinitionMutationFn = ApolloReactCommon.MutationFunction<UpdateShotAttributeDefinitionMutation, UpdateShotAttributeDefinitionMutationVariables>;

/**
 * __useUpdateShotAttributeDefinitionMutation__
 *
 * To run a mutation, you first call `useUpdateShotAttributeDefinitionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotAttributeDefinitionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotAttributeDefinitionMutation, { data, loading, error }] = useUpdateShotAttributeDefinitionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateShotAttributeDefinitionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotAttributeDefinitionMutation, UpdateShotAttributeDefinitionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotAttributeDefinitionMutation, UpdateShotAttributeDefinitionMutationVariables>(UpdateShotAttributeDefinitionDocument, options);
      }
export type UpdateShotAttributeDefinitionMutationHookResult = ReturnType<typeof useUpdateShotAttributeDefinitionMutation>;
export type UpdateShotAttributeDefinitionMutationResult = ApolloReactCommon.MutationResult<UpdateShotAttributeDefinitionMutation>;
export type UpdateShotAttributeDefinitionMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotAttributeDefinitionMutation, UpdateShotAttributeDefinitionMutationVariables>;
export const DeleteShotAttributeDefinitionDocument = gql`
    mutation deleteShotAttributeDefinition($definitionId: BigInteger!) {
  deleteShotAttributeDefinition(id: $definitionId) {
    id
  }
}
    `;
export type DeleteShotAttributeDefinitionMutationFn = ApolloReactCommon.MutationFunction<DeleteShotAttributeDefinitionMutation, DeleteShotAttributeDefinitionMutationVariables>;

/**
 * __useDeleteShotAttributeDefinitionMutation__
 *
 * To run a mutation, you first call `useDeleteShotAttributeDefinitionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteShotAttributeDefinitionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteShotAttributeDefinitionMutation, { data, loading, error }] = useDeleteShotAttributeDefinitionMutation({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *   },
 * });
 */
export function useDeleteShotAttributeDefinitionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteShotAttributeDefinitionMutation, DeleteShotAttributeDefinitionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteShotAttributeDefinitionMutation, DeleteShotAttributeDefinitionMutationVariables>(DeleteShotAttributeDefinitionDocument, options);
      }
export type DeleteShotAttributeDefinitionMutationHookResult = ReturnType<typeof useDeleteShotAttributeDefinitionMutation>;
export type DeleteShotAttributeDefinitionMutationResult = ApolloReactCommon.MutationResult<DeleteShotAttributeDefinitionMutation>;
export type DeleteShotAttributeDefinitionMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteShotAttributeDefinitionMutation, DeleteShotAttributeDefinitionMutationVariables>;
export const CreateShotSelectAttributeOptionDocument = gql`
    mutation createShotSelectAttributeOption($definitionId: BigInteger!) {
  createShotSelectAttributeOption(
    createDTO: {attributeDefinitionId: $definitionId}
  ) {
    id
    name
  }
}
    `;
export type CreateShotSelectAttributeOptionMutationFn = ApolloReactCommon.MutationFunction<CreateShotSelectAttributeOptionMutation, CreateShotSelectAttributeOptionMutationVariables>;

/**
 * __useCreateShotSelectAttributeOptionMutation__
 *
 * To run a mutation, you first call `useCreateShotSelectAttributeOptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateShotSelectAttributeOptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createShotSelectAttributeOptionMutation, { data, loading, error }] = useCreateShotSelectAttributeOptionMutation({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *   },
 * });
 */
export function useCreateShotSelectAttributeOptionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateShotSelectAttributeOptionMutation, CreateShotSelectAttributeOptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateShotSelectAttributeOptionMutation, CreateShotSelectAttributeOptionMutationVariables>(CreateShotSelectAttributeOptionDocument, options);
      }
export type CreateShotSelectAttributeOptionMutationHookResult = ReturnType<typeof useCreateShotSelectAttributeOptionMutation>;
export type CreateShotSelectAttributeOptionMutationResult = ApolloReactCommon.MutationResult<CreateShotSelectAttributeOptionMutation>;
export type CreateShotSelectAttributeOptionMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateShotSelectAttributeOptionMutation, CreateShotSelectAttributeOptionMutationVariables>;
export const DeleteShotSelectAttributeOptionDocument = gql`
    mutation deleteShotSelectAttributeOption($optionId: BigInteger!) {
  deleteShotSelectAttributeOption(id: $optionId) {
    id
  }
}
    `;
export type DeleteShotSelectAttributeOptionMutationFn = ApolloReactCommon.MutationFunction<DeleteShotSelectAttributeOptionMutation, DeleteShotSelectAttributeOptionMutationVariables>;

/**
 * __useDeleteShotSelectAttributeOptionMutation__
 *
 * To run a mutation, you first call `useDeleteShotSelectAttributeOptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteShotSelectAttributeOptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteShotSelectAttributeOptionMutation, { data, loading, error }] = useDeleteShotSelectAttributeOptionMutation({
 *   variables: {
 *      optionId: // value for 'optionId'
 *   },
 * });
 */
export function useDeleteShotSelectAttributeOptionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteShotSelectAttributeOptionMutation, DeleteShotSelectAttributeOptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteShotSelectAttributeOptionMutation, DeleteShotSelectAttributeOptionMutationVariables>(DeleteShotSelectAttributeOptionDocument, options);
      }
export type DeleteShotSelectAttributeOptionMutationHookResult = ReturnType<typeof useDeleteShotSelectAttributeOptionMutation>;
export type DeleteShotSelectAttributeOptionMutationResult = ApolloReactCommon.MutationResult<DeleteShotSelectAttributeOptionMutation>;
export type DeleteShotSelectAttributeOptionMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteShotSelectAttributeOptionMutation, DeleteShotSelectAttributeOptionMutationVariables>;
export const UpdateShotSelectAttributeOptionDocument = gql`
    mutation updateShotSelectAttributeOption($id: BigInteger!, $name: String!) {
  updateShotSelectAttributeOption(editDTO: {id: $id, name: $name}) {
    id
  }
}
    `;
export type UpdateShotSelectAttributeOptionMutationFn = ApolloReactCommon.MutationFunction<UpdateShotSelectAttributeOptionMutation, UpdateShotSelectAttributeOptionMutationVariables>;

/**
 * __useUpdateShotSelectAttributeOptionMutation__
 *
 * To run a mutation, you first call `useUpdateShotSelectAttributeOptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotSelectAttributeOptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotSelectAttributeOptionMutation, { data, loading, error }] = useUpdateShotSelectAttributeOptionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateShotSelectAttributeOptionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotSelectAttributeOptionMutation, UpdateShotSelectAttributeOptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotSelectAttributeOptionMutation, UpdateShotSelectAttributeOptionMutationVariables>(UpdateShotSelectAttributeOptionDocument, options);
      }
export type UpdateShotSelectAttributeOptionMutationHookResult = ReturnType<typeof useUpdateShotSelectAttributeOptionMutation>;
export type UpdateShotSelectAttributeOptionMutationResult = ApolloReactCommon.MutationResult<UpdateShotSelectAttributeOptionMutation>;
export type UpdateShotSelectAttributeOptionMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotSelectAttributeOptionMutation, UpdateShotSelectAttributeOptionMutationVariables>;
export const AddCollaborationDocument = gql`
    mutation addCollaboration($shotlistId: String!, $email: String!) {
  addCollaboration(createDTO: {shotlistId: $shotlistId, email: $email}) {
    id
    user {
      id
      email
      name
      auth0Sub
    }
    collaborationType
    collaborationState
  }
}
    `;
export type AddCollaborationMutationFn = ApolloReactCommon.MutationFunction<AddCollaborationMutation, AddCollaborationMutationVariables>;

/**
 * __useAddCollaborationMutation__
 *
 * To run a mutation, you first call `useAddCollaborationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddCollaborationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addCollaborationMutation, { data, loading, error }] = useAddCollaborationMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      email: // value for 'email'
 *   },
 * });
 */
export function useAddCollaborationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AddCollaborationMutation, AddCollaborationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AddCollaborationMutation, AddCollaborationMutationVariables>(AddCollaborationDocument, options);
      }
export type AddCollaborationMutationHookResult = ReturnType<typeof useAddCollaborationMutation>;
export type AddCollaborationMutationResult = ApolloReactCommon.MutationResult<AddCollaborationMutation>;
export type AddCollaborationMutationOptions = ApolloReactCommon.BaseMutationOptions<AddCollaborationMutation, AddCollaborationMutationVariables>;
export const UpdateCollaborationDocument = gql`
    mutation updateCollaboration($collaborationId: String!, $collaborationType: CollaborationType!) {
  editCollaboration(
    editDTO: {id: $collaborationId, collaborationType: $collaborationType}
  ) {
    id
    collaborationType
  }
}
    `;
export type UpdateCollaborationMutationFn = ApolloReactCommon.MutationFunction<UpdateCollaborationMutation, UpdateCollaborationMutationVariables>;

/**
 * __useUpdateCollaborationMutation__
 *
 * To run a mutation, you first call `useUpdateCollaborationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCollaborationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCollaborationMutation, { data, loading, error }] = useUpdateCollaborationMutation({
 *   variables: {
 *      collaborationId: // value for 'collaborationId'
 *      collaborationType: // value for 'collaborationType'
 *   },
 * });
 */
export function useUpdateCollaborationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateCollaborationMutation, UpdateCollaborationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateCollaborationMutation, UpdateCollaborationMutationVariables>(UpdateCollaborationDocument, options);
      }
export type UpdateCollaborationMutationHookResult = ReturnType<typeof useUpdateCollaborationMutation>;
export type UpdateCollaborationMutationResult = ApolloReactCommon.MutationResult<UpdateCollaborationMutation>;
export type UpdateCollaborationMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateCollaborationMutation, UpdateCollaborationMutationVariables>;
export const DeleteCollaborationDocument = gql`
    mutation deleteCollaboration($collaborationId: String!) {
  deleteCollaboration(id: $collaborationId) {
    id
  }
}
    `;
export type DeleteCollaborationMutationFn = ApolloReactCommon.MutationFunction<DeleteCollaborationMutation, DeleteCollaborationMutationVariables>;

/**
 * __useDeleteCollaborationMutation__
 *
 * To run a mutation, you first call `useDeleteCollaborationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteCollaborationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteCollaborationMutation, { data, loading, error }] = useDeleteCollaborationMutation({
 *   variables: {
 *      collaborationId: // value for 'collaborationId'
 *   },
 * });
 */
export function useDeleteCollaborationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteCollaborationMutation, DeleteCollaborationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteCollaborationMutation, DeleteCollaborationMutationVariables>(DeleteCollaborationDocument, options);
      }
export type DeleteCollaborationMutationHookResult = ReturnType<typeof useDeleteCollaborationMutation>;
export type DeleteCollaborationMutationResult = ApolloReactCommon.MutationResult<DeleteCollaborationMutation>;
export type DeleteCollaborationMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteCollaborationMutation, DeleteCollaborationMutationVariables>;
export const RefreshCollaborationDocument = gql`
    mutation refreshCollaboration($collaborationId: String!) {
  refreshCollaboration(id: $collaborationId) {
    id
  }
}
    `;
export type RefreshCollaborationMutationFn = ApolloReactCommon.MutationFunction<RefreshCollaborationMutation, RefreshCollaborationMutationVariables>;

/**
 * __useRefreshCollaborationMutation__
 *
 * To run a mutation, you first call `useRefreshCollaborationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRefreshCollaborationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [refreshCollaborationMutation, { data, loading, error }] = useRefreshCollaborationMutation({
 *   variables: {
 *      collaborationId: // value for 'collaborationId'
 *   },
 * });
 */
export function useRefreshCollaborationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RefreshCollaborationMutation, RefreshCollaborationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RefreshCollaborationMutation, RefreshCollaborationMutationVariables>(RefreshCollaborationDocument, options);
      }
export type RefreshCollaborationMutationHookResult = ReturnType<typeof useRefreshCollaborationMutation>;
export type RefreshCollaborationMutationResult = ApolloReactCommon.MutationResult<RefreshCollaborationMutation>;
export type RefreshCollaborationMutationOptions = ApolloReactCommon.BaseMutationOptions<RefreshCollaborationMutation, RefreshCollaborationMutationVariables>;
export const LeaveCollaborationDocument = gql`
    mutation leaveCollaboration($shotlistId: String!) {
  leaveCollaboration(shotlistId: $shotlistId) {
    id
  }
}
    `;
export type LeaveCollaborationMutationFn = ApolloReactCommon.MutationFunction<LeaveCollaborationMutation, LeaveCollaborationMutationVariables>;

/**
 * __useLeaveCollaborationMutation__
 *
 * To run a mutation, you first call `useLeaveCollaborationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLeaveCollaborationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [leaveCollaborationMutation, { data, loading, error }] = useLeaveCollaborationMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *   },
 * });
 */
export function useLeaveCollaborationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LeaveCollaborationMutation, LeaveCollaborationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<LeaveCollaborationMutation, LeaveCollaborationMutationVariables>(LeaveCollaborationDocument, options);
      }
export type LeaveCollaborationMutationHookResult = ReturnType<typeof useLeaveCollaborationMutation>;
export type LeaveCollaborationMutationResult = ApolloReactCommon.MutationResult<LeaveCollaborationMutation>;
export type LeaveCollaborationMutationOptions = ApolloReactCommon.BaseMutationOptions<LeaveCollaborationMutation, LeaveCollaborationMutationVariables>;
export const ShotlistForExportDocument = gql`
    query shotlistForExport($id: String!) {
  shotlist(id: $id) {
    id
    name
    scenes {
      id
      position
      attributes {
        id
        definition {
          id
          position
        }
        ... on SceneSingleSelectAttributeDTO {
          singleSelectValue {
            id
            name
          }
        }
        ... on SceneMultiSelectAttributeDTO {
          multiSelectValue {
            id
            name
          }
        }
        ... on SceneTextAttributeDTO {
          textValue
        }
      }
      shots {
        id
        position
        attributes {
          id
          definition {
            id
            position
          }
          ... on ShotSingleSelectAttributeDTO {
            singleSelectValue {
              id
              name
            }
          }
          ... on ShotMultiSelectAttributeDTO {
            multiSelectValue {
              id
              name
            }
          }
          ... on ShotTextAttributeDTO {
            textValue
          }
        }
        sceneId
      }
    }
    sceneAttributeDefinitions {
      id
      name
    }
    shotAttributeDefinitions {
      id
      name
    }
  }
}
    `;

/**
 * __useShotlistForExportQuery__
 *
 * To run a query within a React component, call `useShotlistForExportQuery` and pass it any options that fit your needs.
 * When your component renders, `useShotlistForExportQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useShotlistForExportQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useShotlistForExportQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ShotlistForExportQuery, ShotlistForExportQueryVariables> & ({ variables: ShotlistForExportQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ShotlistForExportQuery, ShotlistForExportQueryVariables>(ShotlistForExportDocument, options);
      }
export function useShotlistForExportLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ShotlistForExportQuery, ShotlistForExportQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ShotlistForExportQuery, ShotlistForExportQueryVariables>(ShotlistForExportDocument, options);
        }
// @ts-ignore
export function useShotlistForExportSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ShotlistForExportQuery, ShotlistForExportQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ShotlistForExportQuery, ShotlistForExportQueryVariables>;
export function useShotlistForExportSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ShotlistForExportQuery, ShotlistForExportQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ShotlistForExportQuery | undefined, ShotlistForExportQueryVariables>;
export function useShotlistForExportSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ShotlistForExportQuery, ShotlistForExportQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ShotlistForExportQuery, ShotlistForExportQueryVariables>(ShotlistForExportDocument, options);
        }
export type ShotlistForExportQueryHookResult = ReturnType<typeof useShotlistForExportQuery>;
export type ShotlistForExportLazyQueryHookResult = ReturnType<typeof useShotlistForExportLazyQuery>;
export type ShotlistForExportSuspenseQueryHookResult = ReturnType<typeof useShotlistForExportSuspenseQuery>;
export type ShotlistForExportQueryResult = ApolloReactCommon.QueryResult<ShotlistForExportQuery, ShotlistForExportQueryVariables>;
export const UpdateShotlistNameDocument = gql`
    mutation updateShotlistName($shotlistId: String!, $name: String!) {
  updateShotlist(editDTO: {id: $shotlistId, name: $name}) {
    id
    name
  }
}
    `;
export type UpdateShotlistNameMutationFn = ApolloReactCommon.MutationFunction<UpdateShotlistNameMutation, UpdateShotlistNameMutationVariables>;

/**
 * __useUpdateShotlistNameMutation__
 *
 * To run a mutation, you first call `useUpdateShotlistNameMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotlistNameMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotlistNameMutation, { data, loading, error }] = useUpdateShotlistNameMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateShotlistNameMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotlistNameMutation, UpdateShotlistNameMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotlistNameMutation, UpdateShotlistNameMutationVariables>(UpdateShotlistNameDocument, options);
      }
export type UpdateShotlistNameMutationHookResult = ReturnType<typeof useUpdateShotlistNameMutation>;
export type UpdateShotlistNameMutationResult = ApolloReactCommon.MutationResult<UpdateShotlistNameMutation>;
export type UpdateShotlistNameMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotlistNameMutation, UpdateShotlistNameMutationVariables>;
export const DeleteShotlistDocument = gql`
    mutation deleteShotlist($id: String!) {
  deleteShotlist(id: $id) {
    id
  }
}
    `;
export type DeleteShotlistMutationFn = ApolloReactCommon.MutationFunction<DeleteShotlistMutation, DeleteShotlistMutationVariables>;

/**
 * __useDeleteShotlistMutation__
 *
 * To run a mutation, you first call `useDeleteShotlistMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteShotlistMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteShotlistMutation, { data, loading, error }] = useDeleteShotlistMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteShotlistMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteShotlistMutation, DeleteShotlistMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteShotlistMutation, DeleteShotlistMutationVariables>(DeleteShotlistDocument, options);
      }
export type DeleteShotlistMutationHookResult = ReturnType<typeof useDeleteShotlistMutation>;
export type DeleteShotlistMutationResult = ApolloReactCommon.MutationResult<DeleteShotlistMutation>;
export type DeleteShotlistMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteShotlistMutation, DeleteShotlistMutationVariables>;
export const ArchiveShotlistDocument = gql`
    mutation archiveShotlist($id: String!, $isArchived: Boolean!) {
  updateShotlistAsOwner(editDTO: {id: $id, isArchived: $isArchived}) {
    id
  }
}
    `;
export type ArchiveShotlistMutationFn = ApolloReactCommon.MutationFunction<ArchiveShotlistMutation, ArchiveShotlistMutationVariables>;

/**
 * __useArchiveShotlistMutation__
 *
 * To run a mutation, you first call `useArchiveShotlistMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useArchiveShotlistMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [archiveShotlistMutation, { data, loading, error }] = useArchiveShotlistMutation({
 *   variables: {
 *      id: // value for 'id'
 *      isArchived: // value for 'isArchived'
 *   },
 * });
 */
export function useArchiveShotlistMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ArchiveShotlistMutation, ArchiveShotlistMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ArchiveShotlistMutation, ArchiveShotlistMutationVariables>(ArchiveShotlistDocument, options);
      }
export type ArchiveShotlistMutationHookResult = ReturnType<typeof useArchiveShotlistMutation>;
export type ArchiveShotlistMutationResult = ApolloReactCommon.MutationResult<ArchiveShotlistMutation>;
export type ArchiveShotlistMutationOptions = ApolloReactCommon.BaseMutationOptions<ArchiveShotlistMutation, ArchiveShotlistMutationVariables>;
export const DataDocument = gql`
    query data($shotlistId: String!) {
  shotlist(id: $shotlistId) {
    id
    name
    template {
      name
    }
    sceneCount
    shotCount
    editedAt
    createdAt
    owner {
      id
      name
      tier
      shotlistCount
      email
    }
    collaborations {
      id
      user {
        id
        email
        name
        auth0Sub
      }
      collaborationState
      collaborationType
    }
    scenes {
      attributes {
        ... on SceneSingleSelectAttributeDTO {
          singleSelectValue {
            id
            name
          }
        }
        ... on SceneMultiSelectAttributeDTO {
          multiSelectValue {
            id
            name
          }
        }
        ... on SceneTextAttributeDTO {
          textValue
        }
      }
    }
  }
  shotAttributeDefinitions(shotlistId: $shotlistId) {
    id
    name
    position
    ... on ShotSingleSelectAttributeDefinitionDTO {
      options {
        id
        name
      }
    }
    ... on ShotMultiSelectAttributeDefinitionDTO {
      options {
        id
        name
      }
    }
  }
  sceneAttributeDefinitions(shotlistId: $shotlistId) {
    id
    name
    position
    ... on SceneSingleSelectAttributeDefinitionDTO {
      options {
        id
        name
      }
    }
    ... on SceneMultiSelectAttributeDefinitionDTO {
      options {
        id
        name
      }
    }
  }
}
    `;

/**
 * __useDataQuery__
 *
 * To run a query within a React component, call `useDataQuery` and pass it any options that fit your needs.
 * When your component renders, `useDataQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDataQuery({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *   },
 * });
 */
export function useDataQuery(baseOptions: ApolloReactHooks.QueryHookOptions<DataQuery, DataQueryVariables> & ({ variables: DataQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<DataQuery, DataQueryVariables>(DataDocument, options);
      }
export function useDataLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<DataQuery, DataQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<DataQuery, DataQueryVariables>(DataDocument, options);
        }
// @ts-ignore
export function useDataSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<DataQuery, DataQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DataQuery, DataQueryVariables>;
export function useDataSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DataQuery, DataQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DataQuery | undefined, DataQueryVariables>;
export function useDataSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DataQuery, DataQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<DataQuery, DataQueryVariables>(DataDocument, options);
        }
export type DataQueryHookResult = ReturnType<typeof useDataQuery>;
export type DataLazyQueryHookResult = ReturnType<typeof useDataLazyQuery>;
export type DataSuspenseQueryHookResult = ReturnType<typeof useDataSuspenseQuery>;
export type DataQueryResult = ApolloReactCommon.QueryResult<DataQuery, DataQueryVariables>;
export const DeleteSceneDocument = gql`
    mutation deleteScene($sceneId: String!) {
  deleteScene(id: $sceneId) {
    id
  }
}
    `;
export type DeleteSceneMutationFn = ApolloReactCommon.MutationFunction<DeleteSceneMutation, DeleteSceneMutationVariables>;

/**
 * __useDeleteSceneMutation__
 *
 * To run a mutation, you first call `useDeleteSceneMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteSceneMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteSceneMutation, { data, loading, error }] = useDeleteSceneMutation({
 *   variables: {
 *      sceneId: // value for 'sceneId'
 *   },
 * });
 */
export function useDeleteSceneMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteSceneMutation, DeleteSceneMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteSceneMutation, DeleteSceneMutationVariables>(DeleteSceneDocument, options);
      }
export type DeleteSceneMutationHookResult = ReturnType<typeof useDeleteSceneMutation>;
export type DeleteSceneMutationResult = ApolloReactCommon.MutationResult<DeleteSceneMutation>;
export type DeleteSceneMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteSceneMutation, DeleteSceneMutationVariables>;
export const CreateSceneOptionDocument = gql`
    mutation createSceneOption($definitionId: BigInteger!, $name: String!) {
  createSceneSelectAttributeOption(
    createDTO: {attributeDefinitionId: $definitionId, name: $name}
  ) {
    id
    name
  }
}
    `;
export type CreateSceneOptionMutationFn = ApolloReactCommon.MutationFunction<CreateSceneOptionMutation, CreateSceneOptionMutationVariables>;

/**
 * __useCreateSceneOptionMutation__
 *
 * To run a mutation, you first call `useCreateSceneOptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSceneOptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSceneOptionMutation, { data, loading, error }] = useCreateSceneOptionMutation({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useCreateSceneOptionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateSceneOptionMutation, CreateSceneOptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateSceneOptionMutation, CreateSceneOptionMutationVariables>(CreateSceneOptionDocument, options);
      }
export type CreateSceneOptionMutationHookResult = ReturnType<typeof useCreateSceneOptionMutation>;
export type CreateSceneOptionMutationResult = ApolloReactCommon.MutationResult<CreateSceneOptionMutation>;
export type CreateSceneOptionMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateSceneOptionMutation, CreateSceneOptionMutationVariables>;
export const UpdateSceneAttributeDocument = gql`
    mutation updateSceneAttribute($id: BigInteger!, $textValue: String, $singleSelectValue: BigInteger, $multiSelectValue: [BigInteger]) {
  updateSceneAttribute(
    editDTO: {id: $id, textValue: $textValue, singleSelectValue: $singleSelectValue, multiSelectValue: $multiSelectValue}
  ) {
    id
  }
}
    `;
export type UpdateSceneAttributeMutationFn = ApolloReactCommon.MutationFunction<UpdateSceneAttributeMutation, UpdateSceneAttributeMutationVariables>;

/**
 * __useUpdateSceneAttributeMutation__
 *
 * To run a mutation, you first call `useUpdateSceneAttributeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSceneAttributeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSceneAttributeMutation, { data, loading, error }] = useUpdateSceneAttributeMutation({
 *   variables: {
 *      id: // value for 'id'
 *      textValue: // value for 'textValue'
 *      singleSelectValue: // value for 'singleSelectValue'
 *      multiSelectValue: // value for 'multiSelectValue'
 *   },
 * });
 */
export function useUpdateSceneAttributeMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateSceneAttributeMutation, UpdateSceneAttributeMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateSceneAttributeMutation, UpdateSceneAttributeMutationVariables>(UpdateSceneAttributeDocument, options);
      }
export type UpdateSceneAttributeMutationHookResult = ReturnType<typeof useUpdateSceneAttributeMutation>;
export type UpdateSceneAttributeMutationResult = ApolloReactCommon.MutationResult<UpdateSceneAttributeMutation>;
export type UpdateSceneAttributeMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateSceneAttributeMutation, UpdateSceneAttributeMutationVariables>;
export const UpdateSceneDocument = gql`
    mutation updateScene($id: String!, $position: Int!) {
  updateScene(editDTO: {id: $id, position: $position}) {
    id
    position
  }
}
    `;
export type UpdateSceneMutationFn = ApolloReactCommon.MutationFunction<UpdateSceneMutation, UpdateSceneMutationVariables>;

/**
 * __useUpdateSceneMutation__
 *
 * To run a mutation, you first call `useUpdateSceneMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSceneMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSceneMutation, { data, loading, error }] = useUpdateSceneMutation({
 *   variables: {
 *      id: // value for 'id'
 *      position: // value for 'position'
 *   },
 * });
 */
export function useUpdateSceneMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateSceneMutation, UpdateSceneMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateSceneMutation, UpdateSceneMutationVariables>(UpdateSceneDocument, options);
      }
export type UpdateSceneMutationHookResult = ReturnType<typeof useUpdateSceneMutation>;
export type UpdateSceneMutationResult = ApolloReactCommon.MutationResult<UpdateSceneMutation>;
export type UpdateSceneMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateSceneMutation, UpdateSceneMutationVariables>;
export const CreateSceneDocument = gql`
    mutation createScene($shotlistId: String!) {
  createScene(shotlistId: $shotlistId) {
    id
    position
    attributes {
      id
      definition {
        id
        name
        position
      }
      ... on SceneSingleSelectAttributeDTO {
        singleSelectValue {
          id
          name
        }
      }
      ... on SceneMultiSelectAttributeDTO {
        multiSelectValue {
          id
          name
        }
      }
      ... on SceneTextAttributeDTO {
        textValue
      }
    }
  }
}
    `;
export type CreateSceneMutationFn = ApolloReactCommon.MutationFunction<CreateSceneMutation, CreateSceneMutationVariables>;

/**
 * __useCreateSceneMutation__
 *
 * To run a mutation, you first call `useCreateSceneMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSceneMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSceneMutation, { data, loading, error }] = useCreateSceneMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *   },
 * });
 */
export function useCreateSceneMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateSceneMutation, CreateSceneMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateSceneMutation, CreateSceneMutationVariables>(CreateSceneDocument, options);
      }
export type CreateSceneMutationHookResult = ReturnType<typeof useCreateSceneMutation>;
export type CreateSceneMutationResult = ApolloReactCommon.MutationResult<CreateSceneMutation>;
export type CreateSceneMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateSceneMutation, CreateSceneMutationVariables>;
export const UpdateShotlistDocument = gql`
    mutation updateShotlist($shotlistId: String!, $name: String!) {
  updateShotlist(editDTO: {id: $shotlistId, name: $name}) {
    id
    name
  }
}
    `;
export type UpdateShotlistMutationFn = ApolloReactCommon.MutationFunction<UpdateShotlistMutation, UpdateShotlistMutationVariables>;

/**
 * __useUpdateShotlistMutation__
 *
 * To run a mutation, you first call `useUpdateShotlistMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotlistMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotlistMutation, { data, loading, error }] = useUpdateShotlistMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateShotlistMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotlistMutation, UpdateShotlistMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotlistMutation, UpdateShotlistMutationVariables>(UpdateShotlistDocument, options);
      }
export type UpdateShotlistMutationHookResult = ReturnType<typeof useUpdateShotlistMutation>;
export type UpdateShotlistMutationResult = ApolloReactCommon.MutationResult<UpdateShotlistMutation>;
export type UpdateShotlistMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotlistMutation, UpdateShotlistMutationVariables>;
export const UpdateShotAttributeDocument = gql`
    mutation updateShotAttribute($id: BigInteger!, $textValue: String, $singleSelectValue: BigInteger, $multiSelectValue: [BigInteger]) {
  updateShotAttribute(
    editDTO: {id: $id, textValue: $textValue, singleSelectValue: $singleSelectValue, multiSelectValue: $multiSelectValue}
  ) {
    id
  }
}
    `;
export type UpdateShotAttributeMutationFn = ApolloReactCommon.MutationFunction<UpdateShotAttributeMutation, UpdateShotAttributeMutationVariables>;

/**
 * __useUpdateShotAttributeMutation__
 *
 * To run a mutation, you first call `useUpdateShotAttributeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotAttributeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotAttributeMutation, { data, loading, error }] = useUpdateShotAttributeMutation({
 *   variables: {
 *      id: // value for 'id'
 *      textValue: // value for 'textValue'
 *      singleSelectValue: // value for 'singleSelectValue'
 *      multiSelectValue: // value for 'multiSelectValue'
 *   },
 * });
 */
export function useUpdateShotAttributeMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotAttributeMutation, UpdateShotAttributeMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotAttributeMutation, UpdateShotAttributeMutationVariables>(UpdateShotAttributeDocument, options);
      }
export type UpdateShotAttributeMutationHookResult = ReturnType<typeof useUpdateShotAttributeMutation>;
export type UpdateShotAttributeMutationResult = ApolloReactCommon.MutationResult<UpdateShotAttributeMutation>;
export type UpdateShotAttributeMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotAttributeMutation, UpdateShotAttributeMutationVariables>;
export const UpdateCommentDocument = gql`
    mutation updateComment($id: String!, $text: String!) {
  updateComment(updateDTO: {id: $id, text: $text}) {
    id
  }
}
    `;
export type UpdateCommentMutationFn = ApolloReactCommon.MutationFunction<UpdateCommentMutation, UpdateCommentMutationVariables>;

/**
 * __useUpdateCommentMutation__
 *
 * To run a mutation, you first call `useUpdateCommentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCommentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCommentMutation, { data, loading, error }] = useUpdateCommentMutation({
 *   variables: {
 *      id: // value for 'id'
 *      text: // value for 'text'
 *   },
 * });
 */
export function useUpdateCommentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateCommentMutation, UpdateCommentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateCommentMutation, UpdateCommentMutationVariables>(UpdateCommentDocument, options);
      }
export type UpdateCommentMutationHookResult = ReturnType<typeof useUpdateCommentMutation>;
export type UpdateCommentMutationResult = ApolloReactCommon.MutationResult<UpdateCommentMutation>;
export type UpdateCommentMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateCommentMutation, UpdateCommentMutationVariables>;
export const ArchiveCommentDocument = gql`
    mutation archiveComment($id: String!) {
  updateComment(updateDTO: {id: $id, isArchived: true}) {
    id
  }
}
    `;
export type ArchiveCommentMutationFn = ApolloReactCommon.MutationFunction<ArchiveCommentMutation, ArchiveCommentMutationVariables>;

/**
 * __useArchiveCommentMutation__
 *
 * To run a mutation, you first call `useArchiveCommentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useArchiveCommentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [archiveCommentMutation, { data, loading, error }] = useArchiveCommentMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useArchiveCommentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ArchiveCommentMutation, ArchiveCommentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ArchiveCommentMutation, ArchiveCommentMutationVariables>(ArchiveCommentDocument, options);
      }
export type ArchiveCommentMutationHookResult = ReturnType<typeof useArchiveCommentMutation>;
export type ArchiveCommentMutationResult = ApolloReactCommon.MutationResult<ArchiveCommentMutation>;
export type ArchiveCommentMutationOptions = ApolloReactCommon.BaseMutationOptions<ArchiveCommentMutation, ArchiveCommentMutationVariables>;
export const AddCommentDocument = gql`
    mutation addComment($id: String!, $shotId: String!, $text: String!) {
  addComment(createDTO: {id: $id, shotId: $shotId, text: $text}) {
    id
  }
}
    `;
export type AddCommentMutationFn = ApolloReactCommon.MutationFunction<AddCommentMutation, AddCommentMutationVariables>;

/**
 * __useAddCommentMutation__
 *
 * To run a mutation, you first call `useAddCommentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddCommentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addCommentMutation, { data, loading, error }] = useAddCommentMutation({
 *   variables: {
 *      id: // value for 'id'
 *      shotId: // value for 'shotId'
 *      text: // value for 'text'
 *   },
 * });
 */
export function useAddCommentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AddCommentMutation, AddCommentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AddCommentMutation, AddCommentMutationVariables>(AddCommentDocument, options);
      }
export type AddCommentMutationHookResult = ReturnType<typeof useAddCommentMutation>;
export type AddCommentMutationResult = ApolloReactCommon.MutationResult<AddCommentMutation>;
export type AddCommentMutationOptions = ApolloReactCommon.BaseMutationOptions<AddCommentMutation, AddCommentMutationVariables>;
export const CreateShotOptionDocument = gql`
    mutation createShotOption($definitionId: BigInteger!, $name: String!) {
  createShotSelectAttributeOption(
    createDTO: {attributeDefinitionId: $definitionId, name: $name}
  ) {
    id
    name
  }
}
    `;
export type CreateShotOptionMutationFn = ApolloReactCommon.MutationFunction<CreateShotOptionMutation, CreateShotOptionMutationVariables>;

/**
 * __useCreateShotOptionMutation__
 *
 * To run a mutation, you first call `useCreateShotOptionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateShotOptionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createShotOptionMutation, { data, loading, error }] = useCreateShotOptionMutation({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useCreateShotOptionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateShotOptionMutation, CreateShotOptionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateShotOptionMutation, CreateShotOptionMutationVariables>(CreateShotOptionDocument, options);
      }
export type CreateShotOptionMutationHookResult = ReturnType<typeof useCreateShotOptionMutation>;
export type CreateShotOptionMutationResult = ApolloReactCommon.MutationResult<CreateShotOptionMutation>;
export type CreateShotOptionMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateShotOptionMutation, CreateShotOptionMutationVariables>;
export const DeleteShotDocument = gql`
    mutation deleteShot($shotId: String!) {
  deleteShot(id: $shotId) {
    id
  }
}
    `;
export type DeleteShotMutationFn = ApolloReactCommon.MutationFunction<DeleteShotMutation, DeleteShotMutationVariables>;

/**
 * __useDeleteShotMutation__
 *
 * To run a mutation, you first call `useDeleteShotMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteShotMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteShotMutation, { data, loading, error }] = useDeleteShotMutation({
 *   variables: {
 *      shotId: // value for 'shotId'
 *   },
 * });
 */
export function useDeleteShotMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteShotMutation, DeleteShotMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteShotMutation, DeleteShotMutationVariables>(DeleteShotDocument, options);
      }
export type DeleteShotMutationHookResult = ReturnType<typeof useDeleteShotMutation>;
export type DeleteShotMutationResult = ApolloReactCommon.MutationResult<DeleteShotMutation>;
export type DeleteShotMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteShotMutation, DeleteShotMutationVariables>;
export const ShotsDocument = gql`
    query shots($sceneId: String!) {
  shots(sceneId: $sceneId) {
    id
    position
    attributes {
      id
      definition {
        id
        name
        position
      }
      ... on ShotSingleSelectAttributeDTO {
        singleSelectValue {
          id
          name
        }
      }
      ... on ShotMultiSelectAttributeDTO {
        multiSelectValue {
          id
          name
        }
      }
      ... on ShotTextAttributeDTO {
        textValue
      }
    }
    activeComments {
      id
      owner {
        id
        name
      }
      text
      edited
      shotId
      createdAt
    }
    sceneId
  }
}
    `;

/**
 * __useShotsQuery__
 *
 * To run a query within a React component, call `useShotsQuery` and pass it any options that fit your needs.
 * When your component renders, `useShotsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useShotsQuery({
 *   variables: {
 *      sceneId: // value for 'sceneId'
 *   },
 * });
 */
export function useShotsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ShotsQuery, ShotsQueryVariables> & ({ variables: ShotsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ShotsQuery, ShotsQueryVariables>(ShotsDocument, options);
      }
export function useShotsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ShotsQuery, ShotsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ShotsQuery, ShotsQueryVariables>(ShotsDocument, options);
        }
// @ts-ignore
export function useShotsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ShotsQuery, ShotsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ShotsQuery, ShotsQueryVariables>;
export function useShotsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ShotsQuery, ShotsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ShotsQuery | undefined, ShotsQueryVariables>;
export function useShotsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ShotsQuery, ShotsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ShotsQuery, ShotsQueryVariables>(ShotsDocument, options);
        }
export type ShotsQueryHookResult = ReturnType<typeof useShotsQuery>;
export type ShotsLazyQueryHookResult = ReturnType<typeof useShotsLazyQuery>;
export type ShotsSuspenseQueryHookResult = ReturnType<typeof useShotsSuspenseQuery>;
export type ShotsQueryResult = ApolloReactCommon.QueryResult<ShotsQuery, ShotsQueryVariables>;
export const CreateShotDocument = gql`
    mutation createShot($sceneId: String!) {
  createShot(sceneId: $sceneId) {
    id
    position
    attributes {
      id
      definition {
        id
        name
        position
      }
      ... on ShotSingleSelectAttributeDTO {
        singleSelectValue {
          id
          name
        }
      }
      ... on ShotMultiSelectAttributeDTO {
        multiSelectValue {
          id
          name
        }
      }
      ... on ShotTextAttributeDTO {
        textValue
      }
    }
  }
}
    `;
export type CreateShotMutationFn = ApolloReactCommon.MutationFunction<CreateShotMutation, CreateShotMutationVariables>;

/**
 * __useCreateShotMutation__
 *
 * To run a mutation, you first call `useCreateShotMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateShotMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createShotMutation, { data, loading, error }] = useCreateShotMutation({
 *   variables: {
 *      sceneId: // value for 'sceneId'
 *   },
 * });
 */
export function useCreateShotMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateShotMutation, CreateShotMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateShotMutation, CreateShotMutationVariables>(CreateShotDocument, options);
      }
export type CreateShotMutationHookResult = ReturnType<typeof useCreateShotMutation>;
export type CreateShotMutationResult = ApolloReactCommon.MutationResult<CreateShotMutation>;
export type CreateShotMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateShotMutation, CreateShotMutationVariables>;
export const UpdateShotDocument = gql`
    mutation updateShot($id: String!, $position: Int!) {
  updateShot(editDTO: {id: $id, position: $position}) {
    id
    position
  }
}
    `;
export type UpdateShotMutationFn = ApolloReactCommon.MutationFunction<UpdateShotMutation, UpdateShotMutationVariables>;

/**
 * __useUpdateShotMutation__
 *
 * To run a mutation, you first call `useUpdateShotMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotMutation, { data, loading, error }] = useUpdateShotMutation({
 *   variables: {
 *      id: // value for 'id'
 *      position: // value for 'position'
 *   },
 * });
 */
export function useUpdateShotMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotMutation, UpdateShotMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotMutation, UpdateShotMutationVariables>(UpdateShotDocument, options);
      }
export type UpdateShotMutationHookResult = ReturnType<typeof useUpdateShotMutation>;
export type UpdateShotMutationResult = ApolloReactCommon.MutationResult<UpdateShotMutation>;
export type UpdateShotMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotMutation, UpdateShotMutationVariables>;
export const CreateSceneAttributeTemplateDocument = gql`
    mutation createSceneAttributeTemplate($templateId: String!, $attributeType: SceneAttributeType!) {
  createSceneAttributeTemplate(
    createDTO: {templateId: $templateId, type: $attributeType}
  ) {
    id
    name
    position
  }
}
    `;
export type CreateSceneAttributeTemplateMutationFn = ApolloReactCommon.MutationFunction<CreateSceneAttributeTemplateMutation, CreateSceneAttributeTemplateMutationVariables>;

/**
 * __useCreateSceneAttributeTemplateMutation__
 *
 * To run a mutation, you first call `useCreateSceneAttributeTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSceneAttributeTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSceneAttributeTemplateMutation, { data, loading, error }] = useCreateSceneAttributeTemplateMutation({
 *   variables: {
 *      templateId: // value for 'templateId'
 *      attributeType: // value for 'attributeType'
 *   },
 * });
 */
export function useCreateSceneAttributeTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateSceneAttributeTemplateMutation, CreateSceneAttributeTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateSceneAttributeTemplateMutation, CreateSceneAttributeTemplateMutationVariables>(CreateSceneAttributeTemplateDocument, options);
      }
export type CreateSceneAttributeTemplateMutationHookResult = ReturnType<typeof useCreateSceneAttributeTemplateMutation>;
export type CreateSceneAttributeTemplateMutationResult = ApolloReactCommon.MutationResult<CreateSceneAttributeTemplateMutation>;
export type CreateSceneAttributeTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateSceneAttributeTemplateMutation, CreateSceneAttributeTemplateMutationVariables>;
export const CreateShotAttributeTemplateDocument = gql`
    mutation createShotAttributeTemplate($templateId: String!, $attributeType: ShotAttributeType!) {
  createShotAttributeTemplate(
    createDTO: {templateId: $templateId, type: $attributeType}
  ) {
    id
    name
    position
  }
}
    `;
export type CreateShotAttributeTemplateMutationFn = ApolloReactCommon.MutationFunction<CreateShotAttributeTemplateMutation, CreateShotAttributeTemplateMutationVariables>;

/**
 * __useCreateShotAttributeTemplateMutation__
 *
 * To run a mutation, you first call `useCreateShotAttributeTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateShotAttributeTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createShotAttributeTemplateMutation, { data, loading, error }] = useCreateShotAttributeTemplateMutation({
 *   variables: {
 *      templateId: // value for 'templateId'
 *      attributeType: // value for 'attributeType'
 *   },
 * });
 */
export function useCreateShotAttributeTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateShotAttributeTemplateMutation, CreateShotAttributeTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateShotAttributeTemplateMutation, CreateShotAttributeTemplateMutationVariables>(CreateShotAttributeTemplateDocument, options);
      }
export type CreateShotAttributeTemplateMutationHookResult = ReturnType<typeof useCreateShotAttributeTemplateMutation>;
export type CreateShotAttributeTemplateMutationResult = ApolloReactCommon.MutationResult<CreateShotAttributeTemplateMutation>;
export type CreateShotAttributeTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateShotAttributeTemplateMutation, CreateShotAttributeTemplateMutationVariables>;
export const UpdateSceneAttributeTemplateNameDocument = gql`
    mutation updateSceneAttributeTemplateName($id: BigInteger!, $name: String!) {
  updateSceneAttributeTemplate(editDTO: {id: $id, name: $name}) {
    id
  }
}
    `;
export type UpdateSceneAttributeTemplateNameMutationFn = ApolloReactCommon.MutationFunction<UpdateSceneAttributeTemplateNameMutation, UpdateSceneAttributeTemplateNameMutationVariables>;

/**
 * __useUpdateSceneAttributeTemplateNameMutation__
 *
 * To run a mutation, you first call `useUpdateSceneAttributeTemplateNameMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSceneAttributeTemplateNameMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSceneAttributeTemplateNameMutation, { data, loading, error }] = useUpdateSceneAttributeTemplateNameMutation({
 *   variables: {
 *      id: // value for 'id'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateSceneAttributeTemplateNameMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateSceneAttributeTemplateNameMutation, UpdateSceneAttributeTemplateNameMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateSceneAttributeTemplateNameMutation, UpdateSceneAttributeTemplateNameMutationVariables>(UpdateSceneAttributeTemplateNameDocument, options);
      }
export type UpdateSceneAttributeTemplateNameMutationHookResult = ReturnType<typeof useUpdateSceneAttributeTemplateNameMutation>;
export type UpdateSceneAttributeTemplateNameMutationResult = ApolloReactCommon.MutationResult<UpdateSceneAttributeTemplateNameMutation>;
export type UpdateSceneAttributeTemplateNameMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateSceneAttributeTemplateNameMutation, UpdateSceneAttributeTemplateNameMutationVariables>;
export const DeleteSceneAttributeTemplateDocument = gql`
    mutation deleteSceneAttributeTemplate($definitionId: BigInteger!) {
  deleteSceneAttributeTemplate(id: $definitionId) {
    id
  }
}
    `;
export type DeleteSceneAttributeTemplateMutationFn = ApolloReactCommon.MutationFunction<DeleteSceneAttributeTemplateMutation, DeleteSceneAttributeTemplateMutationVariables>;

/**
 * __useDeleteSceneAttributeTemplateMutation__
 *
 * To run a mutation, you first call `useDeleteSceneAttributeTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteSceneAttributeTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteSceneAttributeTemplateMutation, { data, loading, error }] = useDeleteSceneAttributeTemplateMutation({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *   },
 * });
 */
export function useDeleteSceneAttributeTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteSceneAttributeTemplateMutation, DeleteSceneAttributeTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteSceneAttributeTemplateMutation, DeleteSceneAttributeTemplateMutationVariables>(DeleteSceneAttributeTemplateDocument, options);
      }
export type DeleteSceneAttributeTemplateMutationHookResult = ReturnType<typeof useDeleteSceneAttributeTemplateMutation>;
export type DeleteSceneAttributeTemplateMutationResult = ApolloReactCommon.MutationResult<DeleteSceneAttributeTemplateMutation>;
export type DeleteSceneAttributeTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteSceneAttributeTemplateMutation, DeleteSceneAttributeTemplateMutationVariables>;
export const CreateSceneSelectAttributeOptionTemplateDocument = gql`
    mutation createSceneSelectAttributeOptionTemplate($templateId: BigInteger!) {
  createSceneSelectAttributeOptionTemplate(attributeTemplateId: $templateId) {
    id
    name
  }
}
    `;
export type CreateSceneSelectAttributeOptionTemplateMutationFn = ApolloReactCommon.MutationFunction<CreateSceneSelectAttributeOptionTemplateMutation, CreateSceneSelectAttributeOptionTemplateMutationVariables>;

/**
 * __useCreateSceneSelectAttributeOptionTemplateMutation__
 *
 * To run a mutation, you first call `useCreateSceneSelectAttributeOptionTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSceneSelectAttributeOptionTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSceneSelectAttributeOptionTemplateMutation, { data, loading, error }] = useCreateSceneSelectAttributeOptionTemplateMutation({
 *   variables: {
 *      templateId: // value for 'templateId'
 *   },
 * });
 */
export function useCreateSceneSelectAttributeOptionTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateSceneSelectAttributeOptionTemplateMutation, CreateSceneSelectAttributeOptionTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateSceneSelectAttributeOptionTemplateMutation, CreateSceneSelectAttributeOptionTemplateMutationVariables>(CreateSceneSelectAttributeOptionTemplateDocument, options);
      }
export type CreateSceneSelectAttributeOptionTemplateMutationHookResult = ReturnType<typeof useCreateSceneSelectAttributeOptionTemplateMutation>;
export type CreateSceneSelectAttributeOptionTemplateMutationResult = ApolloReactCommon.MutationResult<CreateSceneSelectAttributeOptionTemplateMutation>;
export type CreateSceneSelectAttributeOptionTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateSceneSelectAttributeOptionTemplateMutation, CreateSceneSelectAttributeOptionTemplateMutationVariables>;
export const DeleteSceneSelectAttributeOptionTemplateDocument = gql`
    mutation deleteSceneSelectAttributeOptionTemplate($optionId: BigInteger!) {
  deleteSceneSelectAttributeOptionTemplate(id: $optionId) {
    id
  }
}
    `;
export type DeleteSceneSelectAttributeOptionTemplateMutationFn = ApolloReactCommon.MutationFunction<DeleteSceneSelectAttributeOptionTemplateMutation, DeleteSceneSelectAttributeOptionTemplateMutationVariables>;

/**
 * __useDeleteSceneSelectAttributeOptionTemplateMutation__
 *
 * To run a mutation, you first call `useDeleteSceneSelectAttributeOptionTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteSceneSelectAttributeOptionTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteSceneSelectAttributeOptionTemplateMutation, { data, loading, error }] = useDeleteSceneSelectAttributeOptionTemplateMutation({
 *   variables: {
 *      optionId: // value for 'optionId'
 *   },
 * });
 */
export function useDeleteSceneSelectAttributeOptionTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteSceneSelectAttributeOptionTemplateMutation, DeleteSceneSelectAttributeOptionTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteSceneSelectAttributeOptionTemplateMutation, DeleteSceneSelectAttributeOptionTemplateMutationVariables>(DeleteSceneSelectAttributeOptionTemplateDocument, options);
      }
export type DeleteSceneSelectAttributeOptionTemplateMutationHookResult = ReturnType<typeof useDeleteSceneSelectAttributeOptionTemplateMutation>;
export type DeleteSceneSelectAttributeOptionTemplateMutationResult = ApolloReactCommon.MutationResult<DeleteSceneSelectAttributeOptionTemplateMutation>;
export type DeleteSceneSelectAttributeOptionTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteSceneSelectAttributeOptionTemplateMutation, DeleteSceneSelectAttributeOptionTemplateMutationVariables>;
export const UpdateSceneSelectAttributeOptionTemplateDocument = gql`
    mutation updateSceneSelectAttributeOptionTemplate($id: BigInteger!, $name: String!) {
  updateSceneSelectAttributeOptionTemplate(editDTO: {id: $id, name: $name}) {
    id
  }
}
    `;
export type UpdateSceneSelectAttributeOptionTemplateMutationFn = ApolloReactCommon.MutationFunction<UpdateSceneSelectAttributeOptionTemplateMutation, UpdateSceneSelectAttributeOptionTemplateMutationVariables>;

/**
 * __useUpdateSceneSelectAttributeOptionTemplateMutation__
 *
 * To run a mutation, you first call `useUpdateSceneSelectAttributeOptionTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSceneSelectAttributeOptionTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSceneSelectAttributeOptionTemplateMutation, { data, loading, error }] = useUpdateSceneSelectAttributeOptionTemplateMutation({
 *   variables: {
 *      id: // value for 'id'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateSceneSelectAttributeOptionTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateSceneSelectAttributeOptionTemplateMutation, UpdateSceneSelectAttributeOptionTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateSceneSelectAttributeOptionTemplateMutation, UpdateSceneSelectAttributeOptionTemplateMutationVariables>(UpdateSceneSelectAttributeOptionTemplateDocument, options);
      }
export type UpdateSceneSelectAttributeOptionTemplateMutationHookResult = ReturnType<typeof useUpdateSceneSelectAttributeOptionTemplateMutation>;
export type UpdateSceneSelectAttributeOptionTemplateMutationResult = ApolloReactCommon.MutationResult<UpdateSceneSelectAttributeOptionTemplateMutation>;
export type UpdateSceneSelectAttributeOptionTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateSceneSelectAttributeOptionTemplateMutation, UpdateSceneSelectAttributeOptionTemplateMutationVariables>;
export const UpdateShotAttributeTemplateNameDocument = gql`
    mutation updateShotAttributeTemplateName($id: BigInteger!, $name: String!) {
  updateShotAttributeTemplate(editDTO: {id: $id, name: $name}) {
    id
  }
}
    `;
export type UpdateShotAttributeTemplateNameMutationFn = ApolloReactCommon.MutationFunction<UpdateShotAttributeTemplateNameMutation, UpdateShotAttributeTemplateNameMutationVariables>;

/**
 * __useUpdateShotAttributeTemplateNameMutation__
 *
 * To run a mutation, you first call `useUpdateShotAttributeTemplateNameMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotAttributeTemplateNameMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotAttributeTemplateNameMutation, { data, loading, error }] = useUpdateShotAttributeTemplateNameMutation({
 *   variables: {
 *      id: // value for 'id'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateShotAttributeTemplateNameMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotAttributeTemplateNameMutation, UpdateShotAttributeTemplateNameMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotAttributeTemplateNameMutation, UpdateShotAttributeTemplateNameMutationVariables>(UpdateShotAttributeTemplateNameDocument, options);
      }
export type UpdateShotAttributeTemplateNameMutationHookResult = ReturnType<typeof useUpdateShotAttributeTemplateNameMutation>;
export type UpdateShotAttributeTemplateNameMutationResult = ApolloReactCommon.MutationResult<UpdateShotAttributeTemplateNameMutation>;
export type UpdateShotAttributeTemplateNameMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotAttributeTemplateNameMutation, UpdateShotAttributeTemplateNameMutationVariables>;
export const DeleteShotAttributeTemplateDocument = gql`
    mutation deleteShotAttributeTemplate($definitionId: BigInteger!) {
  deleteShotAttributeTemplate(id: $definitionId) {
    id
  }
}
    `;
export type DeleteShotAttributeTemplateMutationFn = ApolloReactCommon.MutationFunction<DeleteShotAttributeTemplateMutation, DeleteShotAttributeTemplateMutationVariables>;

/**
 * __useDeleteShotAttributeTemplateMutation__
 *
 * To run a mutation, you first call `useDeleteShotAttributeTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteShotAttributeTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteShotAttributeTemplateMutation, { data, loading, error }] = useDeleteShotAttributeTemplateMutation({
 *   variables: {
 *      definitionId: // value for 'definitionId'
 *   },
 * });
 */
export function useDeleteShotAttributeTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteShotAttributeTemplateMutation, DeleteShotAttributeTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteShotAttributeTemplateMutation, DeleteShotAttributeTemplateMutationVariables>(DeleteShotAttributeTemplateDocument, options);
      }
export type DeleteShotAttributeTemplateMutationHookResult = ReturnType<typeof useDeleteShotAttributeTemplateMutation>;
export type DeleteShotAttributeTemplateMutationResult = ApolloReactCommon.MutationResult<DeleteShotAttributeTemplateMutation>;
export type DeleteShotAttributeTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteShotAttributeTemplateMutation, DeleteShotAttributeTemplateMutationVariables>;
export const CreateShotSelectAttributeOptionTemplateDocument = gql`
    mutation createShotSelectAttributeOptionTemplate($templateId: BigInteger!) {
  createShotSelectAttributeOptionTemplate(attributeTemplateId: $templateId) {
    id
    name
  }
}
    `;
export type CreateShotSelectAttributeOptionTemplateMutationFn = ApolloReactCommon.MutationFunction<CreateShotSelectAttributeOptionTemplateMutation, CreateShotSelectAttributeOptionTemplateMutationVariables>;

/**
 * __useCreateShotSelectAttributeOptionTemplateMutation__
 *
 * To run a mutation, you first call `useCreateShotSelectAttributeOptionTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateShotSelectAttributeOptionTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createShotSelectAttributeOptionTemplateMutation, { data, loading, error }] = useCreateShotSelectAttributeOptionTemplateMutation({
 *   variables: {
 *      templateId: // value for 'templateId'
 *   },
 * });
 */
export function useCreateShotSelectAttributeOptionTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateShotSelectAttributeOptionTemplateMutation, CreateShotSelectAttributeOptionTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateShotSelectAttributeOptionTemplateMutation, CreateShotSelectAttributeOptionTemplateMutationVariables>(CreateShotSelectAttributeOptionTemplateDocument, options);
      }
export type CreateShotSelectAttributeOptionTemplateMutationHookResult = ReturnType<typeof useCreateShotSelectAttributeOptionTemplateMutation>;
export type CreateShotSelectAttributeOptionTemplateMutationResult = ApolloReactCommon.MutationResult<CreateShotSelectAttributeOptionTemplateMutation>;
export type CreateShotSelectAttributeOptionTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateShotSelectAttributeOptionTemplateMutation, CreateShotSelectAttributeOptionTemplateMutationVariables>;
export const DeleteShotSelectAttributeOptionTemplateDocument = gql`
    mutation deleteShotSelectAttributeOptionTemplate($optionId: BigInteger!) {
  deleteShotSelectAttributeOptionTemplate(id: $optionId) {
    id
  }
}
    `;
export type DeleteShotSelectAttributeOptionTemplateMutationFn = ApolloReactCommon.MutationFunction<DeleteShotSelectAttributeOptionTemplateMutation, DeleteShotSelectAttributeOptionTemplateMutationVariables>;

/**
 * __useDeleteShotSelectAttributeOptionTemplateMutation__
 *
 * To run a mutation, you first call `useDeleteShotSelectAttributeOptionTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteShotSelectAttributeOptionTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteShotSelectAttributeOptionTemplateMutation, { data, loading, error }] = useDeleteShotSelectAttributeOptionTemplateMutation({
 *   variables: {
 *      optionId: // value for 'optionId'
 *   },
 * });
 */
export function useDeleteShotSelectAttributeOptionTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteShotSelectAttributeOptionTemplateMutation, DeleteShotSelectAttributeOptionTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteShotSelectAttributeOptionTemplateMutation, DeleteShotSelectAttributeOptionTemplateMutationVariables>(DeleteShotSelectAttributeOptionTemplateDocument, options);
      }
export type DeleteShotSelectAttributeOptionTemplateMutationHookResult = ReturnType<typeof useDeleteShotSelectAttributeOptionTemplateMutation>;
export type DeleteShotSelectAttributeOptionTemplateMutationResult = ApolloReactCommon.MutationResult<DeleteShotSelectAttributeOptionTemplateMutation>;
export type DeleteShotSelectAttributeOptionTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteShotSelectAttributeOptionTemplateMutation, DeleteShotSelectAttributeOptionTemplateMutationVariables>;
export const UpdateShotSelectAttributeOptionTemplateDocument = gql`
    mutation updateShotSelectAttributeOptionTemplate($id: BigInteger!, $name: String!) {
  updateShotSelectAttributeOptionTemplate(editDTO: {id: $id, name: $name}) {
    id
  }
}
    `;
export type UpdateShotSelectAttributeOptionTemplateMutationFn = ApolloReactCommon.MutationFunction<UpdateShotSelectAttributeOptionTemplateMutation, UpdateShotSelectAttributeOptionTemplateMutationVariables>;

/**
 * __useUpdateShotSelectAttributeOptionTemplateMutation__
 *
 * To run a mutation, you first call `useUpdateShotSelectAttributeOptionTemplateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateShotSelectAttributeOptionTemplateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateShotSelectAttributeOptionTemplateMutation, { data, loading, error }] = useUpdateShotSelectAttributeOptionTemplateMutation({
 *   variables: {
 *      id: // value for 'id'
 *      name: // value for 'name'
 *   },
 * });
 */
export function useUpdateShotSelectAttributeOptionTemplateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateShotSelectAttributeOptionTemplateMutation, UpdateShotSelectAttributeOptionTemplateMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateShotSelectAttributeOptionTemplateMutation, UpdateShotSelectAttributeOptionTemplateMutationVariables>(UpdateShotSelectAttributeOptionTemplateDocument, options);
      }
export type UpdateShotSelectAttributeOptionTemplateMutationHookResult = ReturnType<typeof useUpdateShotSelectAttributeOptionTemplateMutation>;
export type UpdateShotSelectAttributeOptionTemplateMutationResult = ApolloReactCommon.MutationResult<UpdateShotSelectAttributeOptionTemplateMutation>;
export type UpdateShotSelectAttributeOptionTemplateMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateShotSelectAttributeOptionTemplateMutation, UpdateShotSelectAttributeOptionTemplateMutationVariables>;
export const AppDocument = gql`
    query app {
  currentUser {
    id
    name
    email
    howDidYouHearReason
    createdAt
    tier
    hasCancelled
    revokeProAfter
    shotlists {
      id
      name
    }
    templates {
      id
      name
    }
    revokeProAfter
    blockedUsers {
      id
      name
      email
    }
  }
}
    `;

/**
 * __useAppQuery__
 *
 * To run a query within a React component, call `useAppQuery` and pass it any options that fit your needs.
 * When your component renders, `useAppQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAppQuery({
 *   variables: {
 *   },
 * });
 */
export function useAppQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AppQuery, AppQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AppQuery, AppQueryVariables>(AppDocument, options);
      }
export function useAppLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AppQuery, AppQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AppQuery, AppQueryVariables>(AppDocument, options);
        }
// @ts-ignore
export function useAppSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AppQuery, AppQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AppQuery, AppQueryVariables>;
export function useAppSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AppQuery, AppQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AppQuery | undefined, AppQueryVariables>;
export function useAppSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AppQuery, AppQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AppQuery, AppQueryVariables>(AppDocument, options);
        }
export type AppQueryHookResult = ReturnType<typeof useAppQuery>;
export type AppLazyQueryHookResult = ReturnType<typeof useAppLazyQuery>;
export type AppSuspenseQueryHookResult = ReturnType<typeof useAppSuspenseQuery>;
export type AppQueryResult = ApolloReactCommon.QueryResult<AppQuery, AppQueryVariables>;
export const JsonExportDocument = gql`
    query jsonExport($id: String!) {
  shotlist(id: $id) {
    id
    name
    archived
    createdAt
    editedAt
    template {
      id
      name
    }
    scenes {
      id
      position
      attributes {
        id
        definition {
          id
          name
        }
        ... on SceneSingleSelectAttributeDTO {
          singleSelectValue {
            id
            name
          }
        }
        ... on SceneMultiSelectAttributeDTO {
          multiSelectValue {
            id
            name
          }
        }
        ... on SceneTextAttributeDTO {
          textValue
        }
      }
      shots {
        id
        position
        attributes {
          id
          definition {
            id
            name
          }
          ... on ShotSingleSelectAttributeDTO {
            singleSelectValue {
              id
              name
            }
          }
          ... on ShotMultiSelectAttributeDTO {
            multiSelectValue {
              id
              name
            }
          }
          ... on ShotTextAttributeDTO {
            textValue
          }
        }
        sceneId
      }
    }
    sceneAttributeDefinitions {
      id
      name
      position
      ... on SceneSingleSelectAttributeDefinitionDTO {
        options {
          id
          name
        }
      }
      ... on SceneMultiSelectAttributeDefinitionDTO {
        options {
          id
          name
        }
      }
    }
    shotAttributeDefinitions {
      id
      name
      position
      ... on ShotSingleSelectAttributeDefinitionDTO {
        options {
          id
          name
        }
      }
      ... on ShotMultiSelectAttributeDefinitionDTO {
        options {
          id
          name
        }
      }
    }
    owner {
      id
      email
      name
    }
    collaborations {
      collaborationType
      collaborationState
      user {
        id
        email
        name
      }
    }
  }
}
    `;

/**
 * __useJsonExportQuery__
 *
 * To run a query within a React component, call `useJsonExportQuery` and pass it any options that fit your needs.
 * When your component renders, `useJsonExportQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useJsonExportQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useJsonExportQuery(baseOptions: ApolloReactHooks.QueryHookOptions<JsonExportQuery, JsonExportQueryVariables> & ({ variables: JsonExportQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<JsonExportQuery, JsonExportQueryVariables>(JsonExportDocument, options);
      }
export function useJsonExportLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<JsonExportQuery, JsonExportQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<JsonExportQuery, JsonExportQueryVariables>(JsonExportDocument, options);
        }
// @ts-ignore
export function useJsonExportSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<JsonExportQuery, JsonExportQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<JsonExportQuery, JsonExportQueryVariables>;
export function useJsonExportSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<JsonExportQuery, JsonExportQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<JsonExportQuery | undefined, JsonExportQueryVariables>;
export function useJsonExportSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<JsonExportQuery, JsonExportQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<JsonExportQuery, JsonExportQueryVariables>(JsonExportDocument, options);
        }
export type JsonExportQueryHookResult = ReturnType<typeof useJsonExportQuery>;
export type JsonExportLazyQueryHookResult = ReturnType<typeof useJsonExportLazyQuery>;
export type JsonExportSuspenseQueryHookResult = ReturnType<typeof useJsonExportSuspenseQuery>;
export type JsonExportQueryResult = ApolloReactCommon.QueryResult<JsonExportQuery, JsonExportQueryVariables>;
export const OnShotlistUpdateDocument = gql`
    subscription OnShotlistUpdate($shotlistId: String!, $userId: String!) {
  shotlistUpdates(shotlistId: $shotlistId, userId: $userId) {
    type
    userId
    timestamp
    payload {
      ... on PresentCollaboratorsPayload {
        collaborators {
          user {
            id
            name
          }
          joinedAt
          selectedSceneId
        }
      }
      ... on UserPayload {
        collaborator {
          user {
            id
            name
          }
          joinedAt
          selectedSceneId
        }
      }
      ... on CollaborationPayload {
        userId
        type
      }
      ... on ShotAttributePayload {
        shotId
        sceneId
        attribute {
          id
          definition {
            id
            name
            position
          }
          ... on ShotSingleSelectAttributeDTO {
            singleSelectValue {
              id
              name
            }
          }
          ... on ShotMultiSelectAttributeDTO {
            multiSelectValue {
              id
              name
            }
          }
          ... on ShotTextAttributeDTO {
            textValue
          }
        }
      }
      ... on ShotPayload {
        shot {
          id
          position
          sceneId
          subshot
          attributes {
            id
            definition {
              id
              name
              position
            }
            ... on ShotSingleSelectAttributeDTO {
              singleSelectValue {
                id
                name
              }
            }
            ... on ShotMultiSelectAttributeDTO {
              multiSelectValue {
                id
                name
              }
            }
            ... on ShotTextAttributeDTO {
              textValue
            }
          }
        }
      }
      ... on SceneAttributePayload {
        attribute {
          id
          definition {
            id
            name
            position
          }
          ... on SceneSingleSelectAttributeDTO {
            singleSelectValue {
              id
              name
            }
          }
          ... on SceneMultiSelectAttributeDTO {
            multiSelectValue {
              id
              name
            }
          }
          ... on SceneTextAttributeDTO {
            textValue
          }
        }
      }
      ... on ScenePayload {
        scene {
          id
          position
          shotCount
          attributes {
            id
            definition {
              id
              name
              position
            }
            ... on SceneSingleSelectAttributeDTO {
              singleSelectValue {
                id
                name
              }
            }
            ... on SceneMultiSelectAttributeDTO {
              multiSelectValue {
                id
                name
              }
            }
            ... on SceneTextAttributeDTO {
              textValue
            }
          }
        }
      }
      ... on SceneSelectOptionPayload {
        optionDefinition {
          id
          name
          sceneAttributeDefinition {
            id
          }
        }
      }
      ... on ShotSelectOptionPayload {
        optionDefinition {
          id
          name
          shotAttributeDefinition {
            id
          }
        }
      }
      ... on SelectedCellPayload {
        row
        column
        sceneId
      }
      ... on SelectedScenePayload {
        sceneId
      }
      ... on SelectedSceneAttributePayload {
        attributeId
        sceneId
      }
      ... on ShotlistPayload {
        shotlist {
          name
          archived
        }
      }
      ... on CommentPayload {
        comment {
          id
          owner {
            id
            name
          }
          text
          edited
          shotId
          sceneId
          archived
          createdAt
        }
      }
      ... on EmptyPayload {
        success
      }
    }
  }
}
    `;

/**
 * __useOnShotlistUpdateSubscription__
 *
 * To run a query within a React component, call `useOnShotlistUpdateSubscription` and pass it any options that fit your needs.
 * When your component renders, `useOnShotlistUpdateSubscription` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the subscription, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useOnShotlistUpdateSubscription({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useOnShotlistUpdateSubscription(baseOptions: ApolloReactHooks.SubscriptionHookOptions<OnShotlistUpdateSubscription, OnShotlistUpdateSubscriptionVariables> & ({ variables: OnShotlistUpdateSubscriptionVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useSubscription<OnShotlistUpdateSubscription, OnShotlistUpdateSubscriptionVariables>(OnShotlistUpdateDocument, options);
      }
export type OnShotlistUpdateSubscriptionHookResult = ReturnType<typeof useOnShotlistUpdateSubscription>;
export type OnShotlistUpdateSubscriptionResult = ApolloReactCommon.SubscriptionResult<OnShotlistUpdateSubscription>;
export const SyncShotlistOptionsUpdatedDocument = gql`
    mutation syncShotlistOptionsUpdated($shotlistId: String) {
  syncShotlistOptionsUpdated(shotlistId: $shotlistId)
}
    `;
export type SyncShotlistOptionsUpdatedMutationFn = ApolloReactCommon.MutationFunction<SyncShotlistOptionsUpdatedMutation, SyncShotlistOptionsUpdatedMutationVariables>;

/**
 * __useSyncShotlistOptionsUpdatedMutation__
 *
 * To run a mutation, you first call `useSyncShotlistOptionsUpdatedMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSyncShotlistOptionsUpdatedMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [syncShotlistOptionsUpdatedMutation, { data, loading, error }] = useSyncShotlistOptionsUpdatedMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *   },
 * });
 */
export function useSyncShotlistOptionsUpdatedMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SyncShotlistOptionsUpdatedMutation, SyncShotlistOptionsUpdatedMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SyncShotlistOptionsUpdatedMutation, SyncShotlistOptionsUpdatedMutationVariables>(SyncShotlistOptionsUpdatedDocument, options);
      }
export type SyncShotlistOptionsUpdatedMutationHookResult = ReturnType<typeof useSyncShotlistOptionsUpdatedMutation>;
export type SyncShotlistOptionsUpdatedMutationResult = ApolloReactCommon.MutationResult<SyncShotlistOptionsUpdatedMutation>;
export type SyncShotlistOptionsUpdatedMutationOptions = ApolloReactCommon.BaseMutationOptions<SyncShotlistOptionsUpdatedMutation, SyncShotlistOptionsUpdatedMutationVariables>;
export const SyncShotlistCellSelectedDocument = gql`
    mutation syncShotlistCellSelected($shotlistId: String, $payload: SelectedCellPayloadInput) {
  syncShotlistCellSelected(shotlistId: $shotlistId, payload: $payload)
}
    `;
export type SyncShotlistCellSelectedMutationFn = ApolloReactCommon.MutationFunction<SyncShotlistCellSelectedMutation, SyncShotlistCellSelectedMutationVariables>;

/**
 * __useSyncShotlistCellSelectedMutation__
 *
 * To run a mutation, you first call `useSyncShotlistCellSelectedMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSyncShotlistCellSelectedMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [syncShotlistCellSelectedMutation, { data, loading, error }] = useSyncShotlistCellSelectedMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      payload: // value for 'payload'
 *   },
 * });
 */
export function useSyncShotlistCellSelectedMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SyncShotlistCellSelectedMutation, SyncShotlistCellSelectedMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SyncShotlistCellSelectedMutation, SyncShotlistCellSelectedMutationVariables>(SyncShotlistCellSelectedDocument, options);
      }
export type SyncShotlistCellSelectedMutationHookResult = ReturnType<typeof useSyncShotlistCellSelectedMutation>;
export type SyncShotlistCellSelectedMutationResult = ApolloReactCommon.MutationResult<SyncShotlistCellSelectedMutation>;
export type SyncShotlistCellSelectedMutationOptions = ApolloReactCommon.BaseMutationOptions<SyncShotlistCellSelectedMutation, SyncShotlistCellSelectedMutationVariables>;
export const SyncShotlistSceneSelectedDocument = gql`
    mutation syncShotlistSceneSelected($shotlistId: String, $payload: SelectedScenePayloadInput) {
  syncShotlistSceneSelected(shotlistId: $shotlistId, payload: $payload)
}
    `;
export type SyncShotlistSceneSelectedMutationFn = ApolloReactCommon.MutationFunction<SyncShotlistSceneSelectedMutation, SyncShotlistSceneSelectedMutationVariables>;

/**
 * __useSyncShotlistSceneSelectedMutation__
 *
 * To run a mutation, you first call `useSyncShotlistSceneSelectedMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSyncShotlistSceneSelectedMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [syncShotlistSceneSelectedMutation, { data, loading, error }] = useSyncShotlistSceneSelectedMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      payload: // value for 'payload'
 *   },
 * });
 */
export function useSyncShotlistSceneSelectedMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SyncShotlistSceneSelectedMutation, SyncShotlistSceneSelectedMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SyncShotlistSceneSelectedMutation, SyncShotlistSceneSelectedMutationVariables>(SyncShotlistSceneSelectedDocument, options);
      }
export type SyncShotlistSceneSelectedMutationHookResult = ReturnType<typeof useSyncShotlistSceneSelectedMutation>;
export type SyncShotlistSceneSelectedMutationResult = ApolloReactCommon.MutationResult<SyncShotlistSceneSelectedMutation>;
export type SyncShotlistSceneSelectedMutationOptions = ApolloReactCommon.BaseMutationOptions<SyncShotlistSceneSelectedMutation, SyncShotlistSceneSelectedMutationVariables>;
export const SyncShotlistSceneAttributeSelectedDocument = gql`
    mutation syncShotlistSceneAttributeSelected($shotlistId: String, $payload: SelectedSceneAttributePayloadInput) {
  syncShotlistSceneAttributeSelected(shotlistId: $shotlistId, payload: $payload)
}
    `;
export type SyncShotlistSceneAttributeSelectedMutationFn = ApolloReactCommon.MutationFunction<SyncShotlistSceneAttributeSelectedMutation, SyncShotlistSceneAttributeSelectedMutationVariables>;

/**
 * __useSyncShotlistSceneAttributeSelectedMutation__
 *
 * To run a mutation, you first call `useSyncShotlistSceneAttributeSelectedMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSyncShotlistSceneAttributeSelectedMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [syncShotlistSceneAttributeSelectedMutation, { data, loading, error }] = useSyncShotlistSceneAttributeSelectedMutation({
 *   variables: {
 *      shotlistId: // value for 'shotlistId'
 *      payload: // value for 'payload'
 *   },
 * });
 */
export function useSyncShotlistSceneAttributeSelectedMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SyncShotlistSceneAttributeSelectedMutation, SyncShotlistSceneAttributeSelectedMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SyncShotlistSceneAttributeSelectedMutation, SyncShotlistSceneAttributeSelectedMutationVariables>(SyncShotlistSceneAttributeSelectedDocument, options);
      }
export type SyncShotlistSceneAttributeSelectedMutationHookResult = ReturnType<typeof useSyncShotlistSceneAttributeSelectedMutation>;
export type SyncShotlistSceneAttributeSelectedMutationResult = ApolloReactCommon.MutationResult<SyncShotlistSceneAttributeSelectedMutation>;
export type SyncShotlistSceneAttributeSelectedMutationOptions = ApolloReactCommon.BaseMutationOptions<SyncShotlistSceneAttributeSelectedMutation, SyncShotlistSceneAttributeSelectedMutationVariables>;