import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ClaimEmitter } from './ClaimEmitter.js';
import type { OrgFlowrateDigest } from './OrgFlowrateDigest.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MioVerificationRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'emitterClaimId'
    | 'emitterId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'rewardProposalAmount'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId'
    | 'verificationResult'
    | 'verifiedAt';

  export interface Links {
    readonly verificationRecord: OrgFlowrateDigest.ObjectSet;
    readonly verificationRecords: $SingleLinkAccessor<ClaimEmitter>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmitterClaimId'
     */
    readonly emitterClaimId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmitterId'
     */
    readonly emitterId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RewardProposalAmount'
     */
    readonly rewardProposalAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VerificationResult'
     */
    readonly verificationResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MioVerificationRecord, MioVerificationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MioVerificationRecord.Props = keyof MioVerificationRecord.Props,
  > = $Osdk.Instance<MioVerificationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MioVerificationRecord.Props = keyof MioVerificationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MioVerificationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MioVerificationRecord';
  primaryKeyApiName: 'verificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MioVerificationRecord.ObjectSet;
    props: MioVerificationRecord.Props;
    linksType: MioVerificationRecord.Links;
    strictProps: MioVerificationRecord.StrictProps;
    requiredProps: 'verificationId';
    apiName: 'MioVerificationRecord';
    description: "A record from the mio verify (§9) process, confirming that claim emitters' outputs are valid and eligible for reward proposals.";
    displayName: 'Mio Verification Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      verificationRecord: $ObjectMetadata.Link<OrgFlowrateDigest, true>;
      verificationRecords: $ObjectMetadata.Link<ClaimEmitter, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verificationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmitterClaimId'
       */
      emitterClaimId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmitterId'
       */
      emitterId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RewardProposalAmount'
       */
      rewardProposalAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationResult'
       */
      verificationResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.MioVerificationRecord';
    status: 'ACTIVE';
    titleProperty: 'verificationId';
    type: 'object';
    visibility: undefined;
  };
}

export const MioVerificationRecord = {
  type: 'object',
  apiName: 'MioVerificationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MioVerificationRecord',
  },
} satisfies MioVerificationRecord & { internalDoNotUseMetadata: { rid: string } } as MioVerificationRecord;
