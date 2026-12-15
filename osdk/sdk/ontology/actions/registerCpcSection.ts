import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCpcSection {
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
    sectionCode: {
      displayName: 'SectionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectionNameEn: {
      displayName: 'SectionNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectionNameJa: {
      displayName: 'SectionNameJa';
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
   * Create a new CPC section entry with validated section code and bilingual names.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEffective?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sectionCode: ActionParam.PrimitiveType<'string'>;

    readonly sectionNameEn: ActionParam.PrimitiveType<'string'>;

    readonly sectionNameJa: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new CPC section entry with validated section code and bilingual names.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCpcSection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCpcSection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new CPC section entry with validated section code and bilingual names.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isEffective]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} sectionCode
 * @param {ActionParam.PrimitiveType<"string">} sectionNameEn
 * @param {ActionParam.PrimitiveType<"string">} sectionNameJa
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCpcSection extends ActionDefinition<registerCpcSection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCpcSection';
    description: 'Create a new CPC section entry with validated section code and bilingual names.';
    displayName: 'Register CPC Section';
    modifiedEntities: {
      CpcSection: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCpcSection.ParamsDefinition;
    rid: 'ri.action.register-cpc-section';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cpc-section';

    signatures: registerCpcSection.Signatures;
  };
  apiName: 'registerCpcSection';
  type: 'action';
  unsanitizedApiName: 'register-cpc-section';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCpcSection: registerCpcSection = {
  apiName: 'registerCpcSection',
  type: 'action',
  unsanitizedApiName: 'register-cpc-section',
  osdkMetadata: $osdkMetadata,
};
