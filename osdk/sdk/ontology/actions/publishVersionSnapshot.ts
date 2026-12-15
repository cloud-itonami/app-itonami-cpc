import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishVersionSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: true;
      type: 'boolean';
    };
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalEntries: {
      displayName: 'TotalEntries';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    versionLabel: {
      displayName: 'VersionLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Freeze the current state of the CPC classification tree into an immutable, publishable snapshot.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly snapshotDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalEntries: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Freeze the current state of the CPC classification tree into an immutable, publishable snapshot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishVersionSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishVersionSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Freeze the current state of the CPC classification tree into an immutable, publishable snapshot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotDate
 * @param {ActionParam.PrimitiveType<"integer">} totalEntries
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} versionLabel
 */
export interface publishVersionSnapshot extends ActionDefinition<publishVersionSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishVersionSnapshot';
    description: 'Freeze the current state of the CPC classification tree into an immutable, publishable snapshot.';
    displayName: 'Publish Version Snapshot';
    modifiedEntities: {
      CpcVersionSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: publishVersionSnapshot.ParamsDefinition;
    rid: 'ri.action.publish-version-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-version-snapshot';

    signatures: publishVersionSnapshot.Signatures;
  };
  apiName: 'publishVersionSnapshot';
  type: 'action';
  unsanitizedApiName: 'publish-version-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishVersionSnapshot: publishVersionSnapshot = {
  apiName: 'publishVersionSnapshot',
  type: 'action',
  unsanitizedApiName: 'publish-version-snapshot',
  osdkMetadata: $osdkMetadata,
};
