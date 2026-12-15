import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveRewardProposal {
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
    emitterClaimId: {
      displayName: 'EmitterClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    emitterId: {
      displayName: 'EmitterId';
      multiplicity: false;
      nullable: true;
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rewardProposalAmount: {
      displayName: 'RewardProposalAmount';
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
      nullable: false;
      type: 'string';
    };
    verificationResult: {
      displayName: 'VerificationResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Approves a moyai reward proposal generated from a verified claim emitter, advancing it toward issuance in the advisory reward total.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emitterClaimId: ActionParam.PrimitiveType<'string'>;

    readonly emitterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rewardProposalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verificationResult: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a moyai reward proposal generated from a verified claim emitter, advancing it toward issuance in the advisory reward total.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveRewardProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveRewardProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a moyai reward proposal generated from a verified claim emitter, advancing it toward issuance in the advisory reward total.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} emitterClaimId
 * @param {ActionParam.PrimitiveType<"string">} [emitterId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} rewardProposalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"string">} verificationResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface approveRewardProposal extends ActionDefinition<approveRewardProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveRewardProposal';
    description: 'Approves a moyai reward proposal generated from a verified claim emitter, advancing it toward issuance in the advisory reward total.';
    displayName: 'Approve Reward Proposal';
    modifiedEntities: {
      MioVerificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveRewardProposal.ParamsDefinition;
    rid: 'ri.action.approve-reward-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-reward-proposal';

    signatures: approveRewardProposal.Signatures;
  };
  apiName: 'approveRewardProposal';
  type: 'action';
  unsanitizedApiName: 'approve-reward-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveRewardProposal: approveRewardProposal = {
  apiName: 'approveRewardProposal',
  type: 'action',
  unsanitizedApiName: 'approve-reward-proposal',
  osdkMetadata: $osdkMetadata,
};
