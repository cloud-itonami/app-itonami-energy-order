import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-energy-order under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOrgFlowrateDigest = defineObject({
  apiName: "OrgFlowrateDigest",
  displayName: "Org Flowrate Digest",
  pluralDisplayName: "Org Flowrate Digests",
  description: "The unified org-wide Energy Order picture: verified useful-flow total, per-leg contributions, per-class breakdown, and the advisory moyai reward total, content-addressed via the sh",
  primaryKeyPropertyApiName: "digestId",
  titlePropertyApiName: "digestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    digestId: str(),
    orgFlowrateTotal: dbl(),
    advisoryMoyaiRewardTotal: dbl(),
    commitDagCid: str(),
    digestTimestamp: ts(),
    isVerified: bool(),
    integrityCheckId: str(),
    verificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowLegContribution = defineObject({
  apiName: "FlowLegContribution",
  displayName: "Flow Leg Contribution",
  pluralDisplayName: "Flow Leg Contributions",
  description: "A single leg's contribution to the org Flowrate, representing one actor's ordered useful-flow output within the Energy Order Protocol.",
  primaryKeyPropertyApiName: "legId",
  titlePropertyApiName: "legId",
  implementsInterfaces: interfaceMapping,
  properties: {
    legId: str(),
    legLabel: str(),
    flowrateContribution: dbl(),
    flowClass: str(),
    emitterCount: int(),
    lastUpdated: ts(),
    digestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowClassBreakdown = defineObject({
  apiName: "FlowClassBreakdown",
  displayName: "Flow Class Breakdown",
  pluralDisplayName: "Flow Class Breakdowns",
  description: "Breakdown of org Flowrate by flow class, used in the digest to show how useful flow distributes across categories.",
  primaryKeyPropertyApiName: "breakdownId",
  titlePropertyApiName: "breakdownId",
  implementsInterfaces: interfaceMapping,
  properties: {
    breakdownId: str(),
    flowClassName: str(),
    classFlowrate: dbl(),
    classPercentage: dbl(),
    legCount: int(),
    legId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMioVerificationRecord = defineObject({
  apiName: "MioVerificationRecord",
  displayName: "Mio Verification Record",
  pluralDisplayName: "Mio Verification Records",
  description: "A record from the mio verify (§9) process, confirming that claim emitters' outputs are valid and eligible for reward proposals.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    emitterClaimId: str(),
    verificationResult: str(),
    rewardProposalAmount: dbl(),
    verifiedAt: ts(),
    isApproved: bool(),
    emitterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuiteIntegrityCheck = defineObject({
  apiName: "SuiteIntegrityCheck",
  displayName: "Suite Integrity Check",
  pluralDisplayName: "Suite Integrity Checks",
  description: "A suite-wide integrity check run by validate.cljc, proving that every :unrepresentable artifact is accounted for and the Energy Order state is consistent.",
  primaryKeyPropertyApiName: "integrityCheckId",
  titlePropertyApiName: "integrityCheckId",
  implementsInterfaces: interfaceMapping,
  properties: {
    integrityCheckId: str(),
    checkTimestamp: ts(),
    unrepresentableCount: int(),
    resolvedCount: int(),
    isSuiteConsistent: bool(),
    commitDagCid: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClaimEmitter = defineObject({
  apiName: "ClaimEmitter",
  displayName: "Claim Emitter",
  pluralDisplayName: "Claim Emitters",
  description: "An actor or process that emits claims of useful-flow output within the Energy Order Protocol, subject to mio verification.",
  primaryKeyPropertyApiName: "emitterId",
  titlePropertyApiName: "emitterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    emitterId: str(),
    emitterLabel: str(),
    totalClaimsEmitted: int(),
    totalVerifiedFlow: dbl(),
    firstClaimAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrgDigestContainsLeg = defineLink({
  apiName: "orgDigestContainsLeg",
  one: {
    object: objOrgFlowrateDigest,
    metadata: {
      apiName: "orgDigest",
      displayName: "orgDigest",
      pluralDisplayName: "orgDigest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowLegContribution,
    metadata: {
      apiName: "legContributions",
      displayName: "legContributions",
      pluralDisplayName: "legContributions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "digestId",
});

export const linkLegContributesToClass = defineLink({
  apiName: "legContributesToClass",
  one: {
    object: objFlowLegContribution,
    metadata: {
      apiName: "flowClassBreakdown",
      displayName: "flowClassBreakdown",
      pluralDisplayName: "flowClassBreakdown",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowClassBreakdown,
    metadata: {
      apiName: "contributingLegs",
      displayName: "contributingLegs",
      pluralDisplayName: "contributingLegs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "legId",
});

export const linkEmitterClaimVerifiedBy = defineLink({
  apiName: "emitterClaimVerifiedBy",
  one: {
    object: objClaimEmitter,
    metadata: {
      apiName: "claimEmitter",
      displayName: "claimEmitter",
      pluralDisplayName: "claimEmitter",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMioVerificationRecord,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "emitterId",
});

export const linkIntegrityCheckValidatesDigest = defineLink({
  apiName: "integrityCheckValidatesDigest",
  one: {
    object: objSuiteIntegrityCheck,
    metadata: {
      apiName: "integrityCheck",
      displayName: "integrityCheck",
      pluralDisplayName: "integrityCheck",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrgFlowrateDigest,
    metadata: {
      apiName: "validatedDigests",
      displayName: "validatedDigests",
      pluralDisplayName: "validatedDigests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "integrityCheckId",
});

export const linkVerificationFeedsRewardDigest = defineLink({
  apiName: "verificationFeedsRewardDigest",
  one: {
    object: objMioVerificationRecord,
    metadata: {
      apiName: "verificationRecord",
      displayName: "verificationRecord",
      pluralDisplayName: "verificationRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrgFlowrateDigest,
    metadata: {
      apiName: "rewardProposals",
      displayName: "rewardProposals",
      pluralDisplayName: "rewardProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const actionComputeOrgFlowrateDigest = defineCreateObjectAction({
  objectType: objOrgFlowrateDigest,
  apiName: "compute-org-flowrate-digest",
  displayName: "Compute Org Flowrate Digest",
  description: "Runs the full digest pipeline once, composing all five actors into the unified Energy Order picture: org Flowrate, per-leg contributions, per-class breakdown, and advisory moyai re",
  status: "active",
  parameterConfiguration: {
    digestId: reqStr(),
    orgFlowrateTotal: reqDbl(),
    advisoryMoyaiRewardTotal: reqDbl(),
    commitDagCid: reqStr(),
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
  description: "Submits a claim emitter's output for mio verify (§9) validation, producing a verification record and potential moyai reward proposal.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    emitterClaimId: reqStr(),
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
  description: "Executes the suite-wide integrity checker (validate.cljc) to prove every :unrepresentable artifact is accounted for and the Energy Order state is consistent.",
  status: "active",
  parameterConfiguration: {
    integrityCheckId: reqStr(),
    checkTimestamp: reqTs(),
    unrepresentableCount: reqInt(),
    resolvedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterClaimEmitter = defineCreateObjectAction({
  objectType: objClaimEmitter,
  apiName: "register-claim-emitter",
  displayName: "Register Claim Emitter",
  description: "Registers a new claim emitter actor into the Energy Order Protocol, enabling it to emit useful-flow claims subject to mio verification.",
  status: "active",
  parameterConfiguration: {
    emitterId: reqStr(),
    emitterLabel: reqStr(),
    totalClaimsEmitted: reqInt(),
    totalVerifiedFlow: reqDbl(),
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
  description: "Approves a moyai reward proposal generated from a verified claim emitter, advancing it toward issuance in the advisory reward total.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    emitterClaimId: reqStr(),
    verificationResult: reqStr(),
    rewardProposalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
