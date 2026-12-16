import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objClaimEmitter = defineObject({
  apiName: "ClaimEmitter",
  displayName: "Claim Emitter",
  pluralDisplayName: "Claim Emitters",
  description: "An actor that emits proof-of-work claims about useful flow contributions within the Energy Order Protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    emitterLabel: str(),
    flowClassAffinity: str(),
    registrationTimestamp: ts(),
    active: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowLegContribution = defineObject({
  apiName: "FlowLegContribution",
  displayName: "Flow Leg Contribution",
  pluralDisplayName: "Flow Leg Contributions",
  description: "A single leg of flow contribution from a claim emitter, representing ordered useful flow rather than consumed energy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legIndex: int(),
    flowVolume: dbl(),
    flowClass: str(),
    contentAddress: str(),
    emissionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowClassBreakdown = defineObject({
  apiName: "FlowClassBreakdown",
  displayName: "Flow Class Breakdown",
  pluralDisplayName: "Flow Class Breakdowns",
  description: "Aggregated breakdown of flow contributions organized by flow class across all emitters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowClassName: str(),
    totalFlowVolume: dbl(),
    emitterCount: int(),
    digestCid: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMioVerificationRecord = defineObject({
  apiName: "MioVerificationRecord",
  displayName: "Mio Verification Record",
  pluralDisplayName: "Mio Verification Records",
  description: "A verification record produced by the mio verify process (§9), confirming claim validity and producing reward proposals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verifiedEmitterId: str(),
    verificationResult: str(),
    rewardProposalAmount: dbl(),
    verificationTimestamp: ts(),
    commitDagCid: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrgFlowrateDigest = defineObject({
  apiName: "OrgFlowrateDigest",
  displayName: "Org Flowrate Digest",
  pluralDisplayName: "Org Flowrate Digests",
  description: "The org-level flowrate digest representing verified useful-flow total, per-leg contributions, per-class breakdown, and advisory moyai reward total.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgFlowrateTotal: dbl(),
    totalLegCount: int(),
    advisoryMoyaiTotal: dbl(),
    digestCid: str(),
    computationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuiteIntegrityCheck = defineObject({
  apiName: "SuiteIntegrityCheck",
  displayName: "Suite Integrity Check",
  pluralDisplayName: "Suite Integrity Checks",
  description: "An integrity check record validating conformance of the full Energy Order Protocol suite across all actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkStatus: str(),
    actorCount: int(),
    violationCount: int(),
    executionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEmitsFlowLeg = defineLink({
  apiName: "emitsFlowLeg",
  one: {
    object: objClaimEmitter,
    metadata: {
      apiName: "emittedLegs",
      displayName: "emittedLegs",
      pluralDisplayName: "emittedLegs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowLegContribution,
    metadata: {
      apiName: "emittingEmitter",
      displayName: "emittingEmitter",
      pluralDisplayName: "emittingEmitter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAggregatesIntoBreakdown = defineLink({
  apiName: "aggregatesIntoBreakdown",
  one: {
    object: objFlowLegContribution,
    metadata: {
      apiName: "contributingLegs",
      displayName: "contributingLegs",
      pluralDisplayName: "contributingLegs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowClassBreakdown,
    metadata: {
      apiName: "breakdownRecord",
      displayName: "breakdownRecord",
      pluralDisplayName: "breakdownRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedByRecord = defineLink({
  apiName: "verifiedByRecord",
  one: {
    object: objClaimEmitter,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMioVerificationRecord,
    metadata: {
      apiName: "verifiedEmitter",
      displayName: "verifiedEmitter",
      pluralDisplayName: "verifiedEmitter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedsIntoDigest = defineLink({
  apiName: "feedsIntoDigest",
  one: {
    object: objFlowClassBreakdown,
    metadata: {
      apiName: "contributingBreakdowns",
      displayName: "contributingBreakdowns",
      pluralDisplayName: "contributingBreakdowns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrgFlowrateDigest,
    metadata: {
      apiName: "digestRecord",
      displayName: "digestRecord",
      pluralDisplayName: "digestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatedByIntegrityCheck = defineLink({
  apiName: "validatedByIntegrityCheck",
  one: {
    object: objOrgFlowrateDigest,
    metadata: {
      apiName: "integrityChecks",
      displayName: "integrityChecks",
      pluralDisplayName: "integrityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuiteIntegrityCheck,
    metadata: {
      apiName: "validatedDigest",
      displayName: "validatedDigest",
      pluralDisplayName: "validatedDigest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "energyOrderProtocolToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "energyOrderProtocolGovernedRecords",
      displayName: "energyOrderProtocolGovernedRecords",
      pluralDisplayName: "energyOrderProtocolGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimEmitter,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "energyOrderProtocolToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "energyOrderProtocolDomainItems",
      displayName: "energyOrderProtocolDomainItems",
      pluralDisplayName: "energyOrderProtocolDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimEmitter,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterClaimEmitter = defineCreateObjectAction({
  objectType: objClaimEmitter,
  apiName: "register-claim-emitter",
  displayName: "Register Claim Emitter",
  description: "Registers a new claim emitter into the Energy Order Protocol with its flow class affinity and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    emitterLabel: reqStr(),
    flowClassAffinity: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeOrgFlowrateDigest = defineCreateObjectAction({
  objectType: objOrgFlowrateDigest,
  apiName: "compute-org-flowrate-digest",
  displayName: "Compute Org Flowrate Digest",
  description: "Runs the full pipeline once to render the unified Energy Order picture: org Flowrate, per-leg contributions, per-class breakdown, and advisory moyai reward total.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgFlowrateTotal: reqDbl(),
    totalLegCount: reqInt(),
    advisoryMoyaiTotal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyClaimEmitter = defineCreateObjectAction({
  objectType: objMioVerificationRecord,
  apiName: "verify-claim-emitter",
  displayName: "Verify Claim Emitter",
  description: "Executes mio verify (§9) on a claim emitter's contributions, producing a verification record and reward proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verifiedEmitterId: reqStr(),
    verificationResult: reqStr(),
    rewardProposalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSuiteIntegrityCheck = defineCreateObjectAction({
  objectType: objSuiteIntegrityCheck,
  apiName: "run-suite-integrity-check",
  displayName: "Run Suite Integrity Check",
  description: "Validates conformance of the full Energy Order Protocol suite across all five actors and produces an integrity check record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkStatus: reqStr(),
    actorCount: reqInt(),
    violationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRewardProposal = defineCreateObjectAction({
  objectType: objMioVerificationRecord,
  apiName: "approve-reward-proposal",
  displayName: "Approve Reward Proposal",
  description: "Approves an advisory moyai reward proposal generated by mio verification, binding it to the commit-DAG.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verifiedEmitterId: reqStr(),
    verificationResult: reqStr(),
    rewardProposalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
