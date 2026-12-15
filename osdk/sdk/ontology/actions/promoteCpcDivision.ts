import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteCpcDivision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    divisionCode: {
      displayName: 'DivisionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    divisionNameEn: {
      displayName: 'DivisionNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    divisionNameJa: {
      displayName: 'DivisionNameJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isEffective: {
      displayName: 'IsEffective';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Create or update a CPC division under its parent section, enforcing code hierarchy validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly divisionCode: ActionParam.PrimitiveType<'string'>;

    readonly divisionNameEn: ActionParam.PrimitiveType<'string'>;

    readonly divisionNameJa: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEffective?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a CPC division under its parent section, enforcing code hierarchy validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteCpcDivision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteCpcDivision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a CPC division under its parent section, enforcing code hierarchy validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} divisionCode
 * @param {ActionParam.PrimitiveType<"string">} divisionNameEn
 * @param {ActionParam.PrimitiveType<"string">} divisionNameJa
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEffective]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteCpcDivision extends ActionDefinition<promoteCpcDivision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteCpcDivision';
    description: 'Create or update a CPC division under its parent section, enforcing code hierarchy validation.';
    displayName: 'Promote CPC Division';
    modifiedEntities: {
      CpcDivision: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteCpcDivision.ParamsDefinition;
    rid: 'ri.action.promote-cpc-division';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-cpc-division';

    signatures: promoteCpcDivision.Signatures;
  };
  apiName: 'promoteCpcDivision';
  type: 'action';
  unsanitizedApiName: 'promote-cpc-division';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteCpcDivision: promoteCpcDivision = {
  apiName: 'promoteCpcDivision',
  type: 'action',
  unsanitizedApiName: 'promote-cpc-division',
  osdkMetadata: $osdkMetadata,
};
