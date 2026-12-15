import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSuiteIntegrityCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    commitDagCid: {
      displayName: 'CommitDagCid';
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
    integrityCheckId: {
      displayName: 'IntegrityCheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSuiteConsistent: {
      displayName: 'IsSuiteConsistent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolvedCount: {
      displayName: 'ResolvedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unrepresentableCount: {
      displayName: 'UnrepresentableCount';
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
  };

  /**
   * Executes the suite-wide integrity checker (validate.cljc) to prove every :unrepresentable artifact is accounted for and the Energy Order state is consistent.
   */
  export interface Params {
    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly commitDagCid?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrityCheckId: ActionParam.PrimitiveType<'string'>;

    readonly isSuiteConsistent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolvedCount: ActionParam.PrimitiveType<'integer'>;

    readonly unrepresentableCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the suite-wide integrity checker (validate.cljc) to prove every :unrepresentable artifact is accounted for and the Energy Order state is consistent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSuiteIntegrityCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSuiteIntegrityCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the suite-wide integrity checker (validate.cljc) to prove every :unrepresentable artifact is accounted for and the Energy Order state is consistent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [commitDagCid]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} integrityCheckId
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuiteConsistent]
 * @param {ActionParam.PrimitiveType<"integer">} resolvedCount
 * @param {ActionParam.PrimitiveType<"integer">} unrepresentableCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runSuiteIntegrityCheck extends ActionDefinition<runSuiteIntegrityCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSuiteIntegrityCheck';
    description: 'Executes the suite-wide integrity checker (validate.cljc) to prove every :unrepresentable artifact is accounted for and the Energy Order state is consistent.';
    displayName: 'Run Suite Integrity Check';
    modifiedEntities: {
      SuiteIntegrityCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: runSuiteIntegrityCheck.ParamsDefinition;
    rid: 'ri.action.run-suite-integrity-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-suite-integrity-check';

    signatures: runSuiteIntegrityCheck.Signatures;
  };
  apiName: 'runSuiteIntegrityCheck';
  type: 'action';
  unsanitizedApiName: 'run-suite-integrity-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSuiteIntegrityCheck: runSuiteIntegrityCheck = {
  apiName: 'runSuiteIntegrityCheck',
  type: 'action',
  unsanitizedApiName: 'run-suite-integrity-check',
  osdkMetadata: $osdkMetadata,
};
