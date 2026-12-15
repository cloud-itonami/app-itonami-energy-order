import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerClaimEmitter {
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
    emitterId: {
      displayName: 'EmitterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    emitterLabel: {
      displayName: 'EmitterLabel';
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
    firstClaimAt: {
      displayName: 'FirstClaimAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    totalClaimsEmitted: {
      displayName: 'TotalClaimsEmitted';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalVerifiedFlow: {
      displayName: 'TotalVerifiedFlow';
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
  };

  /**
   * Registers a new claim emitter actor into the Energy Order Protocol, enabling it to emit useful-flow claims subject to mio verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emitterId: ActionParam.PrimitiveType<'string'>;

    readonly emitterLabel: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstClaimAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly totalClaimsEmitted: ActionParam.PrimitiveType<'integer'>;

    readonly totalVerifiedFlow: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new claim emitter actor into the Energy Order Protocol, enabling it to emit useful-flow claims subject to mio verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerClaimEmitter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerClaimEmitter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new claim emitter actor into the Energy Order Protocol, enabling it to emit useful-flow claims subject to mio verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} emitterId
 * @param {ActionParam.PrimitiveType<"string">} emitterLabel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstClaimAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} totalClaimsEmitted
 * @param {ActionParam.PrimitiveType<"double">} totalVerifiedFlow
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerClaimEmitter extends ActionDefinition<registerClaimEmitter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerClaimEmitter';
    description: 'Registers a new claim emitter actor into the Energy Order Protocol, enabling it to emit useful-flow claims subject to mio verification.';
    displayName: 'Register Claim Emitter';
    modifiedEntities: {
      ClaimEmitter: {
        created: true;
        modified: false;
      };
    };
    parameters: registerClaimEmitter.ParamsDefinition;
    rid: 'ri.action.register-claim-emitter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-claim-emitter';

    signatures: registerClaimEmitter.Signatures;
  };
  apiName: 'registerClaimEmitter';
  type: 'action';
  unsanitizedApiName: 'register-claim-emitter';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerClaimEmitter: registerClaimEmitter = {
  apiName: 'registerClaimEmitter',
  type: 'action',
  unsanitizedApiName: 'register-claim-emitter',
  osdkMetadata: $osdkMetadata,
};
