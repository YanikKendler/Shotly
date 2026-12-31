export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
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


export type MutationAcceptOrDeclineCollaborationArgs = {
  editDTO?: InputMaybe<CollaborationEditDtoInput>;
};


export type MutationAddCollaborationArgs = {
  createDTO?: InputMaybe<CollaborationCreateDtoInput>;
};


export type MutationAddCommentArgs = {
  createDTO?: InputMaybe<CommentCreateDtoInput>;
};


export type MutationAdminUpdateUserArgs = {
  updateDTO?: InputMaybe<UserAdminUpdateDtoInput>;
};


export type MutationCreateSceneArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationCreateSceneAttributeDefinitionArgs = {
  createDTO?: InputMaybe<SceneAttributeDefinitionCreateDtoInput>;
};


export type MutationCreateSceneAttributeTemplateArgs = {
  createDTO?: InputMaybe<SceneAttributeTemplateCreateDtoInput>;
};


export type MutationCreateSceneSelectAttributeOptionArgs = {
  createDTO?: InputMaybe<SceneSelectAttributeOptionCreateDtoInput>;
};


export type MutationCreateSceneSelectAttributeOptionTemplateArgs = {
  attributeTemplateId?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationCreateShotArgs = {
  sceneId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationCreateShotAttributeDefinitionArgs = {
  createDTO?: InputMaybe<ShotAttributeDefinitionCreateDtoInput>;
};


export type MutationCreateShotAttributeTemplateArgs = {
  createDTO?: InputMaybe<ShotAttributeTemplateCreateDtoInput>;
};


export type MutationCreateShotSelectAttributeOptionArgs = {
  createDTO?: InputMaybe<ShotSelectAttributeOptionCreateDtoInput>;
};


export type MutationCreateShotSelectAttributeOptionTemplateArgs = {
  attributeTemplateId?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationCreateShotlistArgs = {
  createDTO?: InputMaybe<ShotlistCreateDtoInput>;
};


export type MutationCreateTemplateArgs = {
  createDTO?: InputMaybe<TemplateCreateDtoInput>;
};


export type MutationDeleteCollaborationArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


export type MutationDeleteSceneArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


export type MutationDeleteSceneAttributeDefinitionArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationDeleteSceneAttributeTemplateArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationDeleteSceneSelectAttributeOptionArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationDeleteSceneSelectAttributeOptionTemplateArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationDeleteShotArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


export type MutationDeleteShotAttributeDefinitionArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationDeleteShotAttributeTemplateArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationDeleteShotSelectAttributeOptionArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationDeleteShotSelectAttributeOptionTemplateArgs = {
  id?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type MutationDeleteShotlistArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


export type MutationDeleteTemplateArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


export type MutationEditCollaborationArgs = {
  editDTO?: InputMaybe<CollaborationEditDtoInput>;
};


export type MutationHowDidYourHearReasonArgs = {
  reason?: InputMaybe<Scalars['String']['input']>;
};


export type MutationLeaveCollaborationArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationRefreshCollaborationArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


export type MutationSyncShotlistCellSelectedArgs = {
  payload?: InputMaybe<SelectedCellPayloadInput>;
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationSyncShotlistOptionsUpdatedArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationSyncShotlistSceneAttributeSelectedArgs = {
  payload?: InputMaybe<SelectedSceneAttributePayloadInput>;
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationSyncShotlistSceneSelectedArgs = {
  payload?: InputMaybe<SelectedScenePayloadInput>;
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpdateCommentArgs = {
  updateDTO?: InputMaybe<CommentEditDtoInput>;
};


export type MutationUpdateSceneArgs = {
  editDTO?: InputMaybe<SceneEditDtoInput>;
};


export type MutationUpdateSceneAttributeArgs = {
  editDTO?: InputMaybe<SceneAttributeEditDtoInput>;
};


export type MutationUpdateSceneAttributeDefinitionArgs = {
  editDTO?: InputMaybe<SceneAttributeDefinitionEditDtoInput>;
};


export type MutationUpdateSceneAttributeTemplateArgs = {
  editDTO?: InputMaybe<SceneAttributeTemplateEditDtoInput>;
};


export type MutationUpdateSceneSelectAttributeOptionArgs = {
  editDTO?: InputMaybe<SceneSelectAttributeOptionEditDtoInput>;
};


export type MutationUpdateSceneSelectAttributeOptionTemplateArgs = {
  editDTO?: InputMaybe<SceneSelectAttributeOptionTemplateEditDtoInput>;
};


export type MutationUpdateShotArgs = {
  editDTO?: InputMaybe<ShotEditDtoInput>;
};


export type MutationUpdateShotAttributeArgs = {
  editDTO?: InputMaybe<ShotAttributeEditDtoInput>;
};


export type MutationUpdateShotAttributeDefinitionArgs = {
  editDTO?: InputMaybe<ShotAttributeDefinitionEditDtoInput>;
};


export type MutationUpdateShotAttributeTemplateArgs = {
  editDTO?: InputMaybe<ShotAttributeTemplateEditDtoInput>;
};


export type MutationUpdateShotSelectAttributeOptionArgs = {
  editDTO?: InputMaybe<ShotSelectAttributeOptionEditDtoInput>;
};


export type MutationUpdateShotSelectAttributeOptionTemplateArgs = {
  editDTO?: InputMaybe<ShotSelectAttributeOptionTemplateEditDtoInput>;
};


export type MutationUpdateShotlistArgs = {
  editDTO?: InputMaybe<ShotlistEditDtoInput>;
};


export type MutationUpdateShotlistAsOwnerArgs = {
  editDTO?: InputMaybe<ShotlistEditAsOwnerDtoInput>;
};


export type MutationUpdateTemplateArgs = {
  editDTO?: InputMaybe<TemplateEditDtoInput>;
};


export type MutationUpdateUserArgs = {
  editDTO?: InputMaybe<UserEditDtoInput>;
};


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


export type QueryArchivedCommentsArgs = {
  shotId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryCommentsArgs = {
  shotId?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySceneAttributeDefinitionsArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySceneSelectAttributeOptionsArgs = {
  attributeDefinitionId?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type QueryScenesArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySearchSceneSelectAttributeOptionsArgs = {
  searchDTO?: InputMaybe<SceneSelectAttributeOptionSearchDtoInput>;
};


export type QuerySearchShotSelectAttributeOptionsArgs = {
  searchDTO?: InputMaybe<ShotSelectAttributeOptionSearchDtoInput>;
};


export type QueryShotAttributeDefinitionsArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryShotSelectAttributeOptionsArgs = {
  attributeDefinitionId?: InputMaybe<Scalars['BigInteger']['input']>;
};


export type QueryShotlistArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


export type QueryShotlistCollaborationTypeArgs = {
  shotlistId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryShotsArgs = {
  sceneId?: InputMaybe<Scalars['String']['input']>;
};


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
