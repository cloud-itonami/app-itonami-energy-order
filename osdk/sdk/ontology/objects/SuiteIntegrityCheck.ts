import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace SuiteIntegrityCheck {
  export type PropertyKeys =
    | 'checkTimestamp'
    | 'commitDagCid'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'integrityCheckId'
    | 'isSuiteConsistent'
    | 'resolvedCount'
    | 'unrepresentableCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly integrityCheck: OrgFlowrateDigest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckTimestamp'
     */
    readonly checkTimestamp: $PropType['timestamp'] | undefined;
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
    readonly integrityCheckId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsSuiteConsistent'
     */
    readonly isSuiteConsistent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedCount'
     */
    readonly resolvedCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnrepresentableCount'
     */
    readonly unrepresentableCount: $PropType['integer'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SuiteIntegrityCheck, SuiteIntegrityCheck.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuiteIntegrityCheck.Props = keyof SuiteIntegrityCheck.Props,
  > = $Osdk.Instance<SuiteIntegrityCheck, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuiteIntegrityCheck.Props = keyof SuiteIntegrityCheck.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SuiteIntegrityCheck extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SuiteIntegrityCheck';
  primaryKeyApiName: 'integrityCheckId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SuiteIntegrityCheck.ObjectSet;
    props: SuiteIntegrityCheck.Props;
    linksType: SuiteIntegrityCheck.Links;
    strictProps: SuiteIntegrityCheck.StrictProps;
    requiredProps: 'integrityCheckId';
    apiName: 'SuiteIntegrityCheck';
    description: 'A suite-wide integrity check run by validate.cljc, proving that every :unrepresentable artifact is accounted for and the Energy Order state is consistent.';
    displayName: 'Suite Integrity Check';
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
      integrityCheck: $ObjectMetadata.Link<OrgFlowrateDigest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'integrityCheckId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckTimestamp'
       */
      checkTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      integrityCheckId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSuiteConsistent'
       */
      isSuiteConsistent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedCount'
       */
      resolvedCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnrepresentableCount'
       */
      unrepresentableCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    };
    rid: 'ri.SuiteIntegrityCheck';
    status: 'ACTIVE';
    titleProperty: 'integrityCheckId';
    type: 'object';
    visibility: undefined;
  };
}

export const SuiteIntegrityCheck = {
  type: 'object',
  apiName: 'SuiteIntegrityCheck',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'integrityCheckId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SuiteIntegrityCheck',
  },
} satisfies SuiteIntegrityCheck & { internalDoNotUseMetadata: { rid: string } } as SuiteIntegrityCheck;
