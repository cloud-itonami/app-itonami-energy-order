import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlowLegContribution } from './FlowLegContribution.js';
import type { SuiteIntegrityCheck } from './SuiteIntegrityCheck.js';
import type { MioVerificationRecord } from './MioVerificationRecord.js';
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

export namespace OrgFlowrateDigest {
  export type PropertyKeys =
    | 'advisoryMoyaiRewardTotal'
    | 'commitDagCid'
    | 'createdAt'
    | 'digestId'
    | 'digestTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'integrityCheckId'
    | 'isVerified'
    | 'orgFlowrateTotal'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId';

  export interface Links {
    readonly orgDigest: FlowLegContribution.ObjectSet;
    readonly rewardProposals: $SingleLinkAccessor<MioVerificationRecord>;
    readonly validatedDigests: $SingleLinkAccessor<SuiteIntegrityCheck>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisoryMoyaiRewardTotal'
     */
    readonly advisoryMoyaiRewardTotal: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommitDagCid'
     */
    readonly commitDagCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DigestId'
     */
    readonly digestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DigestTimestamp'
     */
    readonly digestTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IntegrityCheckId'
     */
    readonly integrityCheckId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrgFlowrateTotal'
     */
    readonly orgFlowrateTotal: $PropType['double'] | undefined;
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
    readonly verificationId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OrgFlowrateDigest, OrgFlowrateDigest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrgFlowrateDigest.Props = keyof OrgFlowrateDigest.Props,
  > = $Osdk.Instance<OrgFlowrateDigest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrgFlowrateDigest.Props = keyof OrgFlowrateDigest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OrgFlowrateDigest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OrgFlowrateDigest';
  primaryKeyApiName: 'digestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OrgFlowrateDigest.ObjectSet;
    props: OrgFlowrateDigest.Props;
    linksType: OrgFlowrateDigest.Links;
    strictProps: OrgFlowrateDigest.StrictProps;
    requiredProps: 'digestId';
    apiName: 'OrgFlowrateDigest';
    description: 'The unified org-wide Energy Order picture: verified useful-flow total, per-leg contributions, per-class breakdown, and the advisory moyai reward total, content-addressed via the sh';
    displayName: 'Org Flowrate Digest';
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
      orgDigest: $ObjectMetadata.Link<FlowLegContribution, true>;
      rewardProposals: $ObjectMetadata.Link<MioVerificationRecord, false>;
      validatedDigests: $ObjectMetadata.Link<SuiteIntegrityCheck, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'digestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisoryMoyaiRewardTotal'
       */
      advisoryMoyaiRewardTotal: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommitDagCid'
       */
      commitDagCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DigestId'
       */
      digestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DigestTimestamp'
       */
      digestTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IntegrityCheckId'
       */
      integrityCheckId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrgFlowrateTotal'
       */
      orgFlowrateTotal: $PropertyDef<'double', 'nullable', 'single'>;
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
      verificationId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OrgFlowrateDigest';
    status: 'ACTIVE';
    titleProperty: 'digestId';
    type: 'object';
    visibility: undefined;
  };
}

export const OrgFlowrateDigest = {
  type: 'object',
  apiName: 'OrgFlowrateDigest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'digestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OrgFlowrateDigest',
  },
} satisfies OrgFlowrateDigest & { internalDoNotUseMetadata: { rid: string } } as OrgFlowrateDigest;
