export const REPO_FULL_NAME = "cloud-itonami/app-itonami-energy-order" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-energy-order-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.energyorderprotocol" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEnergyOrder" as const;
export const ONTOLOGY_DISPLAY_NAME = "Energy Order Protocol Ontology" as const;
export const ONTOLOGY_SUMMARY = "Cross-actor ontology for the Energy Order Protocol, modeling the org-wide Flowrate digest, per-leg contributions, flow-class breakdowns, and content-addressed commit-DAG verification state." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/energy-order-protocol-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrgFlowrateDigest": "digestId",
  "FlowLegContribution": "legId",
  "FlowClassBreakdown": "breakdownId",
  "MioVerificationRecord": "verificationId",
  "SuiteIntegrityCheck": "integrityCheckId",
  "ClaimEmitter": "emitterId"
} as const;
export const ACTION_BINDINGS = {
  "compute-org-flowrate-digest": {
    "objectType": "OrgFlowrateDigest",
    "primaryKey": "digestId"
  },
  "verify-claim-emitter": {
    "objectType": "MioVerificationRecord",
    "primaryKey": "verificationId"
  },
  "run-suite-integrity-check": {
    "objectType": "SuiteIntegrityCheck",
    "primaryKey": "integrityCheckId"
  },
  "register-claim-emitter": {
    "objectType": "ClaimEmitter",
    "primaryKey": "emitterId"
  },
  "approve-reward-proposal": {
    "objectType": "MioVerificationRecord",
    "primaryKey": "verificationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
