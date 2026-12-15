import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlowLegContribution } from './FlowLegContribution.js';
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

export namespace FlowClassBreakdown {
  export type PropertyKeys =
    | 'breakdownId'
    | 'classFlowrate'
    | 'classPercentage'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flowClassName'
    | 'governanceStatus'
    | 'legCount'
    | 'legId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contributingLegs: $SingleLinkAccessor<FlowLegContribution>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BreakdownId'
     */
    readonly breakdownId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClassFlowrate'
     */
    readonly classFlowrate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassPercentage'
     */
    readonly classPercentage: $PropType['double'] | undefined;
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
     *   display name: 'FlowClassName'
     */
    readonly flowClassName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegCount'
     */
    readonly legCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegId'
     */
    readonly legId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FlowClassBreakdown, FlowClassBreakdown.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowClassBreakdown.Props = keyof FlowClassBreakdown.Props,
  > = $Osdk.Instance<FlowClassBreakdown, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowClassBreakdown.Props = keyof FlowClassBreakdown.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlowClassBreakdown extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlowClassBreakdown';
  primaryKeyApiName: 'breakdownId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlowClassBreakdown.ObjectSet;
    props: FlowClassBreakdown.Props;
    linksType: FlowClassBreakdown.Links;
    strictProps: FlowClassBreakdown.StrictProps;
    requiredProps: 'breakdownId';
    apiName: 'FlowClassBreakdown';
    description: 'Breakdown of org Flowrate by flow class, used in the digest to show how useful flow distributes across categories.';
    displayName: 'Flow Class Breakdown';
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
      contributingLegs: $ObjectMetadata.Link<FlowLegContribution, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'breakdownId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BreakdownId'
       */
      breakdownId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassFlowrate'
       */
      classFlowrate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassPercentage'
       */
      classPercentage: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FlowClassName'
       */
      flowClassName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegCount'
       */
      legCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegId'
       */
      legId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FlowClassBreakdown';
    status: 'ACTIVE';
    titleProperty: 'breakdownId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlowClassBreakdown = {
  type: 'object',
  apiName: 'FlowClassBreakdown',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'breakdownId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlowClassBreakdown',
  },
} satisfies FlowClassBreakdown & { internalDoNotUseMetadata: { rid: string } } as FlowClassBreakdown;
