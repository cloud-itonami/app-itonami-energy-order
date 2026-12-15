import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace ClaimEmitter {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'emitterId'
    | 'emitterLabel'
    | 'executionMode'
    | 'firstClaimAt'
    | 'governanceStatus'
    | 'isActive'
    | 'totalClaimsEmitted'
    | 'totalVerifiedFlow'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly claimEmitter: MioVerificationRecord.ObjectSet;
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
     *   display name: 'EmitterId'
     */
    readonly emitterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EmitterLabel'
     */
    readonly emitterLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FirstClaimAt'
     */
    readonly firstClaimAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalClaimsEmitted'
     */
    readonly totalClaimsEmitted: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalVerifiedFlow'
     */
    readonly totalVerifiedFlow: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ClaimEmitter, ClaimEmitter.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClaimEmitter.Props = keyof ClaimEmitter.Props,
  > = $Osdk.Instance<ClaimEmitter, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClaimEmitter.Props = keyof ClaimEmitter.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ClaimEmitter extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ClaimEmitter';
  primaryKeyApiName: 'emitterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ClaimEmitter.ObjectSet;
    props: ClaimEmitter.Props;
    linksType: ClaimEmitter.Links;
    strictProps: ClaimEmitter.StrictProps;
    requiredProps: 'emitterId';
    apiName: 'ClaimEmitter';
    description: 'An actor or process that emits claims of useful-flow output within the Energy Order Protocol, subject to mio verification.';
    displayName: 'Claim Emitter';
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
      claimEmitter: $ObjectMetadata.Link<MioVerificationRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'emitterId';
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
       *   display name: 'EmitterId'
       */
      emitterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmitterLabel'
       */
      emitterLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FirstClaimAt'
       */
      firstClaimAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalClaimsEmitted'
       */
      totalClaimsEmitted: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalVerifiedFlow'
       */
      totalVerifiedFlow: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ClaimEmitter';
    status: 'ACTIVE';
    titleProperty: 'emitterId';
    type: 'object';
    visibility: undefined;
  };
}

export const ClaimEmitter = {
  type: 'object',
  apiName: 'ClaimEmitter',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'emitterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ClaimEmitter',
  },
} satisfies ClaimEmitter & { internalDoNotUseMetadata: { rid: string } } as ClaimEmitter;
