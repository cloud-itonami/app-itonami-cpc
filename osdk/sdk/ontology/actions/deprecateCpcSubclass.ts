import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateCpcSubclass {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isDeprecated: {
      displayName: 'IsDeprecated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    subclassCode: {
      displayName: 'SubclassCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subclassLabelEn: {
      displayName: 'SubclassLabelEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subclassLabelJa: {
      displayName: 'SubclassLabelJa';
      multiplicity: false;
      nullable: false;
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
   * Marks a Subclass as deprecated, propagating the deprecation flag to linked ISIC concordance entries.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeprecated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly subclassCode: ActionParam.PrimitiveType<'string'>;

    readonly subclassLabelEn: ActionParam.PrimitiveType<'string'>;

    readonly subclassLabelJa: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a Subclass as deprecated, propagating the deprecation flag to linked ISIC concordance entries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateCpcSubclass.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateCpcSubclass.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a Subclass as deprecated, propagating the deprecation flag to linked ISIC concordance entries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeprecated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} subclassCode
 * @param {ActionParam.PrimitiveType<"string">} subclassLabelEn
 * @param {ActionParam.PrimitiveType<"string">} subclassLabelJa
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateCpcSubclass extends ActionDefinition<deprecateCpcSubclass.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateCpcSubclass';
    description: 'Marks a Subclass as deprecated, propagating the deprecation flag to linked ISIC concordance entries.';
    displayName: 'Deprecate CPC Subclass';
    modifiedEntities: {
      CpcSubclass: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateCpcSubclass.ParamsDefinition;
    rid: 'ri.action.deprecate-cpc-subclass';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-cpc-subclass';

    signatures: deprecateCpcSubclass.Signatures;
  };
  apiName: 'deprecateCpcSubclass';
  type: 'action';
  unsanitizedApiName: 'deprecate-cpc-subclass';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateCpcSubclass: deprecateCpcSubclass = {
  apiName: 'deprecateCpcSubclass',
  type: 'action',
  unsanitizedApiName: 'deprecate-cpc-subclass',
  osdkMetadata: $osdkMetadata,
};
