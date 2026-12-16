import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceInteractionContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractName: {
      displayName: 'ContractName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractType: {
      displayName: 'ContractType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    enforcedAt: {
      displayName: 'EnforcedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
  };

  /**
   * Enables runtime enforcement of an interaction contract against bound bot workspaces.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractName: ActionParam.PrimitiveType<'string'>;

    readonly contractType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables runtime enforcement of an interaction contract against bound bot workspaces.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceInteractionContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceInteractionContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables runtime enforcement of an interaction contract against bound bot workspaces.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contractName
 * @param {ActionParam.PrimitiveType<"string">} contractType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enforcedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnforced
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceInteractionContract extends ActionDefinition<enforceInteractionContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceInteractionContract';
    description: 'Enables runtime enforcement of an interaction contract against bound bot workspaces.';
    displayName: 'Enforce Interaction Contract';
    modifiedEntities: {
      InteractionContract: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceInteractionContract.ParamsDefinition;
    rid: 'ri.action.enforce-interaction-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-interaction-contract';

    signatures: enforceInteractionContract.Signatures;
  };
  apiName: 'enforceInteractionContract';
  type: 'action';
  unsanitizedApiName: 'enforce-interaction-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceInteractionContract: enforceInteractionContract = {
  apiName: 'enforceInteractionContract',
  type: 'action',
  unsanitizedApiName: 'enforce-interaction-contract',
  osdkMetadata: $osdkMetadata,
};
