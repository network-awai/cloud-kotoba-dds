import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishBotWorkspace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    botCount: {
      displayName: 'BotCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workspaceName: {
      displayName: 'WorkspaceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Publish a bot workspace to make it available to end users.
   */
  export interface Params {
    readonly botCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workspaceName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a bot workspace to make it available to end users.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishBotWorkspace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishBotWorkspace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a bot workspace to make it available to end users.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} botCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPublished
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workspaceName
 */
export interface publishBotWorkspace extends ActionDefinition<publishBotWorkspace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishBotWorkspace';
    description: 'Publish a bot workspace to make it available to end users.';
    displayName: 'Publish Bot Workspace';
    modifiedEntities: {
      BotWorkspace: {
        created: true;
        modified: false;
      };
    };
    parameters: publishBotWorkspace.ParamsDefinition;
    rid: 'ri.action.publish-bot-workspace';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-bot-workspace';

    signatures: publishBotWorkspace.Signatures;
  };
  apiName: 'publishBotWorkspace';
  type: 'action';
  unsanitizedApiName: 'publish-bot-workspace';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishBotWorkspace: publishBotWorkspace = {
  apiName: 'publishBotWorkspace',
  type: 'action',
  unsanitizedApiName: 'publish-bot-workspace',
  osdkMetadata: $osdkMetadata,
};
