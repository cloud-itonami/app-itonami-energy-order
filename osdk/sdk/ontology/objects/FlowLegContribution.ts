import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OrgFlowrateDigest } from './OrgFlowrateDigest.js';
import type { FlowClassBreakdown } from './FlowClassBreakdown.js';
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

export namespace FlowLegContribution {
  export type PropertyKeys =
    | 'createdAt'
    | 'digestId'
    | 'egressPermitted'
    | 'emitterCount'
    | 'executionMode'
    | 'flowClass'
    | 'flowrateContribution'
    | 'governanceStatus'
    | 'lastUpdated'
    | 'legId'
    | 'legLabel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly flowClassBreakdown: FlowClassBreakdown.ObjectSet;
    readonly legContributions: $SingleLinkAccessor<OrgFlowrateDigest>;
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
     *   display name: 'DigestId'
     */
    readonly digestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmitterCount'
     */
    readonly emitterCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowClass'
     */
    readonly flowClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowrateContribution'
     */
    readonly flowrateContribution: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegId'
     */
    readonly legId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LegLabel'
     */
    readonly legLabel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FlowLegContribution, FlowLegContribution.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowLegContribution.Props = keyof FlowLegContribution.Props,
  > = $Osdk.Instance<FlowLegContribution, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowLegContribution.Props = keyof FlowLegContribution.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlowLegContribution extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlowLegContribution';
  primaryKeyApiName: 'legId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlowLegContribution.ObjectSet;
    props: FlowLegContribution.Props;
    linksType: FlowLegContribution.Links;
    strictProps: FlowLegContribution.StrictProps;
    requiredProps: 'legId';
    apiName: 'FlowLegContribution';
    description: "A single leg's contribution to the org Flowrate, representing one actor's ordered useful-flow output within the Energy Order Protocol.";
    displayName: 'Flow Leg Contribution';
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
      flowClassBreakdown: $ObjectMetadata.Link<FlowClassBreakdown, true>;
      legContributions: $ObjectMetadata.Link<OrgFlowrateDigest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'legId';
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
       *   display name: 'DigestId'
       */
      digestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmitterCount'
       */
      emitterCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowClass'
       */
      flowClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowrateContribution'
       */
      flowrateContribution: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegId'
       */
      legId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegLabel'
       */
      legLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FlowLegContribution';
    status: 'ACTIVE';
    titleProperty: 'legId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlowLegContribution = {
  type: 'object',
  apiName: 'FlowLegContribution',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'legId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlowLegContribution',
  },
} satisfies FlowLegContribution & { internalDoNotUseMetadata: { rid: string } } as FlowLegContribution;
