import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeOrgFlowrateDigest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisoryMoyaiRewardTotal: {
      displayName: 'AdvisoryMoyaiRewardTotal';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    commitDagCid: {
      displayName: 'CommitDagCid';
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
    digestId: {
      displayName: 'DigestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    digestTimestamp: {
      displayName: 'DigestTimestamp';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orgFlowrateTotal: {
      displayName: 'OrgFlowrateTotal';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Runs the full digest pipeline once, composing all five actors into the unified Energy Order picture: org Flowrate, per-leg contributions, per-class breakdown, and advisory moyai re
   */
  export interface Params {
    readonly advisoryMoyaiRewardTotal: ActionParam.PrimitiveType<'double'>;

    readonly commitDagCid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly digestId: ActionParam.PrimitiveType<'string'>;

    readonly digestTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrityCheckId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orgFlowrateTotal: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the full digest pipeline once, composing all five actors into the unified Energy Order picture: org Flowrate, per-leg contributions, per-class breakdown, and advisory moyai re
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeOrgFlowrateDigest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeOrgFlowrateDigest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the full digest pipeline once, composing all five actors into the unified Energy Order picture: org Flowrate, per-leg contributions, per-class breakdown, and advisory moyai re
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} advisoryMoyaiRewardTotal
 * @param {ActionParam.PrimitiveType<"string">} commitDagCid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} digestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [digestTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [integrityCheckId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} orgFlowrateTotal
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationId]
 */
export interface computeOrgFlowrateDigest extends ActionDefinition<computeOrgFlowrateDigest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeOrgFlowrateDigest';
    description: 'Runs the full digest pipeline once, composing all five actors into the unified Energy Order picture: org Flowrate, per-leg contributions, per-class breakdown, and advisory moyai re';
    displayName: 'Compute Org Flowrate Digest';
    modifiedEntities: {
      OrgFlowrateDigest: {
        created: true;
        modified: false;
      };
    };
    parameters: computeOrgFlowrateDigest.ParamsDefinition;
    rid: 'ri.action.compute-org-flowrate-digest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-org-flowrate-digest';

    signatures: computeOrgFlowrateDigest.Signatures;
  };
  apiName: 'computeOrgFlowrateDigest';
  type: 'action';
  unsanitizedApiName: 'compute-org-flowrate-digest';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeOrgFlowrateDigest: computeOrgFlowrateDigest = {
  apiName: 'computeOrgFlowrateDigest',
  type: 'action',
  unsanitizedApiName: 'compute-org-flowrate-digest',
  osdkMetadata: $osdkMetadata,
};
