export const REPO_FULL_NAME = "cloud-itonami/app-itonami-energy-order" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-energy-order-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.energyorderprotocol" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEnergyOrder" as const;
export const ONTOLOGY_DISPLAY_NAME = "Energy Order Protocol Ontology" as const;
export const ONTOLOGY_SUMMARY = "Suite-level orchestrator ontology that composes claim emitters, flow legs, flow-class breakdowns, verification records, and org-level flowrate digests into a single content-addressed Energy Order pict" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "energyOrderProtocolToRepositoryAnchor",
    "fromObject": "ClaimEmitter",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "energyOrderProtocolToCanonicalParent",
    "fromObject": "ClaimEmitter",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/energy-order-protocol-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClaimEmitter": "entityId",
  "FlowLegContribution": "entityId",
  "FlowClassBreakdown": "entityId",
  "MioVerificationRecord": "entityId",
  "OrgFlowrateDigest": "entityId",
  "SuiteIntegrityCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-claim-emitter": {
    "objectType": "ClaimEmitter",
    "primaryKey": "entityId"
  },
  "compute-org-flowrate-digest": {
    "objectType": "OrgFlowrateDigest",
    "primaryKey": "entityId"
  },
  "verify-claim-emitter": {
    "objectType": "MioVerificationRecord",
    "primaryKey": "entityId"
  },
  "run-suite-integrity-check": {
    "objectType": "SuiteIntegrityCheck",
    "primaryKey": "entityId"
  },
  "approve-reward-proposal": {
    "objectType": "MioVerificationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
